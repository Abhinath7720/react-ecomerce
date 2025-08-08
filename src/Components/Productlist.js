import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Productlist.css';

function Productlist() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(error => console.error("Error fetching products:", error));
  }, []);

  const handleAddToCart = (product) => {

    localStorage.setItem('cartItem', JSON.stringify(product)); 
    navigate('/cart');
  };

  return (
    <div className="product-container">
      <h2 className="product-title"></h2>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.title} className="product-image" />
            <Link to={`/products/${product.id}`} className="product-link">
              {product.title.length > 50 ? product.title.slice(0, 50) + '...' : product.title}
            </Link>
            <p className="product-price">Price: ${product.price}</p>
            <button
              className="add-to-cart-btn"
              onClick={() => handleAddToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Productlist;
