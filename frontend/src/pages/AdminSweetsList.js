import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import apiClient from '../utils/apiClient';
import { AuthContext } from '../context/AuthContext';
import './AdminSweetsList.css';

const AdminSweetsList = () => {
  const [sweets, setSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
    } else {
      fetchSweets();
    }
  }, [user, navigate]);

  const fetchSweets = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get('/sweets');
      if (response.data.success) {
        setSweets(response.data.data);
      }
      setError('');
    } catch (err) {
      setError('Failed to load sweets');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this sweet?')) {
      try {
        const response = await apiClient.delete(`/sweets/${id}`);
        if (response.data.success) {
          setSweets(sweets.filter((sweet) => sweet._id !== id));
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete sweet');
      }
    }
  };

  return (
    <div className="admin-list-container">
      <div className="list-header">
        <h1>Manage Sweets</h1>
        <Link to="/admin/sweets/add" className="btn btn-primary">
          + Add New Sweet
        </Link>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading sweets...</div>
      ) : sweets.length === 0 ? (
        <div className="no-results">
          <p>No sweets found. Create one to get started!</p>
          <Link to="/admin/sweets/add" className="btn btn-primary">
            Add First Sweet
          </Link>
        </div>
      ) : (
        <div className="sweets-table-wrapper">
          <table className="sweets-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Rating</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sweets.map((sweet) => (
                <tr key={sweet._id}>
                  <td>
                    <div className="sweet-name-cell">
                      {sweet.image && (
                        <img
                          src={sweet.image.startsWith('http') ? sweet.image : `${process.env.PUBLIC_URL}/images/${sweet.image}`}
                          alt={sweet.name}
                          className="sweet-thumb"
                        />
                      )}
                      <span>{sweet.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className="category-badge">{sweet.category}</span>
                  </td>
                  <td className="price-cell">₹{sweet.price.toFixed(2)}</td>
                  <td>
                    <span className={`quantity-badge ${sweet.quantity > 0 ? 'in-stock' : 'out-of-stock'}`}>
                      {sweet.quantity}
                    </span>
                  </td>
                  <td>⭐ {sweet.rating.toFixed(1)}</td>
                  <td className="actions-cell">
                    <Link to={`/admin/sweets/${sweet._id}`} className="btn btn-small btn-edit">
                      Edit
                    </Link>
                    <button
                      className="btn btn-small btn-delete"
                      onClick={() => handleDelete(sweet._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminSweetsList;
