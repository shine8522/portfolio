import React, { useState } from 'react';
import './project.css';

export default function Projects() {
  const [showBuyC, setShowBuyC] = useState(false);

  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>

      {/* --- BuyC Project Card --- */}
      <div className="project-card">
        <h3>BuyC – Second-Hand Car Marketplace</h3>
        <p className="project-summary">
          A responsive web platform that allows car dealers to list, filter, and manage second-hand vehicles. 
          Built to optimize car search experience with attribute-based filters like mileage, brand, and color.
        </p>

        <div className="tech-stack">
          <strong>Technologies:</strong> React.js, JavaScript, HTML, CSS, Git
        </div>

        {showBuyC && (
          <ul className="project-details">
            <li>🔍 Designed interactive car listing UI with dynamic filters.</li>
            <li>⚙️ Built responsive layout for mobile and desktop views.</li>
            <li>📦 Enabled real-time search experience with fast load times.</li>
            {/* <li>⚠️ <em>Note: Project source code was lost due to local system crash.</em></li> */}
          </ul>
        )}

        <div className="project-links">
          <button className="toggle-btn" onClick={() => setShowBuyC(!showBuyC)}>
            {showBuyC ? 'Show Less ▲' : 'Show More ▼'}
          </button>
          {/* <span className="unavailable-link">[GitHub Unavailable]</span> */}
        </div>
      </div>
    </section>
  );
}
