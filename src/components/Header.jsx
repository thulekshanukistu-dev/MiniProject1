import React from 'react';

const Header = () => {
  return (
    <header style={{ 
      backgroundColor: '#e07722ff', 
      color: 'white', 
      padding: '2rem',
      textAlign: 'center'
    }}>
      <h1 style={{ margin: '0 0 1rem 0' }}>🍽️ Restaurant Finder</h1>
      <p style={{ margin: '0', fontSize: '1.1rem' }}>
        Discover the best dining experiences around you
      </p>
    </header>
  );
};

export default Header;