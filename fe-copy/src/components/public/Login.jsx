import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, { email, password });
      // Store only the JWT access token (never store user details in localStorage)
      localStorage.setItem('token', res.data.token);

      // Redirect to the matching dashboard based on user role
      if (res.data.user.role === 'admin') {
        navigate('/admin');
      } else if (res.data.user.role === 'customer') {
        navigate('/customer');
      } else {
        setError('Unknown user role');
      }

    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="card" style={{ maxWidth: 400, margin: '0 auto' }}>
      <h2>Login</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      <p style={{ marginTop: 12 }}>
        New customer?{' '}
        <Link to="/register">
          <button type="button" className="secondary">
            Register
          </button>
        </Link>
      </p>
    </div>
  );
}
