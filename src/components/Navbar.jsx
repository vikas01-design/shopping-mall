import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, User, LogOut, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const { cartCount, setIsCartOpen } = useCart();
  const { user, openSignIn, signOut } = useAuth();

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Shop', to: '/shop' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <div style={{ position: 'fixed', top: '20px', left: 0, right: 0, zIndex: 100, display: 'flex', justifyContent: 'center', padding: '0 20px' }}>
        <nav
          style={{
            background: '#ffffff',
            borderRadius: '50px',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 20px',
            width: '100%',
            maxWidth: '1200px',
            transition: 'all 0.3s ease'
          }}
        >
          {/* Mobile Menu Toggle */}
          <button
            className="mobile-nav-toggle"
            style={{ fontSize: '1.2rem', display: 'none', color: 'var(--text-main)', padding: '10px' }}
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <i className="fa-solid fa-bars"></i>
          </button>

          {/* Left: Logo & Tagline */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: 1 }}>
            <Link to="/" style={{
              fontFamily: '"Playfair Display", serif',
              fontSize: '1.8rem',
              color: '#1a1a1a',
              fontStyle: 'italic',
              fontWeight: 600,
              lineHeight: 1,
              textDecoration: 'none'
            }}>
              Sai Deepthi
            </Link>

            <div className="desktop-nav" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#666', fontWeight: 500, marginBottom: '2px' }}>
                Soft Tailoring &bull; Quiet Grace
              </span>
              <span style={{ fontSize: '0.65rem', color: '#999' }}>
                Boutique womenswear &bull; Premium Collection
              </span>
            </div>
          </div>

          {/* Center: Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className="desktop-nav">
            {navLinks.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                style={{
                  color: isActive(to) ? '#d63384' : '#4a4a4a',
                  backgroundColor: isActive(to) ? '#fef0f5' : 'transparent',
                  padding: '8px 24px',
                  borderRadius: '30px',
                  fontSize: '0.9rem',
                  fontWeight: isActive(to) ? 500 : 400,
                  transition: 'background-color 0.2s',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => { if (!isActive(to)) e.currentTarget.style.backgroundColor = '#f8f9fa'; }}
                onMouseLeave={(e) => { if (!isActive(to)) e.currentTarget.style.backgroundColor = 'transparent'; }}
              >
                {label}
              </Link>
            ))}
            {['About', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                style={{
                  color: '#4a4a4a',
                  fontSize: '0.9rem',
                  padding: '8px 16px',
                  borderRadius: '30px',
                  transition: 'background-color 0.2s',
                  textDecoration: 'none'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                {item}
              </a>
            ))}
          </div>

          {/* Right: Actions */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '10px', flex: 1 }}>

            {/* User / Sign In */}
            {user ? (
              <div className="desktop-nav" style={{ position: 'relative' }}>
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    border: '1px solid #e0e0e0',
                    padding: '8px 16px',
                    borderRadius: '30px',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    color: '#1a1a1a',
                    cursor: 'pointer',
                    background: 'white'
                  }}
                >
                  <User size={16} />
                  <span>{user.name}</span>
                  <ChevronDown size={14} />
                </button>
                {isUserMenuOpen && (
                  <div style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    right: 0,
                    background: 'white',
                    borderRadius: '16px',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                    padding: '8px',
                    minWidth: '180px',
                    zIndex: 200
                  }}>
                    <Link
                      to="/cart"
                      onClick={() => setIsUserMenuOpen(false)}
                      style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', borderRadius: '10px', fontSize: '0.85rem', color: '#333', textDecoration: 'none' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#f8f9fa'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <ShoppingBag size={15} /> My Orders
                    </Link>
                    <button
                      onClick={() => { signOut(); setIsUserMenuOpen(false); }}
                      style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px', borderRadius: '10px', fontSize: '0.85rem', color: '#d63384', width: '100%', background: 'none', cursor: 'pointer', border: 'none' }}
                      onMouseEnter={e => e.currentTarget.style.background = '#fef0f5'}
                      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                    >
                      <LogOut size={15} /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                className="desktop-nav"
                onClick={openSignIn}
                style={{
                  border: '1px solid #e0e0e0',
                  padding: '10px 24px',
                  borderRadius: '30px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#1a1a1a',
                  cursor: 'pointer',
                  background: 'white'
                }}
              >
                Sign In
              </button>
            )}

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              style={{
                border: '1px solid #e0e0e0',
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                color: '#1a1a1a',
                cursor: 'pointer',
                background: 'white'
              }}
              aria-label="Open cart"
            >
              <i className="fa-solid fa-cart-shopping" style={{ fontSize: '1rem' }}></i>
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  background: '#d63384',
                  color: '#fff',
                  fontSize: '0.65rem',
                  fontWeight: 600,
                  height: '16px',
                  minWidth: '16px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 4px'
                }}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          background: '#fff',
          zIndex: 200,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '30px'
        }}>
          <button
            style={{ position: 'absolute', top: '30px', right: '30px', fontSize: '1.5rem', color: '#1a1a1a', background: 'none', border: 'none', cursor: 'pointer' }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <i className="fa-solid fa-times"></i>
          </button>

          {navLinks.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              style={{ fontFamily: '"Playfair Display", serif', fontSize: '2rem', color: isActive(to) ? '#d63384' : '#1a1a1a', textDecoration: 'none' }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {label}
            </Link>
          ))}

          <Link
            to="/cart"
            style={{ fontFamily: '"Playfair Display", serif', fontSize: '2rem', color: '#1a1a1a', textDecoration: 'none' }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Cart {cartCount > 0 && `(${cartCount})`}
          </Link>

          {user ? (
            <button
              onClick={() => { signOut(); setIsMobileMenuOpen(false); }}
              style={{ fontFamily: '"Playfair Display", serif', fontSize: '2rem', color: '#d63384', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              Sign Out
            </button>
          ) : (
            <button
              onClick={() => { openSignIn(); setIsMobileMenuOpen(false); }}
              style={{ fontFamily: '"Playfair Display", serif', fontSize: '2rem', color: '#1a1a1a', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              Sign In
            </button>
          )}
        </div>
      )}
    </>
  );
};

export default Navbar;
