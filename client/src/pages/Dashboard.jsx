import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import '../App.css';

function Dashboard() {
  const [items, setItems] = useState({ base: [], sauce: [], cheese: [], veggie: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await api.get('/pizza/items');
        setItems(res.data);
      } catch (err) {
        setError('Failed to load pizza items');
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) return <p className="loading">Loading menu</p>;
  if (error) return <p style={{ textAlign: 'center', marginTop: '50px', color: '#e63946' }}>{error}</p>;

  const renderCategory = (emoji, title, list) => (
    <div style={{ marginBottom: '35px' }}>
      <h3 className="section-title">{emoji} {title}</h3>
      <div className="grid-3">
        {list.map((item) => (
          <div key={item._id} className="item-card">
            <h4>{item.name}</h4>
            <p className="price">₹{item.price}</p>
            <p className={`stock ${item.stock < 20 ? 'stock-low' : 'stock-ok'}`}>
              {item.stock < 20 ? `⚠️ Low: ${item.stock}` : `In stock`}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2>🍕 Pizza<span>Hub</span></h2>
        <div className="navbar-buttons">
          <button className="btn btn-dark btn-sm" onClick={() => navigate('/my-orders')}>
            📦 My Orders
          </button>
          {user.role === 'admin' && (
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/admin')}>
              ⚙️ Admin
            </button>
          )}
          <button className="btn btn-outline btn-sm" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="page-container">
        {/* Hero Banner */}
        <div className="hero-banner">
          <div>
            <h1>Welcome back, {user.name || 'Pizza Lover'}! 👋</h1>
            <p>Craft your perfect pizza from our fresh ingredients</p>
          </div>
          <span className="hero-emoji">🍕</span>
        </div>

        {/* Menu */}
        {renderCategory('🫓', 'Choose Your Base', items.base)}
        {renderCategory('🍅', 'Choose Your Sauce', items.sauce)}
        {renderCategory('🧀', 'Choose Your Cheese', items.cheese)}
        {renderCategory('🥦', 'Choose Your Veggies', items.veggie)}

        {/* Order Button */}
        <button
          className="btn btn-primary"
          onClick={() => navigate('/order')}
          style={{ width: '100%', padding: '18px', fontSize: '18px', borderRadius: '12px', marginTop: '10px' }}
        >
          🍕 Build Your Pizza Now
        </button>
      </div>
    </div>
  );
}

export default Dashboard;