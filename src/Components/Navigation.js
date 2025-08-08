import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import './Navigation.css';

function Navigation() {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Searching for:', searchTerm);
  };

  return (
    <nav className='navbar'>
      <div className='logo'>
        <NavLink to="/">ShopEase</NavLink>
      </div>

      <form className='searchForm' onSubmit={handleSearch}>
        <input
          type='text'
          placeholder='Search for products...'
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className='searchInput'
        />
        <button type='submit' className='searchButton'>🔍</button>
      </form>

      <ul className='navLinks'>
        <li><NavLink to="/" className='navlink'>Home</NavLink></li>
        <li><NavLink to="/products" className='navlink'>Products</NavLink></li>
        <li><NavLink to="/aboutus" className='navlink'>About</NavLink></li>
        <li><NavLink to="/contactus" className='navlink'>Contact</NavLink></li>
        <li>
          <NavLink to="/cart" className='navlink cart-icon'>
            🛒
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
