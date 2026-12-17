import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Landing() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/products`);
        setProducts(res.data);
      } catch (err) {
        // Ignore error on landing page
      }
    };
    fetchProducts();
  }, []);

  return (
    <div>
      <div className="card">
        <h2>Welcome to Veggie Mart</h2>
        <p>Fresh vegetables delivered straight to your home.</p>
        <Link to="/login">
          <button>Login</button>
        </Link>{' '}
        <Link to="/register">
          <button className="secondary">Register as Customer</button>
        </Link>
      </div>

      <h3>Available Veggies</h3>
      {products.length === 0 ? (
        <p>No vegetables added yet.</p>
      ) : (
        <div className="grid">
          {products.map((p) => (
            <div className="card" key={p._id}>
              <h4>{p.name}</h4>
              <p>
                Rs. {p.price} / {p.unit}
              </p>
              <p>Stock: {p.stock}</p>
              {p.description && <p>{p.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
