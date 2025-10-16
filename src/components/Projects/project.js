import React, { useState } from 'react';
import './project.css';

export default function Projects() {
  const [showBuyC, setShowBuyC] = useState(false);
  const [showSmartTasker, setShowSmartTasker] = useState(false);
  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>
       {/* --- SmartTasker Project Card --- */}
  <div className="project-card">
    <h3>SmartTasker – Task Management Web App</h3>
    <p className="project-summary">
      SmartTasker is a lightweight task management tool that helps users organize and edit their daily tasks with a clean interface and simple text editor.
    </p>

    <div className="tech-stack">
      <strong>Technologies:</strong> React.js, JavaScript, HTML, CSS
    </div>

    {showSmartTasker && (
      <ul className="project-details">
        <li>🗂️ Implemented task categorization: To-Do, In-Progress, and Done.</li>
        <li>✏️ Added inline editing with a simple integrated text editor for task descriptions.</li>
        <li>🎨 Built responsive UI with light and dark theme support.</li>
        <li>📋 Enabled priority-based task display for better organization.</li>
      </ul>
    )}

    <div className="project-links">
      <button className="toggle-btn" onClick={() => setShowSmartTasker(!showSmartTasker)}>
        {showSmartTasker ? 'Show Less ▲' : 'Show More ▼'}
      </button>
      {/* You can add your GitHub link below if available */}
      <a href="https://github.com/shine8522/issue-tracker-app" target="_blank" rel="noopener noreferrer">
        GitHub ↗
      </a>
    </div>
    </div>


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
