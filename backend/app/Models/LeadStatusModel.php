<?php

namespace App\Models;

use CodeIgniter\Model;

class LeadStatusModel extends Model
{
    protected $table = 'lead_statuses';
    protected $primaryKey = 'id';
    protected $allowedFields = ['name', 'is_active'];
    protected $useTimestamps = true;
    protected $createdField = 'created_at';
    protected $updatedField = 'updated_at';
}