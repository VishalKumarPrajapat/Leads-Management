import { useState } from 'react';
import { useLeadImportExport } from '../hooks/useLeadImportExport';

interface ImportModalProps {
  show: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ImportModal({ show, onClose, onSuccess }: ImportModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const { importLeads } = useLeadImportExport();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    const success = await importLeads(file);
    setLoading(false);

    /** Table refresh */
    if (success) {
      setFile(null);
      onSuccess(); 
      onClose();   
    }
  };

  if (!show) return null;
  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Import Leads (CSV)</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Upload CSV File <span className="text-danger">*</span></label>
                <input 
                  type="file" 
                  className="form-control" 
                  accept=".csv"
                  onChange={handleFileChange} 
                  required 
                />
                <small className="text-muted">
                  Format: Name, Country Code, Phone, Status (e.g. New, Contacted)
                </small>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={!file || loading}>
                {loading ? 'Importing...' : 'Import'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}