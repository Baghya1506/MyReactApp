import React, { useState, useEffect } from 'react'; 
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Navbar from './pages/Navbar';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPassword from './pages/ForgotPassword';
import Footer from './pages/Footer';

function App() {
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCartModal, setShowCartModal] = useState(false);

  // Load cart from localStorage when the app starts
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart'));
    if (savedCart) {
      setCart(savedCart);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const handleAddToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const toggleCartModal = () => {
    setShowCartModal(!showCartModal);
  };

  const handleRemoveItem = (indexToRemove) => {
    setCart((prevCart) => prevCart.filter((_, index) => index !== indexToRemove));
  };

  return (
    <Router>
      <Navbar
        cart={cart}
        setSearchQuery={setSearchQuery}
        toggleCartModal={toggleCartModal}
      />
      <Routes>
        <Route
          path="/"
          element={<HomePage searchQuery={searchQuery} handleAddToCart={handleAddToCart} cart={cart} />}
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
      <Footer />

      {/* Cart Modal */}
      {showCartModal && (
        <div className="cart-modal">
          <div className="modal-content">
            <button className="close-modal" onClick={toggleCartModal}>Close</button>
            <h2>Shopping Cart</h2>
            {cart.length > 0 ? (
              <ul>
                {cart.map((item, index) => (
                  <li key={index} className="product-item">
                    <img src={item.image} alt={item.name} />
                    <div>
                      <span>{item.name}</span> - <span>{item.price}</span>
                    </div>
                    <button
                      className="remove-button"
                      onClick={() => handleRemoveItem(index)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Your cart is empty.</p>
            )}
          </div>
        </div>
      )}
    </Router>
  );
}

export default App;
