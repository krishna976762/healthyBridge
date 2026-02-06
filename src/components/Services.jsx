import React from 'react';
import "../styles/services.css"

const Services = () => {
  return (
    <section id="services" className="section">
      <div className="container">
        <h2>Services Offered</h2>
        <div className="services-grid">
          <div className="service-item">
            <i className="fas fa-utensils"></i>
            <h4>Nutrition Plans</h4>
            <p>Detailed plans with recipes and grocery lists.</p>
          </div>
          <div className="service-item">
            <i className="fas fa-weight"></i>
            <h4>Weight Management</h4>
            <p>Holistic approaches to weight control.</p>
          </div>
          <div className="service-item">
            <i className="fas fa-user-md"></i>
            <h4>Diet Consultation</h4>
            <p>In-depth sessions via video or in-person.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;