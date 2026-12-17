import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function CustomerShop() {
  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/products`);
        setProducts(res.data);
      } catch (err) {
        setError('Failed to load veggies');
      }
    };
    fetchProducts();
  }, []);

  const handleOrder = async (productId) => {
    setError('');
    const qty = Number(quantities[productId] || 1);
    try {
      // Read token from localStorage and attach it manually to the request header
      const token = localStorage.getItem('token');
      await axios.post(
        `${import.meta.env.VITE_API_URL}/orders`,
        { items: [{ productId, quantity: qty }] },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate('/customer/orders');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    }
  };

  return (
    <div>
      <h2>Shop Fresh Veggies</h2>
      {error && <p className="error">{error}</p>}
      {products.length === 0 ? (
        <p>No vegetables available right now.</p>
      ) : (
        <div className="grid">
          {products.map((p) => (
            <div className="card" key={p._id}>
              <h4>{p.name}</h4>
              <p>
                <strong>Rs. {p.price}</strong> / {p.unit}
              </p>
              <p>Available: {p.stock}</p>
              <input
                type="number"
                min="1"
                max={p.stock}
                value={quantities[p._id] || 1}
                onChange={(e) => setQuantities({ ...quantities, [p._id]: e.target.value })}
              />
              <button disabled={p.stock < 1} onClick={() => handleOrder(p._id)}>
                {p.stock < 1 ? 'Out of Stock' : 'Order Now'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
