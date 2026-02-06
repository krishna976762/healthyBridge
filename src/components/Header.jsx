import React, { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleNav = () => setIsOpen(!isOpen);

  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false); // Close mobile nav
  };

  return (
    <header className="navbar">
      <div className="container">
        <h1 className="logo" onClick={toggleNav}>HealthyBridge</h1>
        <nav>
          <ul className={isOpen ? 'show' : ''}>
            <li><a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>Home</a></li>
            <li><a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>About</a></li>
            <li><a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Services</a></li>
            {/* <li><a href="#testimonials" onClick={(e) => { e.preventDefault(); scrollToSection('testimonials'); }}>Testimonials</a></li> */}
            <li><a href="#blog" onClick={(e) => { e.preventDefault(); scrollToSection('blog'); }}>Blog/Tips</a></li>
            {/* <li><a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact</a></li> */}
            <li><a href="#booking" onClick={(e) => { e.preventDefault(); scrollToSection('booking'); }}>Book Now</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;