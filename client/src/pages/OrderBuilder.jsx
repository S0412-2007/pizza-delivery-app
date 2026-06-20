import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import '../App.css';

function OrderBuilder() {
  const [items, setItems] = useState({ base: [], sauce: [], cheese: [], veggie: [] });
  const [selectedBase, setSelectedBase] = useState('');
  const [selectedSauce, setSelectedSauce] = useState('');
  const [selectedCheese, setSelectedCheese] = useState('');
  const [selectedVeggies, setSelectedVeggies] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await api.get('/pizza/items');
        setItems(res.data);
      } catch (err) {
        setMessage('Failed to load items');
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  const toggleVeggie = (id) => {
    setSelectedVeggies((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  };

  const calculateTotal = () => {
    const base = items.base.find((b) => b._id === selectedBase);
    const sauce = items.sauce.find((s) => s._id === selectedSauce);
    const cheese = items.cheese.find((c) => c._id === selectedCheese);
    const veggies = items.veggie.filter((v) => selectedVeggies.includes(v._id));
    return (
      (base?.price || 0) +
      (sauce?.price || 0) +
      (cheese?.price || 0) +
      veggies.reduce((sum, v) => sum + v.price, 0)
    );
  };

  const handleSubmit = async () => {
    if (!selectedBase || !selectedSauce || !selectedCheese) {
      setMessage('Please select a base, sauce, and cheese.');
      return;
    }
    try {
      const res = await api.post('/orders/create', {
        baseId: selectedBase,
        sauceId: selectedSauce,
        cheeseId: selectedCheese,
        veggieIds: selectedVeggies,
      });
      setMessage(`✅ Order placed! Total: ₹${res.data.order.totalPrice}`);
      setTimeout(() => navigate('/my-orders'), 1500);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to place order');
    }
  };

  if (loading) return <p className="loading">Loading menu</p>;

  const renderSelection = (emoji, title, list, selected, setSelected) => (
    <div style={{ marginBottom: '30px' }}>
      <h3 className="section-title">{emoji} {title}</h3>
      <div className="grid-3">
        {list.map((item) => (
          <div
            key={item._id}
            className={`item-card ${selected === item._id ? 'selected' : ''}`}
            onClick={() => setSelected(item._id)}
          >
            <h4>{item.name}</h4>
            <p className="price">₹{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );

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
          🍕 Build Your Perfect Pizza
        </h1>

        {renderSelection('🫓', 'Step 1 — Choose Your Base', items.base, selectedBase, setSelectedBase)}
        {renderSelection('🍅', 'Step 2 — Choose Your Sauce', items.sauce, selectedSauce, setSelectedSauce)}
        {renderSelection('🧀', 'Step 3 — Choose Your Cheese', items.cheese, selectedCheese, setSelectedCheese)}

        <div style={{ marginBottom: '30px' }}>
          <h3 className="section-title">🥦 Step 4 — Add Your Veggies (pick as many as you like)</h3>
          <div className="grid-3">
            {items.veggie.map((item) => (
              <div
                key={item._id}
                className={`item-card ${selectedVeggies.includes(item._id) ? 'selected' : ''}`}
                onClick={() => toggleVeggie(item._id)}
              >
                <h4>{item.name}</h4>
                <p className="price">₹{item.price}</p>
                {selectedVeggies.includes(item._id) && (
                  <p style={{ color: '#2a9d8f', fontSize: '12px', marginTop: '4px' }}>✓ Added</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="total-bar">
          Your Total: <span>₹{calculateTotal()}</span>
        </div>

        {message && (
          <p className={message.includes('✅') ? 'success-msg' : 'error-msg'}>
            {message}
          </p>
        )}

        <button
          className="btn btn-primary"
          onClick={handleSubmit}
          style={{ width: '100%', padding: '18px', fontSize: '18px', borderRadius: '12px' }}
        >
          🛒 Place Order
        </button>
      </div>
    </div>
  );
}

export default OrderBuilder;