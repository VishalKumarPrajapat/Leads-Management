<?php

namespace App\Controllers;

use App\Models\UserModel;
use CodeIgniter\API\ResponseTrait;

class UserController extends BaseController
{
    use ResponseTrait;
    protected $userModel;

    public function __construct()
    {
        $this->userModel = new UserModel();
    }

    /** Helper Function */
    private function checkAdmin()
    {
        if ($this->request->user['role'] !== 'admin') {
            return $this->failForbidden('Access denied. Admin only.');
        }
        return null;
    }

    /*  List all users */
    public function index()
    {
        $adminCheck = $this->checkAdmin();
        if ($adminCheck) return $adminCheck;

        $users = $this->userModel->select('id, name, email, role, is_active, created_at')
                                 ->orderBy('created_at', 'DESC')->findAll();

        return $this->respond(['status' => true, 'data' => $users]);
    }

    /*  Create USER */
    public function store()
    {
        $adminCheck = $this->checkAdmin();
        if ($adminCheck) return $adminCheck;

        $data = $this->request->getJSON(true);

        $rules = [
            'name' => 'required',
            'email' => 'required|valid_email|is_unique[users.email]',
            'password' => 'required|min_length[6]',
            'role' => 'required|in_list[admin,user]',
        ];

        if (!$this->validate($rules, $data)) {
            return $this->failValidationErrors($this->validator->getErrors(), 'Validation failed');
        }

        $insertData = [
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => $data['password'],  
            'role' => $data['role'],
            'is_active' => 1,
        ];

        if (!$this->userModel->insert($insertData)) {
            return $this->fail($this->userModel->errors(), 400);
        }

        return $this->respondCreated(['status' => true, 'message' => 'User created successfully']);
    }

    /*  Update user details & toggle active status  */
    public function update($id)
    {
        $adminCheck = $this->checkAdmin();
        if ($adminCheck) return $adminCheck;

        $data = $this->request->getJSON(true);
        $user = $this->userModel->find($id);

        if (!$user) {
            return $this->failNotFound('User not found');
        }

        /** Self NOT deactivate */
        if ($id == $this->request->user['id'] && isset($data['is_active']) && $data['is_active'] == 0) {
            return $this->fail('You cannot deactivate your own account.', 400);
        }

        $rules = [
            'name' => 'required',
            'email' => 'required|valid_email|is_unique[users.email,id,' . $id . ']',
            'role' => 'required|in_list[admin,user]',
        ];

        if (!$this->validate($rules, $data)) {
            return $this->failValidationErrors($this->validator->getErrors(), 'Validation failed');
        }

        $updateData = [
            'name' => $data['name'],
            'email' => $data['email'],
            'role' => $data['role'],
            'is_active' => $data['is_active'] ?? $user['is_active'],
        ];

        /** TEMPORARY handle PAssword  */
        if (!empty($data['password'])) {
            $updateData['password'] = $data['password'];
        }

        if (!$this->userModel->update($id, $updateData)) {
            return $this->fail($this->userModel->errors(), 400);
        }

        return $this->respond(['status' => true, 'message' => 'User updated successfully']);
    }
}