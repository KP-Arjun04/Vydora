import config from '../config';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import React, { useState } from 'react';
import { useAuth } from '../contextapi/AuthContext';
import './Auth.css';

const SignUp = () => {
  const [username, setUsername] = useState('');
  const [emailId, setEmailId] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth(); // ✅ custom context to handle login state

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${config.url}/api/auth/signup`, {
        username,
        emailId,
        password
      });

      const { token, role } = response.data;

      if (!token) {
        alert("❌ No token received from server!");
        return;
      }

      // ✅ Store and trigger login context
      login(token, role); // This will set sessionStorage and update AuthContext

      alert('Signup successful 🎉');
      navigate('/dashboard'); // Redirect to dashboard or home
    } catch (err) {
      if (err.response && err.response.status === 409) {
        alert("User already exists ❗");
      } else {
        alert("Server error 💥");
      }
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Sign Up</h2>
        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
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
          <button type="submit">Register</button>
          <p style={{ marginTop: '1rem' }}>
            Already have an account? <Link to="/signin">Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
