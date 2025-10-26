import React from 'react';

function Footer() {
  return (
    <footer style={{ backgroundColor: 'green', color: 'white', padding: '30px 15px', marginTop: '20px' }}>
      <div
        style={{
          maxWidth: '1200px',
          margin: 'auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '40px', // Increased gap for better space
          flexWrap: 'wrap', // In case screen is small, items will wrap
        }}
      >
        {/* Frequently Asked Questions */}
        <div style={{ flex: '1 1 300px', fontSize: '14px' }}>
          <h4 style={{ fontSize: '24px', marginBottom: '12px' }}>Frequently Asked Questions</h4>
          <ul style={{ paddingLeft: '20px', marginBottom: '10px' , }}>
            <li style={{ fontSize: '19px' }}>How long does delivery take?</li>
            <li style={{ fontSize: '19px' }}>What payment methods are accepted?</li>
            <li style={{ fontSize: '19px' }}>How do I return a product?</li>
          </ul>
          <p style={{ fontSize: '19px' }}>Delivery typically takes 3-5 business days.</p>
          <p style={{ fontSize: '19px' }}>We accept payments via credit card, debit card, UPI, and net banking.</p>
          <p style={{ fontSize: '19px' }}>You can return a product within 7 days of delivery through our easy return process.</p>
        </div>

        {/* About Us */}
        <div style={{ flex: '1 1 300px', fontSize: '14px' }}>
          <h4 style={{ fontSize: '24px', marginBottom: '12px' }}>About Us</h4>
          <p style={{ fontSize: '19px' }}>
            We provide fresh, affordable groceries delivered right to your doorstep. Our goal is to make shopping easy, convenient, and stress-free for everyone. With a wide selection of quality products and a user-friendly service, we ensure that your daily needs are met with care and efficiency.
          </p>
        </div>

        {/* Privacy Policy */}
        <div style={{ flex: '1 1 300px', fontSize: '14px' }}>
          <h4 style={{ fontSize: '24px', marginBottom: '12px' }}>Privacy Policy</h4>
          <p style={{ fontSize: '19px' }}>
            Your personal data is secure and never shared without your consent. We use advanced encryption technologies to protect your information at every step. Safeguarding your privacy is our top priority, and we are committed to maintaining the highest standards of data security.
          </p>
        </div>
      </div>

      {/* Copyright */}
      <p style={{ marginTop: '30px', textAlign: 'center', fontSize: '19px' }}>
        © 2025 GroceryMart. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
