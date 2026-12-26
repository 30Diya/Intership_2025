import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <main className="home-container">
      <header className="home-header">
        <h1 className="home-logo">AI fashion style Advisor</h1>
        <nav className="home-nav">
          <a href="/" className="nav-link">Home</a>
          <a href="/about" className="nav-link">About</a>
          <a href="/services" className="nav-link">Services</a>
          <a href="/contact" className="nav-link">Contact</a>
        </nav>
      </header>

      <section className="home-hero">
        <div className="hero-content">
          <h2>Welcome to Our Website</h2>
          <p>Your success is our priority. Discover solutions tailored for you.</p>
          <a href="/register" className="cta-button">Get Started</a>
        </div>
      </section>

      <section className="home-features">
        <div className="feature">
          <h3>Innovative Solutions</h3>
          <p>Cutting-edge technology to boost your business.</p>
        </div>
        <div className="feature">
          <h3>Expert Support</h3>
          <p>Our team is here to help you 24/7.</p>
        </div>
        <div className="feature">
          <h3>Trusted by Clients</h3>
          <p>Join hundreds of satisfied customers worldwide.</p>
        </div>
      </section>

      <footer className="home-footer">
        <p>&copy; 2025 My Brand. All rights reserved.</p>
      </footer>
    </main>
  );
};

export default Home;
