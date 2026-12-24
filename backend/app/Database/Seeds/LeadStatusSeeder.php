<?php

namespace App\Database\Seeds;

use CodeIgniter\Database\Seeder;

class LeadStatusSeeder extends Seeder
{
    public function run()
    {
        $statuses = ['New', 'Contacted', 'Interested', 'Follow-up', 'Converted', 'Not Interested'];
        
        $data = [];
        foreach ($statuses as $status) {
            $data[] = [
                'name' => $status,
                'is_active' => 1,
                'created_at' => date('Y-m-d H:i:s'),
                'updated_at' => date('Y-m-d H:i:s'),
            ];
        }

        $this->db->table('lead_statuses')->insertBatch($data);
    }
}