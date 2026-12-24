<?php

namespace App\Controllers;

use App\Models\LeadModel;
use App\Models\LeadStatusModel;
use App\Models\LeadUpdateModel;
use CodeIgniter\API\ResponseTrait;

class LeadController extends BaseController
{
    use ResponseTrait;

    protected $leadModel;
    protected $statusModel;
    protected $updateModel;

    public function __construct()
    {
        $this->leadModel = new LeadModel();
        $this->statusModel = new LeadStatusModel();
        $this->updateModel = new LeadUpdateModel();
    }

    /*  Get all lead LIST */
    public function index()
    {
        $user = $this->request->user;
        $page = (int) $this->request->getGet('page') ?: 1;
        $perPage = (int) $this->request->getGet('per_page') ?: 10;
        $search = $this->request->getGet('search');
        $statusId = $this->request->getGet('status_id');

        $builder = $this->leadModel->select('leads.*, lead_statuses.name as status_name, users.name as created_by_name')
            ->join('lead_statuses', 'lead_statuses.id = leads.status_id', 'left')
            ->join('users', 'users.id = leads.created_by', 'left');

        if ($user['role'] === 'user') {
            $builder->where('leads.created_by', $user['id']);
        }

        /*filter */
        if (!empty($search)) {
            $builder->groupStart()
                ->like('leads.name', $search)
                ->orLike('leads.phone', $search)
                ->groupEnd();
        }

        if (!empty($statusId)) {
            $builder->where('leads.status_id', $statusId);
        }

        $total = $builder->countAllResults(false);

        // paginated results
        $leads = $builder->orderBy('leads.created_at', 'DESC')
            ->findAll($perPage, ($page - 1) * $perPage);

        return $this->respond([
            'status' => true,
            'data' => $leads,
            'pagination' => [
                'current_page' => $page,
                'per_page' => $perPage,
                'total_records' => $total,
                'total_pages' => ceil($total / $perPage)
            ]
        ]);
    }

    /* Get single lead details  */
    public function show($id)
    {
        $user = $this->request->user;

        $lead = $this->leadModel->select('leads.*, lead_statuses.name as status_name, users.name as created_by_name')
            ->join('lead_statuses', 'lead_statuses.id = leads.status_id', 'left')
            ->join('users', 'users.id = leads.created_by', 'left')
            ->find($id);

        if (!$lead) {
            return $this->failNotFound('Lead not found');
        }

        /** Role-based access control */
        if ($user['role'] === 'user' && $lead['created_by'] != $user['id']) {
            return $this->failForbidden('Access denied. You can only view your own leads.');
        }

        // FetCH history OR updates for this lead
        $updates = $this->updateModel->select('lead_updates.*, lead_statuses.name as status_name, users.name as created_by_name')
            ->join('lead_statuses', 'lead_statuses.id = lead_updates.status_id', 'left')
            ->join('users', 'users.id = lead_updates.created_by', 'left')
            ->where('lead_updates.lead_id', $id)
            ->orderBy('lead_updates.created_at', 'DESC')
            ->findAll();

        $lead['updates'] = $updates;

        return $this->respond(['status' => true, 'data' => $lead]);
    }

    /* Create lead */
    public function create()
    {
        $user = $this->request->user;
        $data = $this->request->getJSON(true);

        $rules = [
            'name' => 'required',
            'country_code' => 'required',
            'phone' => 'required',
            'status_id' => 'required|numeric',
        ];

        if (!$this->validate($rules, $data)) {
            return $this->failValidationErrors($this->validator->getErrors(), 'Validation failed');
        }

        /** Prevent duplicate phone records */
        $existing = $this->leadModel->where([
            'country_code' => $data['country_code'],
            'phone' => $data['phone']
        ])->first();

        if ($existing) {
            return $this->fail('Lead with this country code and phone number already exists', 400);
        }

        $insertData = [
            'name' => $data['name'],
            'country_code' => $data['country_code'],
            'phone' => $data['phone'],
            'status_id' => $data['status_id'],
            'created_by' => $user['id'],
        ];

        $leadId = $this->leadModel->insert($insertData);

        if (!$leadId) {
            return $this->fail($this->leadModel->errors(), 400);
        }

        return $this->respondCreated([
            'status' => true,
            'message' => 'Lead created successfully',
            'data' => ['id' => $leadId]
        ]);
    }

