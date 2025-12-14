import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../utils/apiClient';
import { AuthContext } from '../context/AuthContext';
import './SweetCard.css';

const SweetCard = ({ sweet, onUpdate }) => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const { user } = useContext(AuthContext);

  const handlePurchase = async () => {
    if (!user) {
      setMessage('Please login to purchase');
      return;
    }

    if (sweet.quantity < quantity) {
      setMessage(`Only ${sweet.quantity} items available`);
      return;
    }

    try {
      setLoading(true);
      const response = await apiClient.post(`/inventory/${sweet._id}/purchase`, {
        quantity: parseInt(quantity),
      });

      if (response.data.success) {
        setMessage('Purchase successful!');
        onUpdate();
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage(response.data.message || 'Purchase failed');
      }
    } catch (err) {
      setMessage(err.response?.data?.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const imageUrl = sweet.image
    ? sweet.image.startsWith('http')
      ? sweet.image
      : `${process.env.PUBLIC_URL}/images/${sweet.image}`
    : `${process.env.PUBLIC_URL}/images/default-sweet.jpg`;

  return (
    <div className="sweet-card">
      <div className="sweet-image-container">
        <img
          src={imageUrl}
          alt={sweet.name}
          className="sweet-image"
          onError={(e) => {
            e.target.src = `${process.env.PUBLIC_URL}/images/default-sweet.jpg`;
          }}
        />
        {sweet.quantity === 0 && <div className="out-of-stock">Out of Stock</div>}
        <div className="category-badge">{sweet.category}</div>
      </div>

      <div className="sweet-content">
        <h3 className="sweet-name">{sweet.name}</h3>

        {sweet.description && (
          <p className="sweet-description">{sweet.description.substring(0, 80)}...</p>
        )}

        <div className="sweet-meta">
          <div className="price">₹{sweet.price.toFixed(2)}</div>
          <div className="rating">⭐ {sweet.rating.toFixed(1)}</div>
        </div>

        <div className="stock-info">
          <span className={sweet.quantity > 0 ? 'in-stock' : 'out-of-stock'}>
            {sweet.quantity > 0 ? `${sweet.quantity} in stock` : 'Out of stock'}
          </span>
        </div>

        {sweet.quantity > 0 && (
          <div className="purchase-section">
            <div className="quantity-selector">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                −
              </button>
              <input
                type="number"
                min="1"
                max={sweet.quantity}
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.min(sweet.quantity, Math.max(1, parseInt(e.target.value) || 1)))
                }
              />
              <button
                onClick={() => setQuantity(Math.min(sweet.quantity, quantity + 1))}
                disabled={quantity >= sweet.quantity}
              >
                +
              </button>
            </div>
            <button
              className="btn btn-purchase"
              onClick={handlePurchase}
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Buy Now'}
            </button>
          </div>
        )}

        {user?.role === 'admin' && (
          <Link to={`/admin/sweets/${sweet._id}`} className="btn btn-edit">
            Edit
          </Link>
        )}

        {message && <div className="purchase-message">{message}</div>}
      </div>
    </div>
  );
};

export default SweetCard;
