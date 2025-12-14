import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../utils/apiClient';
import { AuthContext } from '../context/AuthContext';
import SweetCard from '../components/SweetCard';
import './Home.css';

const Home = () => {
  const [sweets, setSweets] = useState([]);
  const [filteredSweets, setFilteredSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const { user } = useContext(AuthContext);

  const categories = ['Chocolate', 'Candy', 'Cake', 'Cookies', 'Toffee', 'Jelly', 'Lollipop'];

  useEffect(() => {
    fetchSweets();
  }, []);

  useEffect(() => {
    filterSweets();
  }, [searchTerm, categoryFilter, priceRange, sweets]);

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

  const filterSweets = () => {
    let filtered = sweets;

    // Search by name
    if (searchTerm) {
      filtered = filtered.filter((sweet) =>
        sweet.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (categoryFilter) {
      filtered = filtered.filter((sweet) => sweet.category === categoryFilter);
    }

    // Filter by price range
    filtered = filtered.filter(
      (sweet) => sweet.price >= priceRange.min && sweet.price <= priceRange.max
    );

    setFilteredSweets(filtered);
  };

  return (
    <div className="home-container">
      <div className="hero-banner">
        <div className="hero-content">
          <h1>🍬 Sweet Shop</h1>
          <p>Discover the finest sweets and confections in town</p>
        </div>
      </div>

      <div className="home-content">
        <div className="sidebar">
          <div className="filter-section">
            <h3>Search</h3>
            <input
              type="text"
              placeholder="Search sweets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-section">
            <h3>Category</h3>
            <div className="category-list">
              <button
                className={`category-btn ${categoryFilter === '' ? 'active' : ''}`}
                onClick={() => setCategoryFilter('')}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`category-btn ${categoryFilter === cat ? 'active' : ''}`}
                  onClick={() => setCategoryFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-section">
            <h3>Price Range</h3>
            <div className="price-range">
              <div className="price-input">
                <label>Min: ₹{priceRange.min}</label>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange.min}
                  onChange={(e) =>
                    setPriceRange({ ...priceRange, min: parseInt(e.target.value) })
                  }
                />
              </div>
              <div className="price-input">
                <label>Max: ₹{priceRange.max}</label>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange.max}
                  onChange={(e) =>
                    setPriceRange({ ...priceRange, max: parseInt(e.target.value) })
                  }
                />
              </div>
            </div>
          </div>

          {user?.role === 'admin' && (
            <Link to="/admin/sweets" className="btn btn-primary btn-block">
              + Add Sweet
            </Link>
          )}
        </div>

        <div className="main-content">
          {error && <div className="error-message">{error}</div>}

          {loading ? (
            <div className="loading">Loading sweets...</div>
          ) : filteredSweets.length === 0 ? (
            <div className="no-results">
              <p>No sweets found. Try adjusting your filters.</p>
            </div>
          ) : (
            <>
              <div className="results-header">
                <h2>Available Sweets ({filteredSweets.length})</h2>
              </div>
              <div className="sweets-grid">
                {filteredSweets.map((sweet) => (
                  <SweetCard
                    key={sweet._id}
                    sweet={sweet}
                    onUpdate={fetchSweets}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
