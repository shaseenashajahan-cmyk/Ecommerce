import React, { useState } from 'react';
import './pages.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // TODO: Send form data to backend
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="page-container">
      <h1>Contact Us</h1>
      
      <div className="contact-content">
        <section className="contact-info">
          <h2>Get In Touch</h2>
          <p>Business information will be added here...</p>
          
          <div className="social-links">
            <a href="mailto:your-email@gmail.com" target="_blank" rel="noopener noreferrer">
              📧 Email
            </a>
            <a href="https://instagram.com/your-account" target="_blank" rel="noopener noreferrer">
              📸 Instagram
            </a>
          </div>
        </section>

        <section className="contact-form">
          <h2>Send us a Message</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </section>
      </div>
    </div>
  );
}

export default Contact;
