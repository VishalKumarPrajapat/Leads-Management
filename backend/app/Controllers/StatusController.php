<?php

namespace App\Controllers;

use App\Models\LeadStatusModel;
use App\Models\LeadModel;
use CodeIgniter\API\ResponseTrait;

class StatusController extends BaseController
{
    use ResponseTrait;
    protected $statusModel;
    protected $leadModel;

    public function __construct()
    {
        $this->statusModel = new LeadStatusModel();
        $this->leadModel = new LeadModel();
    }

    private function checkAdmin()
    {
        if ($this->request->user['role'] !== 'admin') {
            return $this->failForbidden('Access denied. Admin only.');
        }
        return null;
    }

    /** List all statuses */
    public function index()
    {
        $adminCheck = $this->checkAdmin();
        if ($adminCheck) return $adminCheck;

        $statuses = $this->statusModel->orderBy('id', 'ASC')->findAll();
        return $this->respond(['status' => true, 'data' => $statuses]);
    }

    // Create new
    public function store()
    {
        $adminCheck = $this->checkAdmin();
        if ($adminCheck) return $adminCheck;

        $data = $this->request->getJSON(true);
        $rules = ['name' => 'required|is_unique[lead_statuses.name]'];

        if (!$this->validate($rules, $data)) {
            return $this->failValidationErrors($this->validator->getErrors(), 'Validation failed');
        }

        $this->statusModel->insert([
            'name' => $data['name'],
            'is_active' => 1
        ]);

        return $this->respondCreated(['status' => true, 'message' => 'Status created successfully']);
    }

    /**  Update Status */
    public function update($id)
    {
        $adminCheck = $this->checkAdmin();
        if ($adminCheck) return $adminCheck;

        $data = $this->request->getJSON(true);
        $status = $this->statusModel->find($id);

        if (!$status) return $this->failNotFound('Status not found');
 
        $rules = ['name' => 'required|is_unique[lead_statuses.name,id,' . $id . ']'];
        if (!$this->validate($rules, $data)) {
            return $this->failValidationErrors($this->validator->getErrors(), 'Validation failed');
        }

        $this->statusModel->update($id, [
            'name' => $data['name'],
            'is_active' => $data['is_active'] ?? $status['is_active']
        ]);

        return $this->respond(['status' => true, 'message' => 'Status updated successfully']);
    }
}