import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

export interface LeadDetail {
  id: number;
  name: string;
  country_code: string;
  phone: string;
  status_name: string;
  created_by_name: string;
  created_at: string;
  updates: UpdateHistory[];
}

export interface UpdateHistory {
  id: number;
  status_name: string;
  message: string;
  next_interaction_date: string | null;
  created_by_name: string;
  created_at: string;
}

export function useLeadDetails(leadId: number | null) {
  const [lead, setLead] = useState<LeadDetail | null>(null);
  const [loading, setLoading] = useState(false);
  /** Fetch Lead Data */
  const fetchDetails = async () => {
    if (!leadId) return;
    setLoading(true);
    try {
      const res = await api.get(`/leads/${leadId}`);
      setLead(res.data.data);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to load lead details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDetails();
  }, [leadId]);
  /** Add New Update */
  const addUpdate = async (payload: { status_id: number; message: string; next_interaction_date: string }) => {
    if (!leadId) return;
    try {
      const res = await api.post(`/leads/${leadId}/updates`, payload);
      if (res.data.status) {
        toast.success('Follow-up added successfully!');
        fetchDetails();
      }
    } catch (err: any) {

      toast.error(err.response?.data?.message || 'Failed to add update');
    }
  };

  return { lead, loading, addUpdate };
}