    /*  Update lead  */
    public function update($id)
    {
        $user = $this->request->user;
        $data = $this->request->getJSON(true);

        $lead = $this->leadModel->find($id);
        if (!$lead) {
            return $this->failNotFound('Lead not found');
        }

        /** User can only edit their own leads */
        if ($user['role'] === 'user' && $lead['created_by'] != $user['id']) {
            return $this->failForbidden('Access denied. You can only edit your own leads.');
        }

        $rules = [
            'name' => 'required',
            'country_code' => 'required',
            'phone' => 'required',
            'status_id' => 'required|numeric',
        ];

        if (!$this->validate($rules, $data)) {
            return $this->failValidationErrors($this->validator->getErrors(), 'Validation failed');
        }

        $existing = $this->leadModel->where([
            'country_code' => $data['country_code'],
            'phone' => $data['phone']
        ])->where('id !=', $id)->first();

        if ($existing) {
            return $this->fail('Lead with this country code and phone number already exists', 400);
        }

        $updateData = [
            'name' => $data['name'],
            'country_code' => $data['country_code'],
            'phone' => $data['phone'],
            'status_id' => $data['status_id'],
        ];

        if (!$this->leadModel->update($id, $updateData)) {
            return $this->fail($this->leadModel->errors(), 400);
        }

        return $this->respond(['status' => true, 'message' => 'Lead updated successfully']);
    }

    /*  Delete lead */
    public function delete($id)
    {
        $user = $this->request->user;
        $lead = $this->leadModel->find($id);

        if (!$lead) {
            return $this->failNotFound('Lead not found');
        }

        /** Role-based access control */
        if ($user['role'] === 'user' && $lead['created_by'] != $user['id']) {
            return $this->failForbidden('Access denied. You can only delete your own leads.');
        }

        $this->updateModel->where('lead_id', $id)->delete();

        if (!$this->leadModel->delete($id)) {
            return $this->fail('Failed to delete lead', 400);
        }
        return $this->respond(['status' => true, 'message' => 'Lead deleted successfully']);
    }

    /*  update follow-up history */
    public function addUpdate($leadId)
    {
        $user = $this->request->user;
        $data = $this->request->getJSON(true);

        $lead = $this->leadModel->find($leadId);
        if (!$lead) {
            return $this->failNotFound('Lead not found');
        }

        /** Role-based access control */
        if ($user['role'] === 'user' && $lead['created_by'] != $user['id']) {
            return $this->failForbidden('Access denied.');
        }

        $rules = [
            'status_id' => 'required|numeric',
            'message' => 'required',
        ];

        if (!$this->validate($rules, $data)) {
            return $this->failValidationErrors($this->validator->getErrors(), 'Validation failed');
        }

        $insertData = [
            'lead_id' => $leadId,
            'status_id' => $data['status_id'],
            'message' => $data['message'],
            'next_interaction_date' => $data['next_interaction_date'] ?? null,
            'created_by' => $user['id'],
        ];

        $updateId = $this->updateModel->insert($insertData);

        if (!$updateId) {
            return $this->fail($this->updateModel->errors(), 400);
        }

        $this->leadModel->update($leadId, ['status_id' => $data['status_id']]);

        return $this->respondCreated([
            'status' => true,
            'message' => 'Update added successfully',
            'data' => ['id' => $updateId]
        ]);
    }

    /* Get all active statuses (USE For dropdowns) */
    public function getStatuses()
    {
        $statuses = $this->statusModel->where('is_active', 1)->findAll();
        return $this->respond(['status' => true, 'data' => $statuses]);
    }

    /**  Export Leads to CSV */
    public function export()
    {
        $user = $this->request->user;

        /** RRole-based access control */
        if ($user['role'] !== 'admin') {
            return $this->failForbidden('Only admins can export leads.');
        }

        $search = $this->request->getGet('search');
        $statusId = $this->request->getGet('status_id');

        $builder = $this->leadModel->select('leads.name, leads.country_code, leads.phone, lead_statuses.name as status, users.name as created_by, leads.created_at')
            ->join('lead_statuses', 'lead_statuses.id = leads.status_id', 'left')
            ->join('users', 'users.id = leads.created_by', 'left');

        if (!empty($search)) {
            $builder->groupStart()->like('leads.name', $search)->orLike('leads.phone', $search)->groupEnd();
        }
        if (!empty($statusId)) {
            $builder->where('leads.status_id', $statusId);
        }

        $leads = $builder->orderBy('leads.created_at', 'DESC')->findAll();

        // Generate CSV
        $filename = 'leads_export_' . date('Y-m-d_H-i-s') . '.csv';
        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => 'attachment; filename="' . $filename . '"',
        ];

        $output = fopen('php://output', 'w');
        fprintf($output, chr(0xEF) . chr(0xBB) . chr(0xBF));
        fputcsv($output, ['Name', 'Country Code', 'Phone', 'Status', 'Created By', 'Created At']);

