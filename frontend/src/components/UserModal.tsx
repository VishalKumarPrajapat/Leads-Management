import { useState, useEffect } from 'react';
import type { User } from '../hooks/useUsers';

interface UserModalProps {
  show: boolean;
  user: User | null; 
  onClose: () => void;
  onSave: (payload: any, id?: number) => Promise<boolean>;
}

export default function UserModal({ show, user, onClose, onSave }: UserModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'admin' | 'user'>('user');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (show) {
      if (user) { 
        setName(user.name);
        setEmail(user.email);
        setRole(user.role);
        setPassword(''); 
      } else { 
        setName(''); setEmail(''); setPassword(''); setRole('user');
      }
    }
  }, [show, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); 
    if (!user && !password) {
      alert('Password is required for new user');
      return;
    }

    setLoading(true);
    const payload: any = { name, email, role };
    if (password) payload.password = password;
    const success = await onSave(payload, user?.id);
    setLoading(false);
    if (success) onClose();
  };

  if (!show) return null;

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{user ? 'Edit User' : 'Add New User'}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Name <span className="text-danger">*</span></label>
                <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email <span className="text-danger">*</span></label>
                <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">
                  Password {user ? <span className="text-muted small">(Leave blank to keep current)</span> : <span className="text-danger">*</span>}
                </label>
                <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required={!user} />
              </div>
              <div className="mb-3">
                <label className="form-label">Role <span className="text-danger">*</span></label>
                <select className="form-select" value={role} onChange={(e) => setRole(e.target.value as 'admin' | 'user')} required>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Saving...' : 'Save User'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}