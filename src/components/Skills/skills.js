import React from "react";
import "./skills.css";
import { FaReact, FaNodeJs, FaDatabase, FaGitAlt, FaFigma } from "react-icons/fa";
import { SiTypescript, SiJavascript, SiHtml5, SiCss3, SiSass, SiRedux, SiMongodb, SiPostman, SiWebpack, SiCplusplus } from "react-icons/si";

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="skills-title">Technical Skills</h2>

      <div className="skills-grid">
        {/* Frontend */}
        <div className="skills-category">
          <h3>Frontend</h3>
          <ul>
            <li><FaReact /> React.js</li>
            <li><SiTypescript /> TypeScript</li>
            <li><SiJavascript /> JavaScript (ES6+)</li>
            <li><SiHtml5 /> HTML5</li>
            <li><SiCss3 /> CSS3</li>
            <li><SiSass /> SASS</li>
            <li>Responsive Design</li>
            <li><FaFigma /> Figma to Code</li>
            <li><SiRedux /> Redux / State Management</li>
          </ul>
        </div>

        {/* Backend */}
        <div className="skills-category">
          <h3>Backend</h3>
          <ul>
            <li><FaNodeJs /> Node.js</li>
            <li>Express.js</li>
            <li>REST APIs</li>
            <li>Microservices</li>
            <li><FaDatabase /> SQL</li>
            <li><SiMongodb /> MongoDB</li>
            <li>Database Design & Optimization</li>
          </ul>
        </div>

        {/* Programming & CS */}
        <div className="skills-category">
          <h3>Programming & CS</h3>
          <ul>
            <li><SiCplusplus /> C++</li>
            <li>Object-Oriented Programming (OOPs)</li>
            <li>Data Structures & Algorithms</li>
            <li>Design Patterns</li>
          </ul>
        </div>

        {/* DevOps & Tools */}
        <div className="skills-category">
          <h3>DevOps & Tools</h3>
          <ul>
            <li><FaGitAlt /> Git & GitHub</li>
            <li><SiPostman /> Postman</li>
            <li><SiWebpack /> Build Automation (Webpack)</li>
            <li>Production Deployment</li>
          </ul>
        </div>

        {/* Other Technical Skills */}
        <div className="skills-category">
          <h3>Other Technical Skills</h3>
          <ul>
            <li>Debugging Tools</li>
            <li>Code Quality Practices</li>
            <li>Unit Testing</li>
            <li>Agile / Scrum</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
