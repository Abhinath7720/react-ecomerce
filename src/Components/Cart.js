

import React from 'react';
import { FaShoppingCart } from 'react-icons/fa'; // FontAwesome cart icon

function Cart() {
  const cartItem = JSON.parse(localStorage.getItem('cartItem'));

  return (
    <div> 
      <h1>
        <FaShoppingCart style={{ marginRight: '8px' }} />
        Cart
      </h1>
      {cartItem ? (
        <div style={{ padding: '1rem', border: '1px solid #ccc' }}>
          <img src={cartItem.image} alt={cartItem.title} style={{ height: '100px' }} />
          <h3>{cartItem.title}</h3>
          <p>Price: ${cartItem.price}</p>
        </div>
      ) : (
        <p>No items in cart.</p>
      )}
    </div>
  );
}

export default Cart;
