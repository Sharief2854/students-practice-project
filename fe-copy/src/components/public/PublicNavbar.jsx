import { Link } from 'react-router-dom';

function PublicNavbar() {
  return (
    <header>
      <Link to="/" style={{ color: '#fff', textDecoration: 'none' }}>
        <h1>Veggie Mart</h1>
      </Link>
      <nav>
        <Link to="/login">
          <button className="secondary">Login</button>
        </Link>
        <Link to="/register">
          <button className="secondary">Register</button>
        </Link>
      </nav>
    </header>
  );
}

export default PublicNavbar;
