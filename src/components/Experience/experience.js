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

        <p>
          Built full-stack personalization tools for D2C brands. Developed reusable React components,
          optimized broadcast campaigns, and improved frontend performance through geolocation-based targeting.
        </p>

        <div className="tech-stack">
          <strong>Technologies:</strong> React.js, TypeScript, Redux, Node.js, Express, MongoDB, SASS, Postman, Git
        </div>

        {showMore && (
          <ul>
            <li>📈 Boosted user engagement by 12–18% with IP-based targeting.</li>
            <li>⚛️ Created 20+ high-performance React components using TypeScript and Redux.</li>
            <li>📲 Enhanced WhatsApp UI from Figma, reducing load time by 8%.</li>
            <li>🚀 Increased targeting accuracy by 15% for broadcast campaigns.</li>
          </ul>
        )}

        <button className="toggle-btn" onClick={() => setShowMore(!showMore)}>
          {showMore ? 'Show Less ▲' : 'Show More ▼'}
        </button>
      </div>
    </section>
  );
}
