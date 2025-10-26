import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ cart, setSearchQuery, toggleCartModal }) {
  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  return (
    <nav style={{
      backgroundColor: 'green',
      padding: '15px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      color: 'white'
    }}>
      {/* Logo or Site Name */}
      <div style={{ fontSize: '40px', fontWeight: 'bold' }}>
        GroceryMart
      </div>

      {/* Navigation Links */}
      <div style={{ display: 'flex', gap: '50px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '20px' }}>Home</Link>
        <Link to="/login" style={{ color: 'white', textDecoration: 'none', fontSize: '20px' }}>Login</Link>
        <Link to="/signup" style={{ color: 'white', textDecoration: 'none', fontSize: '20px' }}>SignUp</Link>
      </div>

      {/* Search and Cart Icon */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div style={{ position: 'relative' }}>
          <input
            type="text"
            placeholder="Search product"
            onChange={handleSearchChange}
            style={{
              padding: '10px 10px',
              borderRadius: '20px',
              border: 'none',
              outline: 'none',
              paddingLeft: '80px'
            }}
          />
          <img
            src="https://png.pngtree.com/thumb_back/fh260/background/20220510/pngtree-search-icon-green-button-internet-surf-view-photo-image_8207182.jpg"
            alt="Search"
            style={{
              position: 'absolute',
              left: '9px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '30px',
              height: '30px'
            }}
          />
        </div>

        {/* Cart Icon with Item Count */}
        <div style={{ position: 'relative', cursor: 'pointer' }} onClick={toggleCartModal}>
          <img
            src="https://www.freeiconspng.com/uploads/grocery-cart-icon-24.jpg"
            alt="Cart"
            style={{ width: '40px', height: '40px' }}
          />
          <div
            style={{
              position: 'absolute',
              top: '-5px',
              right: '-5px',
              backgroundColor: 'red',
              color: 'white',
              borderRadius: '50%',
              width: '20px',
              height: '20px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: '12px'
            }}
          >
            {cart.length}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
