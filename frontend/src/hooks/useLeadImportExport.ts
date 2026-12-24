import { toast } from 'react-toastify';
import api from '../services/api';

export function useLeadImportExport() { 
  const exportLeads = async (filters: { search?: string; status_id?: string }) => {
    try {
      const response = await api.get('/leads/export', {
        params: filters,
        responseType: 'blob',  
      });

      /** File download   */
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `leads_export_${new Date().getTime()}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('Leads exported successfully!');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to export leads');
    }
  };

  /** Import Leads from CSV */
  const importLeads = async (file: File): Promise<boolean> => {
    const formData = new FormData();
    formData.append('csv_file', file);

    try {
      const res = await api.post('/leads/import', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      if (res.data.status) {
        const { success_count, failed_count, errors } = res.data.data; 
        toast.success(`Import Complete! Success: ${success_count}, Failed: ${failed_count}`);
         
        if (errors && errors.length > 0) {
          console.warn('Import Errors:', errors);
          errors.forEach((err: string) => toast.warning(err, { autoClose: 5000 }));
        }
        return true;
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to import leads');
    }
    return false;
  };

  return { exportLeads, importLeads };
}