        foreach ($leads as $lead) {
            fputcsv($output, [
                $lead['name'],
                $lead['country_code'],
                $lead['phone'],
                $lead['status'],
                $lead['created_by'],
                $lead['created_at']
            ]);
        }
        fclose($output);
        return $this->response->setContentType('text/csv')->setBody(ob_get_clean());
    }

    /*  Import Leads from CSV  */
    public function import()
    {
        $user = $this->request->user;
        /** RB access control */
        if ($user['role'] !== 'admin') {
            return $this->failForbidden('Only admins can import leads.');
        }

        $file = $this->request->getFile('csv_file');

        if (!$file || !$file->isValid()) {
            return $this->fail('Please upload a valid CSV file', 400);
        }

        if ($file->getExtension() !== 'csv') {
            return $this->fail('Only CSV files are allowed', 400);
        }

        $handle = fopen($file->getTempName(), 'r');
        $header = fgetcsv($handle);

        $successCount = 0;
        $failedCount = 0;
        $errors = [];
        $rowNumber = 2;

        $validStatuses = $this->statusModel->where('is_active', 1)->findAll();
        $statusMap = [];
        foreach ($validStatuses as $status) {
            $statusMap[strtolower(trim($status['name']))] = $status['id'];
        }

        while (($data = fgetcsv($handle)) !== false) {
            if (count($data) < 4) {
                $errors[] = "Row $rowNumber: Invalid column count.";
                $failedCount++;
                $rowNumber++;
                continue;
            }

            $name = trim($data[0]);
            $countryCode = trim($data[1]);
            $phone = trim($data[2]);
            $statusName = strtolower(trim($data[3]));

            // Validations
            if (empty($name) || empty($countryCode) || empty($phone) || empty($statusName)) {
                $errors[] = "Row $rowNumber: Missing required fields (Name, Country Code, Phone, Status).";
                $failedCount++;
                $rowNumber++;
                continue;
            }

            if (!isset($statusMap[$statusName])) {
                $errors[] = "Row $rowNumber: Invalid status '$statusName'.";
                $failedCount++;
                $rowNumber++;
                continue;
            }

            $existing = $this->leadModel->where(['country_code' => $countryCode, 'phone' => $phone])->first();
            if ($existing) {
                $errors[] = "Row $rowNumber: Duplicate phone number ($countryCode $phone).";
                $failedCount++;
                $rowNumber++;
                continue;
            }

            $insertData = [
                'name' => $name,
                'country_code' => $countryCode,
                'phone' => $phone,
                'status_id' => $statusMap[$statusName],
                'created_by' => $user['id'],
            ];

            if ($this->leadModel->insert($insertData)) {
                $successCount++;
            } else {
                $errors[] = "Row $rowNumber: Database insert failed.";
                $failedCount++;
            }
            $rowNumber++;
        }
        fclose($handle);

        return $this->respond([
            'status' => true,
            'message' => 'Import completed.',
            'data' => [
                'success_count' => $successCount,
                'failed_count' => $failedCount,
                'errors' => $errors
            ]
        ]);
    }



    /**  Dashboard stats (role-based) */
    public function dashboardStats()
    {
        $user = $this->request->user;
        $db = \Config\Database::connect();
        $isUser = $user['role'] === 'user';
        $uid = $user['id'];

        /**Total leads */
        $tq = $db->table('leads');
        if ($isUser)
            $tq->where('created_by', $uid);
        $totalLeads = $tq->countAllResults();

        // Status Wise counts
        $sq = $db->table('leads')
            ->select('lead_statuses.name as status_name, COUNT(leads.id) as count')
            ->join('lead_statuses', 'lead_statuses.id = leads.status_id', 'left');
        if ($isUser)
            $sq->where('leads.created_by', $uid);
        $sq->groupBy('leads.status_id');
        $statusCounts = $sq->get()->getResultArray();

        // Upcoming follow UP
        $uq = $db->table('lead_updates')
            ->select('lead_updates.*, leads.name as lead_name, lead_statuses.name as status_name')
            ->join('leads', 'leads.id = lead_updates.lead_id')
            ->join('lead_statuses', 'lead_statuses.id = lead_updates.status_id', 'left')
            ->where('lead_updates.next_interaction_date IS NOT NULL', null, false)
            ->where('lead_updates.next_interaction_date >=', date('Y-m-d'));
        if ($isUser)
            $uq->where('leads.created_by', $uid);
        $uq->orderBy('lead_updates.next_interaction_date', 'ASC');
        $upcoming = $uq->limit(5)->get()->getResultArray();

        // Recent leads
        $rq = $db->table('leads')
            ->select('leads.*, lead_statuses.name as status_name')
            ->join('lead_statuses', 'lead_statuses.id = leads.status_id', 'left');
        if ($isUser)
            $rq->where('leads.created_by', $uid);
        $rq->orderBy('leads.updated_at', 'DESC');
        $recent = $rq->limit(5)->get()->getResultArray();

        return $this->respond([
            'status' => true,
            'data' => [
                'total_leads' => $totalLeads,
                'status_counts' => $statusCounts,
                'upcoming_followups' => $upcoming,
                'recent_leads' => $recent,
            ]
        ]);
    }
}