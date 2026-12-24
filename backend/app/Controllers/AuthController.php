<?php

namespace App\Controllers;

use App\Models\UserModel;
use App\Libraries\Jwt;

class AuthController extends BaseController
{
    protected $userModel;
    protected $jwt;

    public function __construct()
    {
        $this->userModel = new UserModel();
        $this->jwt = new Jwt();
    }

    /** Login API*/
    public function login()
    {
        $data = $this->request->getJSON(true);

        $rules = [
            'email' => 'required|valid_email',
            'password' => 'required',
        ];

        if (!$this->validate($rules, $data)) {
            return $this->response->setJSON([
                'status' => false,
                'message' => 'Validation failed',
                'errors' => $this->validator->getErrors()
            ], 400);
        }

        $email = $data['email'];
        $password = $data['password'];

        $user = $this->userModel->where('email', $email)->first();

        if (!$user) {
            return $this->response->setJSON([
                'status' => false,
                'message' => 'Invalid email or password'
            ], 401);
        }

        if (!$user['is_active']) {
            return $this->response->setJSON([
                'status' => false,
                'message' => 'Your account is deactivated. Please contact admin.'
            ], 403);
        }

        if (!password_verify($password, $user['password'])) {
            return $this->response->setJSON([
                'status' => false,
                'message' => 'Invalid email or password'
            ], 401);
        }

        $token = $this->jwt->generateToken($user);

        return $this->response->setJSON([
            'status' => true,
            'message' => 'Login successful',
            'data' => [
                'token' => $token,
                'user' => [
                    'id' => $user['id'],
                    'name' => $user['name'],
                    'email' => $user['email'],
                    'role' => $user['role'],
                ]
            ]
        ]);
    }
    /** Get current logged IN user */
    public function me()
    {
        $user = $this->request->user;
        unset($user['password']);

        return $this->response->setJSON([
            'status' => true,
            'data' => $user
        ]);
    }

    /**  Logout API */
    public function logout()
    {
        return $this->response->setJSON([
            'status' => true,
            'message' => 'Logout successful'
        ]);
    }
}