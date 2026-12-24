<?php

namespace App\Filters;

use CodeIgniter\Filters\FilterInterface;
use CodeIgniter\HTTP\RequestInterface;
use CodeIgniter\HTTP\ResponseInterface;
use App\Libraries\Jwt;

class AuthFilter implements FilterInterface
{

    /**
     * Do whatever processing this filter needs to do.
     * By default it should not return anything during
     * normal execution. However, when an abnormal state
     * is found, it should return an instance of
     * CodeIgniter\HTTP\Response. If it does, script
     * execution will end and that Response will be
     * sent back to the client, allowing for error pages,
     * redirects, etc.
     *
     * @param RequestInterface $request
     * @param array|null       $arguments
     *
     * @return RequestInterface|ResponseInterface|string|void
     */
    public function before(RequestInterface $request, $arguments = null)
    {
          if ($request->getMethod() === 'OPTIONS') {
            return $request;
        }

        $authHeader = $request->getHeaderLine('Authorization');
        
        if (empty($authHeader)) {
            return \Config\Services::response()->setJSON([
                'status' => false,
                'message' => 'Authorization token required'
            ], 401);
        }

        $token = str_replace('Bearer ', '', $authHeader);
        
        $jwt = new Jwt();
        $decoded = $jwt->validateToken($token);
        
        if (!$decoded) {
            return \Config\Services::response()->setJSON([
                'status' => false,
                'message' => 'Invalid or expired token'
            ], 401);
        }

        // Attach user data to request for controllers to use
        $request->user = (array) $decoded->data;
        
        return $request;
    }

    public function after(RequestInterface $request, ResponseInterface $response, $arguments = null)
    {
        //
    }
}