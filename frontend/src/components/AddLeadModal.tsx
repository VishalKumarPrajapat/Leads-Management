import { useState, useEffect } from 'react';
import api from '../services/api'; 
import { toast } from 'react-toastify';

interface AddLeadModalProps {
  show: boolean;
  onClose: () => void;
  onSuccess: () => void;
  fetchData:any
}

interface Status { id: number; name: string; }

export default function AddLeadModal({ show, onClose, onSuccess, fetchData }: AddLeadModalProps) {
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [statusId, setStatusId] = useState('');
  const [statuses, setStatuses] = useState<Status[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
 
  useEffect(() => {
    if (show) {
      api.get('/statuses').then(res => setStatuses(res.data.data)).catch(() => {});
    }
  }, [show]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = {
        name,
        country_code: countryCode,
        phone,
        status_id: Number(statusId),
      };

      const response = await api.post('/leads', payload);
       console.log('response', response)
      if (response.data.status) { 
        setName(''); setCountryCode('+91'); setPhone(''); setStatusId('');
        onSuccess(); 
        onClose();
        toast.success('Lead created successfully!'); 
        fetchData(); 
      } else {
        setError(response.data.message || 'Failed to create lead');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;
  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Add New Lead</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              {error && <div className="alert alert-danger py-2">{error}</div>}
              
              <div className="mb-3">
                <label className="form-label">Name <span className="text-danger">*</span></label>
                <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>

              <div className="row mb-3">
                <div className="col-4">
                  <label className="form-label">Country Code <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" value={countryCode} onChange={(e) => setCountryCode(e.target.value)} required />
                </div>
                <div className="col-8">
                  <label className="form-label">Phone <span className="text-danger">*</span></label>
                  <input type="text" className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Status <span className="text-danger">*</span></label>
                <select className="form-select" value={statusId} onChange={(e) => setStatusId(e.target.value)} required>
                  <option value="">Select Status</option>
                  {statuses.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Saving...' : 'Save Lead'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}