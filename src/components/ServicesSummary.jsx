import React from 'react';

const ServicesSummary = () => {
  return (
    <section className="services-summary">
      <div className="container">
        <h3>Our Services</h3>
        <div className="services-grid">
          <div className="service-item">
            <i className="fas fa-utensils"></i>
            <h4>Nutrition Plans</h4>
            <p>Custom meal plans for balanced diets.</p>
          </div>
          <div className="service-item">
            <i className="fas fa-weight"></i>
            <h4>Weight Management</h4>
            <p>Sustainable weight loss or gain strategies.</p>
          </div>
          <div className="service-item">
            <i className="fas fa-user-md"></i>
            <h4>Diet Consultation</h4>
            <p>One-on-one sessions for personalized advice.</p>
          </div>
        </div>
        <a href="#services" className="cta-button secondary" onClick={(e) => { e.preventDefault(); document.getElementById('services').scrollIntoView({ behavior: 'smooth' }); }}>View All Services</a>
      </div>
    </section>
  );
};

export default ServicesSummary;