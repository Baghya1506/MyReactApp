import React, { useState, useEffect } from 'react';

function ForgotPassword() {
  const [email, setEmail] = useState('');

  // Retrieve email from localStorage when component mounts
  useEffect(() => {
    const storedEmail = localStorage.getItem('email');
    if (storedEmail) {
      setEmail(storedEmail); // Set the email if available in localStorage
    }
  }, []);

  const handleReset = (e) => {
    e.preventDefault();
    alert(`Password reset link sent to ${email}`);
    
    // Save the email to localStorage
    localStorage.setItem('email', email);
    
    window.location.reload();
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundImage: "url('https://t3.ftcdn.net/jpg/07/03/83/64/360_F_703836460_tak2M7hAWtkwsF5BtMqbb7qqFnRofZ46.jpg')", 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          padding: '30px',
          borderRadius: '8px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          width: '100%',
          maxWidth: '400px',
          textAlign: 'center',
        }}
      >
        <h2>Forgot Password</h2>
        <form
          onSubmit={handleReset}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '10px',
              margin: '10px 0',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          />
          <button
            type="submit"
            style={{
              padding: '10px 20px',
              marginTop: '10px',
              backgroundColor: 'green',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
}

export default ForgotPassword;
