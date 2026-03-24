import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GROUP_AUTH, GROUP_DATA } from '../data/groupData';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    groupCode: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login, isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, isLoading, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const normalizedEmail = formData.email.trim().toLowerCase();
    const normalizedCode = formData.groupCode.trim().toUpperCase();

    const isAuthorized =
      GROUP_AUTH.allowedEmails.includes(normalizedEmail) &&
      normalizedCode === GROUP_AUTH.groupCode &&
      formData.password === GROUP_AUTH.password;

    if (!isAuthorized) {
      setError('Invalid email, group code, or password');
      setLoading(false);
      return;
    }

    login({
      email: normalizedEmail,
      group: GROUP_DATA
    });
    setLoading(false);
    navigate('/');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="eyebrow">Secure team workspace</div>
        <h1>Group Manager</h1>
        <p>Use your approved email, shared group code, and shared password to enter the dashboard.</p>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="member1@example.com"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Group Code</label>
            <input
              type="text"
              name="groupCode"
              value={formData.groupCode}
              onChange={handleChange}
              placeholder="GM001"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="grouppass123"
              required
              disabled={loading}
            />
          </div>

          {error && <div className="error">{error}</div>}

          <button type="submit" disabled={loading} className="login-btn">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="login-hint">
          Login is now fully local. Use <strong>GM001</strong> / <strong>grouppass123</strong> with any approved member email from <strong>member1@example.com</strong> to <strong>member5@example.com</strong>.
        </div>
      </div>
    </div>
  );
};

export default Login;
