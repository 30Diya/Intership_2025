import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AuthForm from '../components/AuthForm';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const fields = [
    { label: 'Username', type: 'text', name: 'username' },
    { label: 'Password', type: showPassword ? 'text' : 'password', name: 'password' },
  ];

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Styles Login:', formData);
    navigate('/Dashboard');
    // TODO: Add real login logic
  };

  return (
    <div className="screen-container">
      <div className="image-side"></div>
      <div className="form-side">
        <div className="form-container">
          <AuthForm
            title={<h1 style={{ fontSize: '2rem', marginBottom: '1.25rem' }}>Login</h1>}
            fields={fields}
            formData={formData}
            onChange={handleChange}
            onSubmit={handleSubmit}
            showPasswordToggle={
              <div className="toggle-password">
                <input
                  type="checkbox"
                  id="show-password"
                  onChange={() => setShowPassword(!showPassword)}
                  style={{ marginRight: '0.5rem' }}
                />
                <label htmlFor="show-password">Show Password</label>
              </div>
            }
          />
          <div className="login-link">
            Don't have an account? <Link to="/register">Register here</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
