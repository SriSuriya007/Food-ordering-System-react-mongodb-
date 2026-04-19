import { useState } from 'react'
import '../styles/Menu.css'

function Menu({ items, loading, onAddToCart, onRetry }) {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Breakfast', 'Lunch', 'Snacks', 'Beverages', 'Desserts']
  
  const filteredItems = selectedCategory === 'All'
    ? items
    : items.filter(item => item.category === selectedCategory)

  return (
    <div className="menu-container">
      <div className="filters">
        <h2>Filter by Category</h2>
        <div className="category-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading">
          <p>Loading menu items...</p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="no-items">
          <p>No items available in this category</p>
          <button onClick={onRetry}>Retry</button>
        </div>
      ) : (
        <div className="menu-items">
          {filteredItems.map(item => (
            <div
              key={item._id}
              className={`menu-item ${!item.availability ? 'unavailable' : ''}`}
            >
              {item.image && (
                <img src={item.image} alt={item.name} className="item-image" />
              )}
              <div className="item-content">
                <h3>{item.name}</h3>
                {item.description && <p className="description">{item.description}</p>}
                <div className="item-footer">
                  <span className="price">${item.price.toFixed(2)}</span>
                  <button
                    className={`add-btn ${!item.availability ? 'disabled' : ''}`}
                    onClick={() => onAddToCart(item)}
                    disabled={!item.availability}
                  >
                    {item.availability ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Menu
