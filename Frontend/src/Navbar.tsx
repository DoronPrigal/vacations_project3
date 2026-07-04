import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">VacationApp</Link>

      <div className="navbar-links">
        <Link to="/about">About</Link>

        {!user && (
          <>
            <Link to="/register">Register</Link>
            <Link to="/login">Login</Link>
          </>
        )}

        {user && (
          <>
            <Link to="/vacations">Vacations</Link>
            <Link to="/mcp">Ask the DB</Link>
            <Link to="/ai">AI Recommendation</Link>
            {user.role === 'admin' && (
              <Link to="/reports">Reports</Link>
            )}
            <span className="navbar-user">{user.firstName} {user.lastName}</span>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}
