import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Header.css';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          🍬 Sweet Shop
        </Link>

        <nav className="nav-menu">
          <Link to="/" className="nav-link">
            Shop
          </Link>

          {user?.role === 'admin' && (
            <Link to="/admin/sweets" className="nav-link admin-link">
              Admin Panel
            </Link>
          )}
        </nav>

        <div className="nav-auth">
          {user ? (
            <>
              <span className="user-info">
                👤 {user.username}
                {user.role === 'admin' && <span className="admin-badge">Admin</span>}
              </span>
              <button className="btn btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-login">
                Login
              </Link>
              <Link to="/register" className="btn btn-register">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
