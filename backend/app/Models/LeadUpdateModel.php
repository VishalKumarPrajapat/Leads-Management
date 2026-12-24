<?php

namespace App\Models;

use CodeIgniter\Model;

class LeadUpdateModel extends Model
{
    protected $table = 'lead_updates';
    protected $primaryKey = 'id';
    protected $allowedFields = ['lead_id', 'status_id', 'message', 'next_interaction_date', 'created_by'];
    protected $useTimestamps = true;
    protected $createdField = 'created_at';
    protected $updatedField = 'updated_at';
}