import React, { useState } from 'react';
import './HomePage.css';

function HomePage({ searchQuery, handleAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [message, setMessage] = useState(''); 


  const categories = [
    { name: 'Fruits', image: 'https://media.istockphoto.com/id/995518546/photo/assortment-of-colorful-ripe-tropical-fruits-top-view.jpg?s=612x612&w=0&k=20&c=bz2zksjSPikOYm9I-mG-f8SAQWVpFsR4M_u4K9soLQ0=' },
    { name: 'Vegetables', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhdtynuHQPDozlCqwPndBGjP7XKrIC7XCxgg&s' },
    { name: 'Dairy', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL8qMinj8-mAJaAX5LRgUdXA21y3CXULrdLw&s' },
    { name: 'Snacks', image: 'https://packagingsouthasia.com/wp-content/uploads/2020/08/image1-e1648622170681.jpg' },
    { name: 'Beverages', image: 'https://www.shutterstock.com/image-photo/poznan-poland-oct-28-2021-260nw-2071581119.jpg' },
  ];

  const products = [
    { name: 'Apples', price: '₹120/kg', category: 'Fruits', image: 'https://img.freepik.com/free-psd/close-up-delicious-apple_23-2151868338.jpg?semt=ais_hybrid&w=740' },
    { name: 'Bananas', price: '₹60/kg', category: 'Fruits', image: 'https://www.freeiconspng.com/thumbs/banana-png/banana-png-32.png' },  
    { name: 'Pineapple', price: '₹100/kg', category: 'Fruits', image: 'https://img.freepik.com/free-photo/pineapple-fruit_1203-7746.jpg?semt=ais_hybrid&w=740&q=80' },
    { name: 'Mango', price: '₹150/kg', category: 'Fruits', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfMK5CJdjUHut_ScJJosE_HtJCjnO3WlQKyA&s'},
    { name: 'Strawberry', price: '₹200/kg', category: 'Fruits', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0VlMUxbsc3TeLacOKL60mMRE-mL6L6MmMCw&s'},
    { name: 'Grapes', price: '₹100/kg', category: 'Fruits', image: 'https://png.pngtree.com/png-vector/20240703/ourmid/pngtree-dark-red-grapes-agricultural-products-fruit-grape-png-image_12977818.png'},
    
    { name: 'Tomatoes', price: '₹40/kg', category: 'Vegetables', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWZctt5zuXzw7Oil9ILCZTDnyWrrlyTEGVcw&s' },
    { name: 'Cucumber', price: '₹40/kg', category: 'Vegetables', image: 'https://png.pngtree.com/png-vector/20250329/ourmid/pngtree-realistic-cucumbers-whole-and-sliced-png-image_15899821.png'},
    { name: 'Onion', price: '₹30/kg', category: 'Vegetables', image: 'https://www.freeiconspng.com/thumbs/onion-png/onion-png-11.png'},
    { name: 'Potatoes', price: '₹20/kg', category: 'Vegetables', image: 'https://www.freeiconspng.com/thumbs/potato-png/potato-png-32.png'},
    { name: 'Carrot', price: '₹40/kg', category: 'Vegetables', image: 'https://www.nicepng.com/png/detail/14-143608_carrot-png-download-image-food-we-get-from.png'},
    
    { name: 'Milk Pack', price: '₹50/litre', category: 'Dairy', image: 'https://4.imimg.com/data4/KU/UM/MY-31180228/tetra-packed-milk-500x500.jpg' },
    { name: 'Cheese', price: '₹150/pack', category: 'Dairy', image: 'https://pngimg.com/d/cheese_PNG25307.png' },
    { name: 'Yogurt', price: '₹60/pack', category: 'Dairy', image: 'https://png.pngtree.com/element_our/png/20181022/large-and-small-plastic-cup-for-yogurt-png_165459.jpg' },
    { name: 'Butter', price: '₹100/pack', category: 'Dairy', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrUfWpDAn652oBGBNB2_ThdLHmjkJXiDkx7w&s' },
    { name: 'Ghee', price: '₹250/litre', category: 'Dairy', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWfSA4bFQ6VTc-NukoQNqYGAw8QwKCbtHvig&s' },
    { name: 'Ice Cream', price: '₹150/pack', category: 'Dairy', image: 'https://images.fineartamerica.com/images-medium-large-5/chocolate-covered-ice-cream-geoff-kiddscience-photo-library.jpg' },
    
    { name: 'Biscuits', price: '₹30/pack', category: 'Snacks', image: 'https://haribansha.com/wp-content/uploads/2024/05/Britannia-Marie-Gold-Biscuits-300gm-Packet.webp' },
    { name: 'Chips', price: '₹25/pack', category: 'Snacks', image: 'https://m.media-amazon.com/images/I/71DXpTcC1vL._AC_UF350,350_QL80_.jpg'},
    { name: 'Lays', price: '₹40/pack', category: 'Snacks', image: 'https://www.allrecipes.com/thmb/LAfNFUjS5nZBIjOB53D1gS_GB3k=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ar-lays-taste-test-group-4x3-67f87a8f3c4c4710b50ab762b7f90257.jpg' },
    { name: 'Kurkure', price: '₹35/pack', category: 'Snacks', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtwP4PGGLAdtEXTFamix0P3TQ1UCZg1Q8DovCMfVy0aaQBbL1YHjeaInVw2Z2RY88fznQ&usqp=CAU' },
    { name: 'Aloo Bhujia', price: '₹50/pack', category: 'Snacks', image: 'https://www.haldirams.com/media/catalog/product/cache/71134970afb779eb7860339989626b7e/a/l/aloo_bhujia12344.jpg' },
    
    { name: 'Orange Juice', price: '₹80/litre', category: 'Beverages', image: 'https://t3.ftcdn.net/jpg/06/77/60/72/360_F_677607216_RPYBRdSTkS4ZaZCy6H1udta6puB1zLAT.jpg' },
    { name: 'Tata Gluco', price: '₹60/pack', category: 'Beverages', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFBm9HdMQXGYpXJdn9UWa2x-5EhZAGd8dt2m8vfOOeNERMc89PMSKKSplPRZiRqL8IkrQ&usqp=CAU' },
    { name: 'Milkshakes', price: '₹90/litre', category: 'Beverages', image: 'https://cavinkart.com/cdn/shop/files/Milkshake__1_-removebg-preview.png?v=1740639622' },
    { name: 'Cocoa Cola', price: '₹40/bottle', category: 'Beverages', image: 'https://static.vecteezy.com/system/resources/previews/054/314/809/non_2x/coca-cola-new-can-free-png.png' },
    { name: 'Bovonto', price: '₹35/bottle', category: 'Beverages', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz_Omw1O6VA3udzBqR5NH2lVxIj80VU2OPoA&s' },
    { name: 'Mirinda', price: '₹40/bottle', category: 'Beverages', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWOlLyLsAFaO1Zw5dr5KY1ObdD94IZ5FNFNw&shttps://www.freeiconspng.com/uploads/mirinda-png-7.png' }
];


  // Filter products based on search query and selected category
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? product.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container">
      <section className="welcome-section" style={{ position: 'relative', textAlign: 'center' }}>
  <img
    src="https://ecocart.io/wp-content/uploads/resized/2023/01/iStock-1371318211-1120x455-c-default.jpg"
    alt="Welcome Background"
    style={{ width: '100%', height: '400px', objectFit: 'cover' }}
  />
  <div 
    className="welcome-content"
    style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      color: 'black',
      padding: '20px',
      borderRadius: '10px'
    }}
  >
    <h1>Welcome to GroceryMart</h1>
    <p style={{ fontSize: '25px' }}>Shop fresh groceries delivered straight to your door</p>
  </div>
</section>


      <section className="shop-category">
        <h2>Shop by Category</h2>
        <div className="category-container">
          {categories.map((cat, index) => (
            <div
              key={index}
              className={`category-item ${selectedCategory === cat.name ? 'active-category' : ''}`}
              onClick={() => setSelectedCategory(cat.name)}
            >
              <img src={cat.image} alt={cat.name} />
              <h4>{cat.name}</h4>
            </div>
          ))}
        </div>
        {selectedCategory && (
          <button className="clear-category" onClick={() => setSelectedCategory('')}>
            Clear Category
          </button>
        )}
      </section>

{message && (
  <div
    style={{
      backgroundColor: '#4CAF50',
      color: 'white',
      padding: '10px',
      textAlign: 'center',
      borderRadius: '5px',
      margin: '15px 0',
      fontWeight: 'bold'
    }}
  >
    {message}
  </div>
)}

      <section className="products">
        <h2>Products</h2>
        <div className="product-container">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product, index) => (
              <div key={index} className="product-item">
                <img src={product.image} alt={product.name} />
                <h4>{product.name}</h4>
                <p>{product.price}</p>
                <button
  className="add-to-cart-button"
  onClick={() => {
    handleAddToCart(product);
    setMessage(`${product.name} added to cart!`); 
    setTimeout(() => setMessage(''), 2000); 
  }}
>
  Add to Cart
</button>

              </div>
            ))
          ) : (
            <p>No products found!</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
