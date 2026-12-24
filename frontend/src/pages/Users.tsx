import { useState } from 'react';
import { useUsers } from '../hooks/useUsers';
import type { User } from '../hooks/useUsers';
import UserModal from '../components/UserModal';

export default function Users() {
  const { users, loading, saveUser } = useUsers();
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);

  const handleSave = async (payload: any, id?: number) => {
    return await saveUser(payload, id);
  };

  const handleToggleActive = async (user: User) => { 
    const payload = {
      name: user.name,
      email: user.email,
      role: user.role,
      is_active: user.is_active == 1 ? 0 : 1,
    };
    await saveUser(payload, user.id);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>User Management (Admin Only)</h4>
        <button className="btn btn-primary" onClick={() => { setEditUser(null); setShowModal(true); }}>
          + Add User
        </button>
      </div>

      <div className="card shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} className="text-center py-4"><div className="spinner-border text-primary"></div></td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-4 text-muted">No users found</td></tr>
              ) : (
                users.map((u, index) => (
                  <tr key={u.id}>
                    <td>{index + 1}</td>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td><span className={`badge ${u.role == 'admin' ? 'bg-danger' : 'bg-success'}`}>{u.role.toUpperCase()}</span></td>
                    <td>
                      <span className={`badge ${u.is_active == 1 ? 'bg-success' : 'bg-secondary'}`}>
                        {u.is_active == 1 ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary me-1" onClick={() => { setEditUser(u); setShowModal(true); }}>Edit</button>
                      <button 
                        className={`btn btn-sm ${u.is_active == 1 ? 'btn-outline-warning' : 'btn-outline-success'}`}
                        onClick={() => handleToggleActive(u)}
                      >
                        {u.is_active == 1 ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <UserModal 
        show={showModal} 
        user={editUser} 
        onClose={() => setShowModal(false)} 
        onSave={handleSave} 
      />
    </div>
  );
}