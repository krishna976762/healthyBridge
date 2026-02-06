import React from "react";
import "../styles/blog.css"

const blogs = [
  {
    title: "10 Superfoods That Boost Your Energy Naturally",
    desc:
      "Feeling tired all the time? Discover nutrient-rich superfoods that fuel your body, improve focus, and keep your energy levels stable throughout the day.",
    img: "/images/tired.png",
  },
  {
    title: "Simple Eating Habits for Sustainable Weight Loss",
    desc:
      "Weight loss doesn’t require extreme dieting. Learn practical eating habits that help you lose weight while enjoying your meals.",
    img: "/images/weightloss.png",
  },
  {
    title: "Nutrition Tips for Managing PCOS & Hormonal Health",
    desc:
      "Understand how balanced nutrition can support hormonal health and help manage PCOS symptoms effectively.",
    img: "/images/pcoc.png",
  },
];

const Blog = () => {
  return (
    <section id="blog" className="blog-section">
      <div className="blog-container">
        <span className="blog-tag">Blog & Resources</span>
        <h2>Nutrition Tips & Wellness Reads</h2>
        <p className="blog-subtitle">
          Practical nutrition advice, healthy habits, and science-backed tips
          to support your everyday well-being.
        </p>

        <div className="blog-grid">
          {blogs.map((blog, index) => (
            <article className="blog-card" key={index}>
              <div className="blog-image">
                <img src={blog.img} alt={blog.title} />
              </div>

              <div className="blog-content">
                <h4>{blog.title}</h4>
                <p>{blog.desc}</p>
                <a href="#" className="read-more">
                  Read More →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
