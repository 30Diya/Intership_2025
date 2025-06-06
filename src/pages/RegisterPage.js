import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthForm from '../components/AuthForm';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [error, setError] = useState('');
  const [passwordMatchError, setPasswordMatchError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedForm = { ...formData, [name]: value };
    setFormData(updatedForm);

    if (
      (name === 'password' || name === 'confirmPassword') &&
      updatedForm.password &&
      updatedForm.confirmPassword
    ) {
      if (updatedForm.password !== updatedForm.confirmPassword) {
        setPasswordMatchError("❌ Passwords aren't twins yet! Check them.");
      } else {
        setPasswordMatchError('');
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setError("❌ Passwords aren't twins yet! Check them.");
      return;
    }
    if (!acceptedTerms) {
      setError('You must accept the Terms and Conditions.');
      return;
    }

    setError('');
    setPasswordMatchError('');
    console.log('User registered:', formData);
    localStorage.setItem('fashionUserData', JSON.stringify(formData));

    navigate('/login');
  };

  const fields = [
    { label: 'Full Name', type: 'text', name: 'fullName' },
    { label: 'Email Address', type: 'email', name: 'email' },
    { label: 'Phone Number', type: 'tel', name: 'phone' },
    { label: 'Create Password', type: showPassword ? 'text' : 'password', name: 'password' },
    { label: 'Confirm Password', type: showPassword ? 'text' : 'password', name: 'confirmPassword' },
  ];

  return (
    <div>
      <AuthForm
        title={<h2 className="title-black">Join AI Fashion Style Advisor</h2>}
        fields={fields}
        formData={formData}
        onChange={handleChange}
        onSubmit={handleSubmit}
        error={error || passwordMatchError}
        showPasswordToggle={
          <div className="toggle-password">
            <input
              type="checkbox"
              id="showPasswordToggle"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
            />
            <label htmlFor="showPasswordToggle"> Show Password</label>
          </div>
        }
        extraContent={
          <div className="extra-options">
            <div className="terms">
              <input
                type="checkbox"
                id="termsCheckbox"
                checked={acceptedTerms}
                onChange={() => setAcceptedTerms(!acceptedTerms)}
              />
              <label htmlFor="termsCheckbox">
                I accept the <a href="/terms">Terms and Conditions</a>
              </label>
            </div>
            <div className="login-link" style={{ marginTop: '1rem' }}>
              Already have an account? <Link to="/login">Login here</Link>
            </div>
          </div>
        }
        submitButtonClass="join-button-small"
      />
    </div>
  );
}