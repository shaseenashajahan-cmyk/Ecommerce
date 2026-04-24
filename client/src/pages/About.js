import React from 'react';
import './pages.css';

function About() {
  return (
    <div className="page-container">
      <h1>About Us</h1>
      <div className="about-content">
        {/* Add your business information here */}
        <p>Business information will be added here...</p>
        
        <section className="social-links">
          <h2>Connect With Us</h2>
          <a href="mailto:your-email@gmail.com" target="_blank" rel="noopener noreferrer">
            📧 Gmail
          </a>
          <a href="https://instagram.com/your-account" target="_blank" rel="noopener noreferrer">
            📸 Instagram
          </a>
        </section>
      </div>
    </div>
  );
}

export default About;
