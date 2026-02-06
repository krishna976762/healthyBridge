import React, { useState, useEffect } from 'react';

const TestimonialsSummary = () => {
  const testimonials = [
    { text: "Amazing results! I lost 10kg in 3 months.", author: "- Jane Doe" },
    { text: "Personalized plans that fit my busy life.", author: "- John Smith" },
    { text: "Highly recommend for anyone seeking health.", author: "- Emily Johnson" }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="testimonials-summary">
      <div className="container">
        <h3>What Our Clients Say</h3>
        <div className="carousel">
          {testimonials.map((t, index) => (
            <div key={index} className={`testimonial ${index === current ? 'active' : ''}`}>
              <p>{t.text}</p>
              <cite>{t.author}</cite>
            </div>
          ))}
        </div>
        <a href="#testimonials" className="cta-button secondary" onClick={(e) => { e.preventDefault(); document.getElementById('testimonials').scrollIntoView({ behavior: 'smooth' }); }}>Read More Reviews</a>
      </div>
    </section>
  );
};

export default TestimonialsSummary;