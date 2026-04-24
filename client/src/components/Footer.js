import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-section footer-links">
          <h3>Navigate</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section footer-address">
          <h3>Our Store</h3>
          <p>123 Fashion Street,</p>
          <p>Style City, TX 75001</p>
          <p>India</p>
          <p className="footer-phone">Phone: +91 79043 08850</p>
        </div>

        <div className="footer-section footer-social">
          <h3>Connect</h3>
          <p>
            Email: <a href="mailto:sheza@example.com">Shajahanj999@gmail.com</a>
          </p>
          <p>
            Instagram:{' '}
            <a
              href="https://www.instagram.com/haseenashaju?igsh=OHJlZDUydjA4dXB2"
              target="_blank"
              rel="noreferrer"
            >
              @shezas_clothing
            </a>
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Sheza's Clothing. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
