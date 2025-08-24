import React, { useState } from 'react';
import './experience.css';

export default function Experience() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="experience" id="experience">
      <h2>Professional Experience</h2>

      <div className="experience-card">
        <h3>Software Engineer – Attryb Tech Pvt. Ltd.</h3>
        <span className="duration">2024 – 2025 | Bangalore</span>

        <p className="summary">
          Developed full-stack personalization and analytics tools for D2C brands, 
          improving engagement, conversions, and campaign effectiveness through 
          scalable web solutions and AI-driven targeting.
        </p>

        <div className="tech-stack">
          <strong>Tech Stack:</strong> React.js, TypeScript, Redux, Node.js, Express.js, 
          MongoDB, REST APIs, SASS, Git, Postman
        </div>

        {showMore && (
          <ul className="achievements">
            <li>🚀 Boosted user engagement by <strong>18%</strong> with IP-based geolocation targeting.</li>
            <li>⚛️ Developed <strong>20+ reusable React components</strong> (TypeScript + Redux) improving code reusability and reducing development time by 25%.</li>
            <li>📲 Enhanced WhatsApp commerce UI (Figma → React) leading to <strong>8% faster load time</strong> and higher mobile conversions.</li>
            <li>📊 Optimized broadcast campaign system, achieving <strong>15% higher targeting accuracy</strong>.</li>
            <li>🛠 Collaborated across product and backend teams to integrate <strong>Node.js APIs with MongoDB</strong> for real-time insights.</li>
          </ul>
        )}

        <button className="toggle-btn" onClick={() => setShowMore(!showMore)}>
          {showMore ? 'Show Less ▲' : 'Show More ▼'}
        </button>
      </div>
    </section>
  );
}
