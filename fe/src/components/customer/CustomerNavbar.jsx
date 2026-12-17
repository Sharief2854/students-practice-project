import { NavLink, useNavigate } from 'react-router-dom';

export default function CustomerNavbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear JWT token on logout and return to login page
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <header>
      <h1>Veggie Mart</h1>
      <nav>
        <NavLink to="/customer" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Shop Veggies
        </NavLink>
        <NavLink to="/customer/orders" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          My Orders
        </NavLink>
        <NavLink to="/customer/profile" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Profile
        </NavLink>
        <button className="secondary" onClick={handleLogout}>
          Logout
        </button>
      </nav>
    </header>
  );
}
