import { useLeads } from '../hooks/useLeads';
import AddLeadModal from '../components/AddLeadModal';
import EditLeadModal from '../components/EditLeadModal';
import ConfirmDialog from '../components/ConfirmDialog';
import ImportModal from '../components/ImportModal';

export default function Leads() { 
 const {
  leads, statuses, loading, page, perPage, totalPages, search, statusId,
  showAddModal, editLead, deleteLeadId, isDeleting, showImportModal,
  isAdmin, user,
  setShowAddModal, setEditLead, setDeleteLeadId, setSearch, setStatusId, setPage,setShowImportModal,
  navigate, fetchData, handleConfirmDelete, handleSearch, clearFilters, exportLeads,
  updateLead   
} = useLeads();

  return (
    <div>
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>Leads Management</h4>
        <div className="d-flex gap-2">
          {isAdmin && (
            <>
              <button className="btn btn-success" onClick={() => exportLeads({ search, status_id: statusId })}>
                Export CSV
              </button>
              <button className="btn btn-warning" onClick={() => setShowImportModal(true)}>
                Import CSV
              </button>
            </>
          )}
          <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            + Add Lead
          </button>
        </div>
      </div>

      {/* FiltersData */}
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <form onSubmit={handleSearch} className="row g-3 align-items-end">
            <div className="col-md-5">
              <label className="form-label">Search (Name/Phone)</label>
              <input
                type="text"
                className="form-control"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Filter by Status</label>
              <select
                className="form-select"
                value={statusId}
                onChange={(e) => setStatusId(e.target.value)}
              >
                <option value="">All Statuses</option>
                {statuses.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-3 d-flex gap-2">
              <button type="submit" className="btn btn-success flex-fill">
                Search
              </button>
              <button type="button" className="btn btn-secondary" onClick={clearFilters}>
                Clear
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Leads Table */}
      <div className="card shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Phone</th>
                <th>Status</th>
                {isAdmin && <th>Created By</th>}
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={isAdmin ? 6 : 5} className="text-center py-4">
                    <div className="spinner-border text-primary"></div>
                  </td>
                </tr>
              ) : leads.length === 0 ? (
                <tr>
                  <td colSpan={isAdmin ? 6 : 5} className="text-center py-4 text-muted">
                    No leads found
                  </td>
                </tr>
              ) : (
                leads.map((lead, index) => {
                  const canEdit = isAdmin || lead.created_by === user?.id;

                  return (
                    <tr key={lead.id}>
                      <td>{(page - 1) * perPage + index + 1}</td>
                      <td>{lead.name}</td>
                      <td>{lead.country_code} {lead.phone}</td>
                      <td><span className="badge bg-info text-dark">{lead.status_name}</span></td>
                      {isAdmin && <td>{lead.created_by_name}</td>}
                      <td>
                        <button className="btn btn-sm btn-info me-1" onClick={() => navigate(`/leads/${lead.id}`)}>
                          View
                        </button>
                        {canEdit && (
                          <>
                            <button className="btn btn-sm btn-outline-primary me-1" onClick={() => setEditLead(lead)}>
                              Edit
                            </button>
                            <button className="btn btn-sm btn-outline-danger" onClick={() => setDeleteLeadId(lead.id)}>
                              Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="card-footer d-flex justify-content-between align-items-center">
            <span className="text-muted">Page {page} of {totalPages}</span>
            <div>
              <button className="btn btn-sm btn-outline-secondary me-2" disabled={page === 1} onClick={() => setPage(page - 1)}>
                Previous
              </button>
              <button className="btn btn-sm btn-outline-secondary" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <AddLeadModal show={showAddModal} onClose={() => setShowAddModal(false)} onSuccess={() => {}} fetchData={fetchData} />
      <EditLeadModal show={!!editLead} lead={editLead} onClose={() => setEditLead(null)} updateLead={updateLead} />
      
      <ConfirmDialog
        show={!!deleteLeadId}
        title="Delete Lead"
        message="Are you sure you want to delete this lead? This action cannot be undone."
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteLeadId(null)}
        loading={isDeleting}
      />

      <ImportModal show={showImportModal} onClose={() => setShowImportModal(false)} onSuccess={() => {}} />
    </div>
  );
}