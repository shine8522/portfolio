import React from 'react';
import './skills.css';

export default function Skills() {
  return (
    <section className="skills">
      <h2>Technical Skills</h2>
      
      <div className="skills-category">
        <h3>Frontend</h3>
        <ul>
          <li>React.js</li>
          <li>TypeScript</li>
          <li>JavaScript</li>
          <li>HTML</li>
          <li>CSS</li>
          <li>SASS</li>
        </ul>
      </div>

      <div className="skills-category">
        <h3>Backend</h3>
        <ul>
          <li>Node.js</li>
          <li>Express.js</li>
          <li>REST APIs</li>
          <li>MongoDB</li>
          <li>SQL</li>
        </ul>
      </div>

      <div className="skills-category">
        <h3>Programming & CS</h3>
        <ul>
          <li>C++</li>
          <li>OOPs</li>
          <li>Data Structures & Algorithms</li>
          <li>Database Design</li>
        </ul>
      </div>

      <div className="skills-category">
        <h3>Tools & Platforms</h3>
        <ul>
          <li>Git & GitHub</li>
          <li>Postman</li>
          <li>VS Code</li>
          <li>Figma</li>
         
        </ul>
      </div>
    </section>
  );
}
