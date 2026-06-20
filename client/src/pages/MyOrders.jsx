import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import '../App.css';

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders/my-orders');
        setOrders(res.data);
      } catch (err) {
        setError('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const statusConfig = (status) => {
    const map = {
      placed: { label: '📋 Order Placed', className: 'status-placed' },
      in_kitchen: { label: '👨‍🍳 In the Kitchen', className: 'status-kitchen' },
      out_for_delivery: { label: '🛵 Out for Delivery', className: 'status-delivery' },
      delivered: { label: '✅ Delivered', className: 'status-delivered' },
    };
    return map[status] || { label: status, className: '' };
  };

  if (loading) return <p className="loading">Loading orders</p>;
  if (error) return <p style={{ textAlign: 'center', marginTop: '50px', color: '#e63946' }}>{error}</p>;

  return (
    <div>
      <nav className="navbar">
        <h2>🍕 Pizza<span>Hub</span></h2>
      </nav>

      <div className="page-container">
        <button className="btn-back" onClick={() => navigate('/dashboard')}>
          ← Back to Dashboard
        </button>

        <h1 style={{ color: '#f4a261', marginBottom: '25px', fontSize: '26px' }}>
          📦 My Orders
        </h1>

        {orders.length === 0 && (
          <div className="empty-state">
            <span className="emoji">🍕</span>
            <p>No orders yet — go build your first pizza!</p>
            <button className="btn btn-primary" onClick={() => navigate('/order')}>
              Build a Pizza
            </button>
          </div>
        )}

        {orders.map((order) => {
          const { label, className } = statusConfig(order.orderStatus);
          return (
            <div key={order._id} className="order-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <h3 style={{ color: '#f4a261' }}>🍕 Custom Pizza</h3>
                <span className={`status-badge ${className}`}>{label}</span>
              </div>

              <p><strong>Base:</strong> {order.base?.name}</p>
              <p><strong>Sauce:</strong> {order.sauce?.name}</p>
              <p><strong>Cheese:</strong> {order.cheese?.name}</p>
              <p><strong>Veggies:</strong> {order.veggies?.map((v) => v.name).join(', ') || 'None'}</p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #2a2a4a' }}>
                <p style={{ fontSize: '18px', fontWeight: '700', color: '#ffd60a' }}>
                  ₹{order.totalPrice}
                </p>
                <div>
                  <span style={{ color: order.paymentStatus === 'paid' ? '#2a9d8f' : '#f4a261', fontSize: '13px', marginRight: '10px' }}>
                    💳 {order.paymentStatus === 'paid' ? 'Paid' : 'Payment Pending'}
                  </span>
                  {order.paymentStatus === 'pending' && (
                    <button
                      className="btn btn-yellow btn-sm"
                      onClick={() => alert('Razorpay test mode integration is fully coded. Full activation pending bank account setup on Razorpay dashboard.')}
                    >
                      Pay Now
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MyOrders;