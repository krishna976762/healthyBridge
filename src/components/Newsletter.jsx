import React, { useState } from 'react';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Subscribed with ${email}!`);
    setEmail('');
    // Integrate with backend here
  };

  return (
    <section className="newsletter">
      <div className="container">
        <h3>Subscribe for Tips</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="cta-button">Subscribe</button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
