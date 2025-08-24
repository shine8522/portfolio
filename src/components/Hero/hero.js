import React from 'react';
import './hero.css';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1 className="hero-title">Hi, I’m <span className="highlight">Shine Verma</span> 👋</h1>
        <h2 className="hero-subtitle">Software Engineer | Full-Stack Developer</h2>
        <p className="hero-description">
          I specialize in building scalable and user-focused web applications
          with <strong>React, TypeScript, and Node.js</strong>.
        </p>

        <div className="hero-buttons">
          <a href="/Shine_Software Engineer (Dev)_updated.pdf"
         className="btn-primary" target="_blank"
  rel="noopener noreferrer">📄 View Resume</a>

          <a href="mailto:shineinsa@gmail.com" className="btn-secondary">
            ✉️ Contact Me
          </a>
          <a href="https://linkedin.com/in/shine-verma-79bb97202" target="_blank" rel="noreferrer" className="btn-secondary">
            🔗 LinkedIn
          </a>
          <a href="https://github.com/shine8522" target="_blank" rel="noreferrer" className="btn-secondary">
            💻 GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

