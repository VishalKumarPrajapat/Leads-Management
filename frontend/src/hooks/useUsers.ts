import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../services/api';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
  is_active: number;
  created_at: string;
}

export function useUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  /** List Users */
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await api.get('/users');
      if (res.data.status) setUsers(res.data.data);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchUsers();
  }, []);

  /** Create or Update User */
  const saveUser = async (payload: any, id?: number) => {
    try {
      const url = id ? `/users/${id}` : '/users';
      const method = id ? 'put' : 'post';
      const res = await api[method](url, payload);
      console.log('res',res)
      if (res.data.status) {
        toast.success(id ? 'User updated successfully!' : 'User created successfully!');
        fetchUsers();
        return true;
      }
    } catch (err: any) {
      const errors = err.response?.data?.errors;
      if (errors) {
        Object.values(errors).forEach((msg: any) => toast.error(msg));
      } else {
        toast.error(err.response?.data?.message || 'Failed to save user');
      }
    }
    return false;
  };
  return { users, loading, saveUser };
}