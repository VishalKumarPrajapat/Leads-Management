import { NavLink, Outlet, useNavigate } from 'react-router-dom';

export default function Layout() {
  const navigate = useNavigate();
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const isAdmin = user?.role === 'admin';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
          <span className="navbar-brand fw-bold">Lead Management</span>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="mainNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active text-white fw-bold' : '')} to="/dashboard">Dashboard</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active text-white fw-bold' : '')} to="/leads">Leads</NavLink>
              </li>
              {isAdmin && (
                <>
                   <li className="nav-item">
                  <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active text-white fw-bold' : '')} to="/users">Users</NavLink>
                </li>
                  <li className="nav-item">
                    <NavLink className={({ isActive }) => 'nav-link' + (isActive ? ' active text-white fw-bold' : '')} to="/statuses">Statuses</NavLink>
                  </li>
                </>
              )}
            </ul>
            <span className="navbar-text text-white me-3">
              {user?.name} <span className="badge bg-light text-dark ms-1">{user?.role?.toUpperCase()}</span>
            </span>
            <button className="btn btn-light btn-sm" onClick={handleLogout}>Logout</button>
          </div>
        </div>
      </nav>

      <main className="container-fluid p-4 bg-light" style={{ minHeight: '100vh' }}>
        <Outlet />
      </main>
    </div>
  );
}