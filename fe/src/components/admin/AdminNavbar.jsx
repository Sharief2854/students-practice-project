import { NavLink, useNavigate } from 'react-router-dom';

export default function AdminNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear JWT token on logout and return to login page
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <header>
      <h1>Veggie Mart — Admin</h1>
      <nav>
        <NavLink to="/admin" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Inventory
        </NavLink>
        <NavLink to="/admin/add" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          + Add Veggie
        </NavLink>
        <NavLink to="/admin/orders" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Orders
        </NavLink>
        <NavLink to="/admin/profile" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Profile
        </NavLink>
        <button className="secondary" onClick={handleLogout}>
          Logout
        </button>
      </nav>
    </header>
  );
}
