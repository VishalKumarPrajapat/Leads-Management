import { useState, useEffect } from 'react';
import type { Status } from '../hooks/useStatuses';

interface StatusModalProps {
  show: boolean;
  status: Status | null;
  onClose: () => void;
  onSave: (payload: any, id?: number) => Promise<boolean>;
}

export default function StatusModal({ show, status, onClose, onSave }: StatusModalProps) {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (show) setName(status ? status.name : '');
  }, [show, status]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const success = await onSave({ name, is_active: 1 }, status?.id);
    setLoading(false);
    if (success) onClose();
  };

  if (!show) return null;
  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
      <div className="modal-dialog modal-sm">
        <div className="modal-content">
          <div className="modal-header">
            <h6 className="modal-title">{status ? 'Edit Status' : 'Add Status'}</h6>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g. New, Contacted" />
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary btn-sm" disabled={loading}>{loading ? 'Saving...' : 'Save'}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}