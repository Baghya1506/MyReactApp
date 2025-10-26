import React, { useState, useEffect } from 'react';

function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  // Load stored user details from localStorage when the component is mounted
  useEffect(() => {
    const storedName = localStorage.getItem('name');
    const storedEmail = localStorage.getItem('email');
    const storedPassword = localStorage.getItem('password');
    
    if (storedName) {
      setForm((prevForm) => ({ ...prevForm, name: storedName }));
    }
    if (storedEmail) {
      setForm((prevForm) => ({ ...prevForm, email: storedEmail }));
    }
    if (storedPassword) {
      setForm((prevForm) => ({ ...prevForm, password: storedPassword }));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save form data to localStorage
    localStorage.setItem('name', form.name);
    localStorage.setItem('email', form.email);
    localStorage.setItem('password', form.password);

    alert('Account created successfully!');
    window.location.reload(); // Refresh the page after alert
  };

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundImage: "url('https://png.pngtree.com/thumb_back/fh260/back_our/20190620/ourmid/pngtree-summer-fruits-and-vegetables-hand-painted-geometric-small-fresh-green-background-image_157292.jpg')", 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div
        style={{
          backgroundColor: 'rgba(255, 255, 255, 0.9)', // slightly transparent white for better visibility
          padding: '30px',
          borderRadius: '8px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          width: '100%',
          maxWidth: '400px',
          textAlign: 'center'
        }}
      >
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
          <input
            type="text"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            style={{ margin: '10px 0', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={{ margin: '10px 0', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            style={{ margin: '10px 0', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
            required
          />
          <button
            type="submit"
            style={{
              padding: '10px 20px',
              backgroundColor: '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              marginTop: '10px',
              alignSelf: 'center'
            }}
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignupPage;
