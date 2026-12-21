import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Header.css';

const Header = () => {
  return (
    <header>
      <div className="container header-content">
        <Link to="/" className="logo">AcademiaVerify</Link>
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/verify">Verify</Link>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
