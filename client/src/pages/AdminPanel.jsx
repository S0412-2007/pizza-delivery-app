import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import '../App.css';

function AdminPanel() {
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (user.role !== 'admin') {
      navigate('/dashboard');
      return;
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [itemsRes, ordersRes] = await Promise.all([
        api.get('/admin/items'),
        api.get('/admin/orders'),
      ]);
      setItems(itemsRes.data);
      setOrders(ordersRes.data);
    } catch (err) {
      setMessage('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleStockUpdate = async (itemId, newStock) => {
    try {
      await api.put(`/admin/items/${itemId}/stock`, { stock: Number(newStock) });
      setMessage('✅ Stock updated successfully');
      fetchData();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('❌ Failed to update stock');
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await api.put(`/admin/orders/${orderId}/status`, { orderStatus: newStatus });
      setMessage('✅ Order status updated');
      fetchData();
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setMessage('❌ Failed to update order status');
    }
  };

  const statusLabels = {
    placed: '📋 Placed',
    in_kitchen: '👨‍🍳 Kitchen',
    out_for_delivery: '🛵 Delivery',
    delivered: '✅ Delivered',
  };

  if (loading) return <p className="loading">Loading admin panel</p>;

  return (
    <div>
      <nav className="navbar">
        <h2>🍕 Pizza<span>Hub</span> — Admin</h2>
        <div className="navbar-buttons">
          <button className="btn btn-outline btn-sm" onClick={() => navigate('/dashboard')}>
            ← Dashboard
          </button>
        </div>
      </nav>

      <div className="page-container">
        <div className="hero-banner" style={{ marginBottom: '30px' }}>
          <div>
            <h1>⚙️ Admin Panel</h1>
            <p>Manage inventory and track all orders in real time</p>
          </div>
          <span className="hero-emoji">📊</span>
        </div>

        {message && (
          <p className={message.includes('✅') ? 'success-msg' : 'error-msg'}>
            {message}
          </p>
        )}

        {/* Inventory Management */}
        <h2 className="section-title" style={{ marginBottom: '15px' }}>
          📦 Inventory Management
        </h2>

        <table className="admin-table" style={{ marginBottom: '40px' }}>
          <thead>
            <tr>
              <th>Item</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Update Stock</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id}>
                <td style={{ color: '#eaeaea', fontWeight: '600' }}>{item.name}</td>
                <td style={{ textTransform: 'capitalize', color: '#f4a261' }}>{item.category}</td>
                <td>
                  <span style={{
                    color: item.stock < 20 ? '#e63946' : '#2a9d8f',
                    fontWeight: '700',
                    fontSize: '15px'
                  }}>
                    {item.stock < 20 ? `⚠️ ${item.stock}` : item.stock}
                  </span>
                </td>
                <td>
                  <input
                    type="number"
                    defaultValue={item.stock}
                    id={`stock-${item._id}`}
                    className="stock-input"
                    min="0"
                  />
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => {
                      const val = document.getElementById(`stock-${item._id}`).value;
                      handleStockUpdate(item._id, val);
                    }}
                  >
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* All Orders */}
        <h2 className="section-title" style={{ marginBottom: '15px' }}>
          🧾 All Orders
        </h2>

        {orders.length === 0 && (
          <div className="empty-state">
            <span className="emoji">📭</span>
            <p>No orders yet</p>
          </div>
        )}

        {orders.map((order) => (
          <div key={order._id} className="order-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <h3 style={{ color: '#f4a261' }}>🍕 Order</h3>
              <span style={{ color: '#ffd60a', fontWeight: '700', fontSize: '18px' }}>
                ₹{order.totalPrice}
              </span>
            </div>

            <p><strong>Customer:</strong> {order.user?.name} ({order.user?.email})</p>
            <p style={{ marginBottom: '12px' }}>
              <strong>Payment:</strong>{' '}
              <span style={{ color: order.paymentStatus === 'paid' ? '#2a9d8f' : '#f4a261' }}>
                {order.paymentStatus}
              </span>
            </p>

            <p style={{ marginBottom: '8px', color: '#888', fontSize: '13px' }}>
              Update Order Status:
            </p>
            <div>
              {Object.entries(statusLabels).map(([status, label]) => (
                <button
                  key={status}
                  className={`status-btn ${order.orderStatus === status ? 'active' : ''}`}
                  onClick={() => handleStatusUpdate(order._id, status)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminPanel;