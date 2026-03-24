import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <div>
            <strong>{user.group?.groupName || 'Group Manager'}</strong>
            <div className="group-code">{user.group?.teamId} | {user.group?.groupCode}</div>
          </div>
          <span className="welcome-chip">{user.email}</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>IDLE (HOME)</Link>
          <Link to="/members" className={location.pathname === '/members' ? 'active' : ''}>Members</Link>
          <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link>
          <button onClick={handleLogout} className="nav-signout">
            Sign Out
          </button>
        </div>

        <button
          className="nav-mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          Menu
        </button>
      </div>

      {mobileOpen && (
        <div className="nav-mobile">
          <Link to="/" onClick={() => setMobileOpen(false)}>IDLE (HOME)</Link>
          <Link to="/members" onClick={() => setMobileOpen(false)}>Members</Link>
          <Link to="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
          <button onClick={handleLogout} className="mobile-signout">Sign Out</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
