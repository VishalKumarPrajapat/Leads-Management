import { useEffect, useState } from 'react';
import api from '../services/api';

interface StatusCount { status_name: string; count: number; }
interface Lead { id: number; name: string; country_code: string; phone: string; status_name: string; updated_at: string; }
interface Followup { id: number; lead_name: string; status_name: string; message: string; next_interaction_date: string; }
interface Stats { total_leads: number; status_counts: StatusCount[]; upcoming_followups: Followup[]; recent_leads: Lead[]; }

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/dashboard-stats')
      .then(res => setStats(res.data.data))
      .catch(err => setError(err.response?.data?.message || 'Failed to load dashboard'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>;
  if (error) return <div className="alert alert-danger">{error} YESSSS</div>;
  if (!stats) return null;

  return (
    <div>
      <h4 className="mb-4">Dashboard</h4>

      {/* Summary cards */}
      <div className="row g-3 mb-4">
        <div className="col-12 col-md-3">
          <div className="card text-center shadow-sm"><div className="card-body">
            <h6 className="text-muted">Total Leads</h6>
            <h2 className="text-primary mb-0">{stats.total_leads}</h2>
          </div></div>
        </div>
        {stats.status_counts.map(sc => (
          <div className="col-6 col-md-2" key={sc.status_name}>
            <div className="card text-center shadow-sm"><div className="card-body">
              <h6 className="text-muted">{sc.status_name}</h6>
              <h4 className="mb-0">{sc.count}</h4>
            </div></div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* Recent leads */}
        <div className="col-12 col-lg-7">
          <div className="card shadow-sm">
            <div className="card-header bg-white fw-bold">Recently Added / Updated Leads</div>
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead><tr><th>Name</th><th>Phone</th><th>Status</th><th>Updated</th></tr></thead>
                <tbody>
                  {stats.recent_leads.length === 0 ? (
                    <tr><td colSpan={4} className="text-center text-muted py-4">No leads yet</td></tr>
                  ) : stats.recent_leads.map(l => (
                    <tr key={l.id}>
                      <td>{l.name}</td>
                      <td>{l.country_code} {l.phone}</td>
                      <td><span className="badge bg-secondary">{l.status_name}</span></td>
                      <td>{l.updated_at}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Upcoming follow-ups */}
        <div className="col-12 col-lg-5">
          <div className="card shadow-sm">
            <div className="card-header bg-white fw-bold">Upcoming Follow-ups</div>
            <div className="card-body">
              {stats.upcoming_followups.length === 0 ? (
                <p className="text-muted mb-0">No upcoming follow-ups.</p>
              ) : stats.upcoming_followups.map(u => (
                <div className="border-bottom pb-2 mb-2" key={u.id}>
                  <div className="d-flex justify-content-between">
                    <strong>{u.lead_name}</strong>
                    <span className="badge bg-info text-dark">{u.next_interaction_date}</span>
                  </div>
                  <small className="text-muted">{u.status_name}: {u.message}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}