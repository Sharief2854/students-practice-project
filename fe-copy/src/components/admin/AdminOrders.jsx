import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        // Read token from localStorage and attach it manually to the request header
        const token = localStorage.getItem('token');
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/orders`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(res.data);
      } catch (err) {
        setError('Failed to load orders');
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="card">
      <h2>All Customer Orders ({orders.length})</h2>
      {error && <p className="error">{error}</p>}
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} className="card">
            <p>
              <strong>Order ID:</strong> {order._id}{' '}
              <span className="badge">{order.status}</span>
            </p>
            <p>
              <strong>Customer:</strong> {order.customer?.name} ({order.customer?.email})
            </p>
            <p>
              <strong>Total:</strong> Rs. {order.totalAmount}
            </p>
            <ul>
              {order.items.map((item, idx) => (
                <li key={idx}>
                  {item.name} — {item.quantity} x Rs. {item.price}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
}
