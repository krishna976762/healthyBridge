import React from 'react';
import styles from '../styles/Hero.module.css';

const Hero = () => {
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.heroContent}>
          <h1>Transform Your Health with Personalized Nutrition</h1>
          <p>
            Expert dietetic advice tailored to your lifestyle.  
            Achieve sustainable wellness with science-backed guidance.
          </p>

          <button
            className={styles.cta}
            onClick={() => scrollToSection('booking')}
          >
            Book a Consultation
          </button>
        </div>

        <div className={styles.heroImage}>
          <img
            src="/images/one.png"
            alt="Healthy meal illustration"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
