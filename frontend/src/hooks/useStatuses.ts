import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

export interface Status { 
  id: number; 
  name: string; 
  is_active: number; 
}

export function useStatuses() {
  const [statuses, setStatuses] = useState<Status[]>([]);
  const [loading, setLoading] = useState(true);

  /** LIST Statuses */
  const fetchStatuses = async () => {
    setLoading(true);
    try {
      const res = await api.get('/list-all-statuses');
      if (res.data.status) setStatuses(res.data.data);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to load statuses');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    fetchStatuses(); 
  }, []);

  /** Create OR UPdate Status */
  const saveStatus = async (payload: any, id?: number) => {
    try {
      const url = id ? `/statuses/${id}` : '/statuses';
      const method = id ? 'put' : 'post';
      const res = await api[method](url, payload);
      
      if (res.data.status) {
        toast.success(id ? 'Status updated!' : 'Status created!');
        fetchStatuses();
        return true;
      }
    } catch (err: any) {
      const errors = err.response?.data?.errors;
      if (errors) Object.values(errors).forEach((msg: any) => toast.error(msg));
      else toast.error(err.response?.data?.message || 'Failed to save status');
    }
    return false;
  };

  /** Toggle Active/ INnactive */
  const toggleStatus = async (status: Status) => {
    try {
      const res = await api.put(`/statuses/${status.id}`, { 
        name: status.name, 
        is_active: status.is_active == 1 ? 0 : 1 
      });
      
      if (res.data.status) {
        toast.success('Status updated!'); 
        fetchStatuses();  
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to update status');
    }
  };

  /** return All functions */
  return { statuses, loading, saveStatus, toggleStatus };
}