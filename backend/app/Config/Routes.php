<?php

use CodeIgniter\Router\RouteCollection;

/** @var RouteCollection $routes */
// $routes->get('/', 'Home::index');

/** PUBLIC ROUTES */
$routes->group('api', function ($routes) {
    $routes->post('login', 'AuthController::login');
});


/**PROTECTED ROUTES */
$routes->group('api', ['filter' => 'auth'], function ($routes) {
    // Auth routes
    $routes->get('me', 'AuthController::me');
    $routes->post('logout', 'AuthController::logout');
    $routes->get('dashboard-stats', 'LeadController::dashboardStats');

    // Lead routes
    $routes->get('leads', 'LeadController::index');
    $routes->get('leads/export', 'LeadController::export');
    $routes->post('leads/import', 'LeadController::import');
    $routes->get('leads/(:num)', 'LeadController::show/$1');
    $routes->post('leads', 'LeadController::create');
    $routes->put('leads/(:num)', 'LeadController::update/$1');
    $routes->delete('leads/(:num)', 'LeadController::delete/$1');
    $routes->post('leads/(:num)/updates', 'LeadController::addUpdate/$1');

    // Status routes
    $routes->get('statuses', 'LeadController::getStatuses');
    $routes->get('list-all-statuses', 'StatusController::index');
    $routes->post('statuses', 'StatusController::store');
    $routes->put('statuses/(:num)', 'StatusController::update/$1');

    // User Management (Admin Only)
    $routes->get('users', 'UserController::index');
    $routes->post('users', 'UserController::store');
    $routes->put('users/(:num)', 'UserController::update/$1');
});