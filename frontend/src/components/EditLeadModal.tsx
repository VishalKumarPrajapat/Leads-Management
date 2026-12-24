import { useState, useEffect } from 'react';
import api from '../services/api';
import type { Lead } from '../hooks/useLeads';

interface EditLeadModalProps {
  show: boolean;
  lead: (Lead & { status_id?: number }) | null;
  onClose: () => void;
  updateLead: (id: number, payload: any) => Promise<boolean>;
}

interface Status { id: number; name: string; }

export default function EditLeadModal({ show, lead, onClose, updateLead }: EditLeadModalProps) {
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('');
  const [phone, setPhone] = useState('');
  const [statusId, setStatusId] = useState('');
  const [statuses, setStatuses] = useState<Status[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (show && lead) {
      setName(lead.name);
      setCountryCode(lead.country_code);
      setPhone(lead.phone);
      setStatusId(lead.status_id?.toString() || '');

      api.get('/statuses').then(res => setStatuses(res.data.data)).catch(() => {});
    }
  }, [show, lead]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lead) return;

    setLoading(true);
    const payload = { name, country_code: countryCode, phone, status_id: Number(statusId) };
    const success = await updateLead(lead.id, payload);
    setLoading(false);

    if (success) onClose();
  };

  if (!show || !lead) return null;

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Edit Lead</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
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
                  {statuses.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Updating...' : 'Update Lead'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}