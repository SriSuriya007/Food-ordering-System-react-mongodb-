import { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'
import Menu from '../components/Menu'
import '../styles/Home.css'

function Home() {
  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const [menuItems, setMenuItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)

  useEffect(() => {
    fetchMenuItems()
  }, [])

  const fetchMenuItems = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/api/menu')
      setMenuItems(response.data)
      setError(null)
    } catch (err) {
      setError('Failed to load menu. Please try again.')
      console.error('Error fetching menu:', err)
    } finally {
      setLoading(false)
    }
  }

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem._id === item._id)
    
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem._id === item._id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ))
    } else {
      setCart([...cart, { ...item, quantity: 1 }])
    }
  }

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item._id !== itemId))
  }

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId)
    } else {
      setCart(cart.map(item =>
        item._id === itemId
          ? { ...item, quantity }
          : item
      ))
    }
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)
  }

  const submitOrder = async () => {
    if (cart.length === 0) {
      alert('Your cart is empty!')
      return
    }

    try {
      const orderItems = cart.map(item => ({
        foodItemId: item._id,
        quantity: item.quantity,
        price: item.price
      }))

      const response = await axios.post('/api/orders', {
        items: orderItems,
        total: parseFloat(getTotalPrice()),
        specialInstructions: ''
      })

      alert(`Order placed successfully! Order ID: ${response.data._id}`)
      setCart([])
      setShowCart(false)
    } catch (err) {
      alert('Failed to place order. Please try again.')
      console.error('Error placing order:', err)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="header-title">
            <h1>🍽️ College Canteen</h1>
            <p>Food Ordering System</p>
          </div>
          <div className="header-actions">
            {user && user.role === 'management' && (
              <button 
                className="dashboard-link"
                onClick={() => navigate('/dashboard')}
              >
                📊 Dashboard
              </button>
            )}
            <button 
              className="cart-btn"
              onClick={() => setShowCart(!showCart)}
            >
              🛒 Cart ({cart.length})
            </button>
            <div className="user-menu">
              <span className="user-name">{user?.name}</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {error && <div className="error-message">{error}</div>}

      <main className="main-content">
        {!showCart ? (
          <Menu
            items={menuItems}
            loading={loading}
            onAddToCart={addToCart}
            onRetry={fetchMenuItems}
          />
        ) : (
          <div className="cart-container">
            <h2>Shopping Cart</h2>
            {cart.length === 0 ? (
              <p className="empty-cart">Your cart is empty</p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item._id} className="cart-item">
                      <div className="item-info">
                        <h3>{item.name}</h3>
                        <p className="category">{item.category}</p>
                      </div>
                      <div className="item-quantity">
                        <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                      </div>
                      <div className="item-price">
                        <p>${(item.price * item.quantity).toFixed(2)}</p>
                        <button 
                          className="remove-btn"
                          onClick={() => removeFromCart(item._id)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <h3>Total: ${getTotalPrice()}</h3>
                  <button className="order-btn" onClick={submitOrder}>
                    Place Order
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default Home
