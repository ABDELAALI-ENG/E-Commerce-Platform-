import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import useCartStore from '../store/cartStore';
import { useEffect } from 'react';

const Navbar = () => {
  const { user, isAuthenticated, logout, loadUser } = useAuthStore();
  const { getCartCount } = useCartStore();
  const navigate = useNavigate();
  const cartCount = getCartCount();

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{
      backgroundColor: '#1a1a1a',
      color: 'white',
      padding: '1rem 0',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div className="container">
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <Link to="/" style={{
            fontSize: '1.5rem',
            fontWeight: 'bold',
            color: 'white'
          }}>
            ShopHub
          </Link>

          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <Link to="/" style={navLinkStyle}>Home</Link>
            
            {isAuthenticated ? (
              <>
                {user?.role === 'admin' && (
                  <Link to="/admin" style={navLinkStyle}>Admin</Link>
                )}
                {user?.role !== 'admin' && (
                  <>
                    <Link to="/my-orders" style={navLinkStyle}>Orders</Link>
                    <Link to="/profile" style={navLinkStyle}>Profile</Link>
                  </>
                )}
                <button onClick={handleLogout} style={navLinkStyle}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" style={navLinkStyle}>Login</Link>
                <Link to="/register" style={navLinkStyle}>Register</Link>
              </>
            )}

            {user?.role !== 'admin' && (
              <Link to="/cart" style={{
                ...navLinkStyle,
                position: 'relative',
                display: 'flex',
                alignItems: 'center'
              }}>
                Cart
                {cartCount > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '-8px',
                    right: '-12px',
                    backgroundColor: '#ff4757',
                    color: 'white',
                    borderRadius: '50%',
                    width: '20px',
                    height: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 'bold'
                  }}>
                    {cartCount}
                  </span>
                )}
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

const navLinkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontSize: '1rem',
  transition: 'color 0.3s',
  background: 'none',
  border: 'none',
  cursor: 'pointer'
};

export default Navbar;
