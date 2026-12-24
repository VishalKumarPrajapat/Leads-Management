import { useState } from 'react';
import { useStatuses } from '../hooks/useStatuses';
import type { Status } from '../hooks/useStatuses';
import StatusModal from '../components/StatusModal';

export default function Statuses() { 
  const { statuses, loading, saveStatus, toggleStatus } = useStatuses();
  const [showModal, setShowModal] = useState(false);
  const [editStatus, setEditStatus] = useState<Status | null>(null); 

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>Lead Status Management</h4>
        <button className="btn btn-primary" onClick={() => { setEditStatus(null); setShowModal(true); }}>+ Add Status</button>
      </div>

      <div className="card shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={4} className="text-center py-4"><div className="spinner-border"></div></td></tr>
              ) : (
                statuses.map((s, i) => (
                  <tr key={s.id}>
                    <td>{i + 1}</td>
                    <td>{s.name}</td>
                    <td>
                      <span className={`badge ${s.is_active == 1 ? 'bg-success' : 'bg-secondary'}`}>
                        {s.is_active == 1 ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-1" onClick={() => { setEditStatus(s); setShowModal(true); }}>
                        Edit
                      </button> 
                      <button 
                        className={`btn btn-sm ${s.is_active == 1 ? 'btn-outline-warning' : 'btn-outline-success'}`} 
                        onClick={() => toggleStatus(s)}
                      >
                        {s.is_active == 1 ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <StatusModal show={showModal} status={editStatus} onClose={() => setShowModal(false)} onSave={saveStatus} />
    </div>
  );
}