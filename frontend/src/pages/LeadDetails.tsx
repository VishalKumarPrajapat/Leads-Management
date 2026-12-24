import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLeadDetails } from '../hooks/useLeadDetails';

export default function LeadDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const leadId = id ? Number(id) : null; 
  const { lead, loading, addUpdate } = useLeadDetails(leadId);
  /**Form State */
  const [statusId, setStatusId] = useState('');
  const [message, setMessage] = useState('');
  const [nextDate, setNextDate] = useState('');

  const handleAddUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusId || !message) return;
    
    addUpdate({
      status_id: Number(statusId),
      message,
      next_interaction_date: nextDate || ''
    });
    
    /** Form reset */
    setMessage('');
    setNextDate('');
  };

  if (loading) return <div className="text-center py-5"><div className="spinner-border"></div></div>;
  if (!lead) return <div className="alert alert-danger">Lead not found.</div>;

  return (
    <div className="row g-4">
      {/* Lead Info & Add Update Form */}
      <div className="col-md-5">
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-white fw-bold d-flex justify-content-between">
            <span>Lead Information</span>
            <button className="btn btn-sm btn-secondary" onClick={() => navigate(-1)}>Back</button>
          </div>
          <div className="card-body">
            <p><strong>Name:</strong> {lead.name}</p>
            <p><strong>Phone:</strong> {lead.country_code} {lead.phone}</p>
            <p><strong>Status:</strong> <span className="badge bg-info">{lead.status_name}</span></p>
            <p><strong>Created By:</strong> {lead.created_by_name}</p>
            <p className="text-muted small">Created at: {lead.created_at}</p>
          </div>
        </div> 
        <div className="card shadow-sm">
          <div className="card-header bg-white fw-bold">Add Follow-up / Update</div>
          <div className="card-body">
            <form onSubmit={handleAddUpdate}>
              <div className="mb-3">
                <label className="form-label">Status <span className="text-danger">*</span></label>
                <select className="form-select" value={statusId} onChange={(e) => setStatusId(e.target.value)} required>
                  <option value="">Select Status</option>
                  {/* Note: In a real app, fetch statuses here. For now, using lead's current status or hardcoding for demo */}
                  <option value="1">New</option>
                  <option value="2">Contacted</option>
                  <option value="3">Interested</option>
                  <option value="4">Follow-up</option>
                  <option value="5">Converted</option>
                  <option value="6">Not Interested</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Message / Note <span className="text-danger">*</span></label>
                <textarea className="form-control" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} required></textarea>
              </div>
              <div className="mb-3">
                <label className="form-label">Next Interaction Date (Optional)</label>
                <input type="date" className="form-control" value={nextDate} onChange={(e) => setNextDate(e.target.value)} />
              </div>
              <button type="submit" className="btn btn-primary w-100">Save Update</button>
            </form>
          </div>
        </div>
      </div>

      {/* Right Column => > History Section  */}
      <div className="col-md-7">
        <div className="card shadow-sm">
          <div className="card-header bg-white fw-bold">Update History</div>
          <div className="card-body">
            {lead.updates.length === 0 ? (
              <p className="text-muted text-center py-4">No history available.</p>
            ) : (
              <div className="timeline">
                {lead.updates.map((update) => (
                  <div className="border-start border-3 border-primary ps-3 mb-4" key={update.id}>
                    <div className="d-flex justify-content-between mb-1">
                      <strong>{update.status_name}</strong>
                      <small className="text-muted">{update.created_at}</small>
                    </div>
                    <p className="mb-1">{update.message}</p>
                    {update.next_interaction_date && (
                      <small className="text-info">Next follow-up: {update.next_interaction_date}</small>
                    )}
                    <div className="mt-1"><small className="text-muted">By: {update.created_by_name}</small></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}