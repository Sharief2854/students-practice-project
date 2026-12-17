import { useEffect, useState } from 'react';
import api from '../../api';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders');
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
