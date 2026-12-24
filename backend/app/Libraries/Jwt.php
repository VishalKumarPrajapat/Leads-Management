<?php

namespace App\Libraries;

use Firebase\JWT\JWT as FirebaseJWT;
use Firebase\JWT\Key;

class Jwt
{
    private $secretKey;
    private $expiration;

    public function __construct()
    {
        $this->secretKey = env('jwt.secret');
        $this->expiration = (int) env('jwt.expiration');
    }

    /**
     * Generate JWT Token
     */
    public function generateToken(array $userData): string
    {
        $issuedAt = time();
        $payload = [
            'iat' => $issuedAt,
            'exp' => $issuedAt + $this->expiration,
            'data' => [
                'id' => $userData['id'],
                'email' => $userData['email'],
                'role' => $userData['role'],
                'name' => $userData['name'],
            ]
        ];

        return FirebaseJWT::encode($payload, $this->secretKey, 'HS256');
    }

    /**
     * Validate JWT Token
     */
    public function validateToken(string $token)
    {
        try {
            return FirebaseJWT::decode($token, new Key($this->secretKey, 'HS256'));
        } catch (\Exception $e) {
            return null;
        }
    }
}