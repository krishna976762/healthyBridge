import React from "react";
import "../styles/about.css"

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-wrapper">
        {/* Image */}
        <div className="about-image">
          <img
            src="/images/doctor.png"
            alt="Dietician Sakshi Baheti"
          />
        </div>

        {/* Content */}
        <div className="about-content">
          <span className="about-tag">About HealthyBridge</span>

          <h2>
            Hi, I’m <span>Sakshi Baheti</span> 👋
          </h2>

          <p className="about-intro">
            I’m a <strong>Clinical Dietician</strong> on a mission to make
            <strong> healthy living simple, practical, and sustainable</strong>.
            Nutrition should support your life — not control it.
          </p>

          <p>
            Welcome to <strong>HealthyBridge</strong> — a platform designed to
            bridge the gap between medical nutrition and everyday living. Whether
            your goal is <strong>weight loss</strong>, managing a
            <strong> health condition</strong>, or building healthier habits,
            you’ll never walk this journey alone.
          </p>

          <ul className="about-points">
            <li>🥗 Personalized diet plans</li>
            <li>🩺 Condition-based nutrition guidance</li>
            <li>🌱 Sustainable lifestyle changes</li>
            <li>🤝 Continuous support & accountability</li>
          </ul>

          <blockquote>
            “Healthy living doesn’t have to be hard — let’s make it easy as pie.”
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default About;
