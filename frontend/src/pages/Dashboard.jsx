import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import '../styles/Dashboard.css';

function Dashboard() {
  const { user } = useContext(AuthContext);
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('items');
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'Lunch',
    availability: true,
    description: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (user?.role === 'management') {
      fetchItems();
      if (activeTab === 'orders') {
        fetchOrders();
      }
    }
  }, [activeTab, user]);

  const fetchItems = async () => {
    try {
      const response = await axios.get('/api/menu');
      setItems(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch items');
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await axios.get('/api/orders');
      setOrders(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch orders');
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.name || !formData.price || !formData.category) {
      setError('Please fill in required fields');
      return;
    }

    try {
      if (editingItem) {
        await axios.put(`/api/menu/${editingItem._id}`, formData);
        setSuccess('Item updated successfully');
      } else {
        await axios.post('/api/menu', formData);
        setSuccess('Item added successfully');
      }
      fetchItems();
      resetForm();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to save item');
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      price: item.price,
      category: item.category,
      availability: item.availability,
      description: item.description
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await axios.delete(`/api/menu/${id}`);
        setSuccess('Item deleted successfully');
        fetchItems();
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to delete item');
      }
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axios.put(`/api/orders/${orderId}/status`, { status: newStatus });
      setSuccess('Order status updated');
      fetchOrders();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update order');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      category: 'Lunch',
      availability: true,
      description: ''
    });
    setEditingItem(null);
    setShowForm(false);
  };

  if (!user || user.role !== 'management') {
    return <div className="error-message">Access denied. Management only.</div>;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Management Dashboard</h1>
        <p>Welcome, {user.name}</p>
      </div>

      <div className="dashboard-nav">
        <button 
          className={`nav-btn ${activeTab === 'items' ? 'active' : ''}`}
          onClick={() => setActiveTab('items')}
        >
          📋 Menu Items
        </button>
        <button 
          className={`nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          📦 Orders
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      {activeTab === 'items' && (
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Menu Items</h2>
            <button 
              className="add-btn"
              onClick={() => {
                if (showForm) resetForm();
                else setShowForm(true);
              }}
            >
              {showForm ? '✕ Cancel' : '+ Add Item'}
            </button>
          </div>

          {showForm && (
            <form onSubmit={handleSubmit} className="item-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Item name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Price *</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    step="0.01"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Category *</label>
                  <select name="category" value={formData.category} onChange={handleInputChange}>
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Snacks">Snacks</option>
                    <option value="Beverages">Beverages</option>
                    <option value="Desserts">Desserts</option>
                  </select>
                </div>
                <div className="form-group checkbox">
                  <label>
                    <input
                      type="checkbox"
                      name="availability"
                      checked={formData.availability}
                      onChange={handleInputChange}
                    />
                    Available
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Item description (optional)"
                  rows="3"
                />
              </div>

              <button type="submit" className="submit-btn">
                {editingItem ? 'Update Item' : 'Add Item'}
              </button>
            </form>
          )}

          {loading ? (
            <p>Loading items...</p>
          ) : (
            <div className="items-grid">
              {items.length === 0 ? (
                <p>No items yet. Add your first item!</p>
              ) : (
                items.map(item => (
                  <div key={item._id} className="item-card">
                    <h3>{item.name}</h3>
                    <p className="category">{item.category}</p>
                    <p className="price">${item.price.toFixed(2)}</p>
                    {item.description && <p className="description">{item.description}</p>}
                    <div className="availability">
                      {item.availability ? '✓ Available' : '✗ Out of Stock'}
                    </div>
                    <div className="item-actions">
                      <button 
                        className="edit-btn"
                        onClick={() => handleEdit(item)}
                      >
                        Edit
                      </button>
                      <button 
                        className="delete-btn"
                        onClick={() => handleDelete(item._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="dashboard-section">
          <h2>Orders</h2>
          {orders.length === 0 ? (
            <p>No orders yet</p>
          ) : (
            <div className="orders-list">
              {orders.map(order => (
                <div key={order._id} className="order-card">
                  <div className="order-header">
                    <h3>Order #{order._id.slice(-8)}</h3>
                    <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
                  </div>
                  <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleDateString()}</p>
                  <p><strong>Total:</strong> ${order.total.toFixed(2)}</p>
                  <p><strong>Items:</strong> {order.items.length}</p>
                  
                  <div className="status-change">
                    <label>Change Status:</label>
                    <select 
                      value={order.status}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Preparing">Preparing</option>
                      <option value="Ready">Ready</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Dashboard;
