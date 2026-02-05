import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import config from '../config';
import { useAuth } from '../contextapi/AuthContext';
import './Auth.css';

const SignIn = () => {
  const [emailId, setEmailId] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(`${config.url}/api/auth/login`, {
        emailId,
        password,
      });

      const { token, role, userId } = response.data;

      sessionStorage.setItem('token', token);
      sessionStorage.setItem('role', role);
      sessionStorage.setItem('userId', userId);
      sessionStorage.setItem('isLoggedIn', true);
      login(token, role);

      // For non-admin users, fetch associated channelId if available
      if (role !== 'ADMIN') {
        try {
          const channelRes = await axios.get(`${config.url}/api/channel/user/channel`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });

          const channelId = channelRes.data?.channelId || channelRes.data?.id;
          if (channelId) {
            sessionStorage.setItem('channelId', channelId);
          }
        } catch (channelErr) {
          console.warn("⚠️ Channel fetch failed:", channelErr.message);
        }
      }

      alert('✅ Login successful!');
      navigate(role === 'ADMIN' ? '/admin' : '/dashboard');
    } catch (err) {
      console.error("❌ Login error:", err);
      if (err.response?.status === 401) {
        alert('❌ Invalid credentials');
      } else {
        alert('💥 Server error during login');
      }
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Sign In</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={emailId}
            onChange={(e) => setEmailId(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>
          <p style={{ marginTop: '1rem' }}>
            Don&apos;t have an account? <Link to="/signup">Sign Up</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignIn;
