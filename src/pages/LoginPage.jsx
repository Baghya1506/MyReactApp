import React, { useState, useEffect } from 'react';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Retrieve email and password from localStorage when component mounts
  useEffect(() => {
    const storedEmail = localStorage.getItem('email');
    const storedPassword = localStorage.getItem('password');
    if (storedEmail) {
      setEmail(storedEmail);
    }
    if (storedPassword) {
      setPassword(storedPassword);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password');
    } else {
      setError('');
      // Save email and password to localStorage
      localStorage.setItem('email', email);
      localStorage.setItem('password', password);

      alert('Logged in Successfully');
      window.location.reload(); // 🔁 Refresh the page after alert
    }
  };

  const pageStyle = {
    backgroundImage:
      "url('https://hips.hearstapps.com/hmg-prod/images/shopping-or-delivery-of-fresh-and-healthy-royalty-free-image-1736780436.pjpeg?crop=1.00xw:0.814xh;0,0&resize=2048:*')",
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: 0,
    padding: 0,
  };

  const containerStyle = {
    width: '100%',
    maxWidth: '400px',
    padding: '30px',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '12px',
    boxShadow: '0 0 15px rgba(0,0,0,0.2)',
    textAlign: 'center',
  };

  const inputStyle = {
    width: '90%',
    padding: '12px',
    margin: '10px 0',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
  };

  const buttonStyle = {
    ...inputStyle,
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: '0.3s',
  };

  const errorStyle = {
    color: 'red',
    fontSize: '14px',
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        <h2 style={{ color: '#333' }}>Login</h2>
        <form onSubmit={handleSubmit}>
          {error && <p style={errorStyle}>{error}</p>}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={inputStyle}
          />
          <button type="submit" style={buttonStyle}>
            Login
          </button>
          <p>
            <a href="/forgot-password">Forgot Password?</a>
          </p>
          <p>
            Don't have an account? <a href="/signup">Sign up</a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
