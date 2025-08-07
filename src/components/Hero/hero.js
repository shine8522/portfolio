import React from 'react';
import './hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Shine Verma</h1>
        <h2>Software Engineer | Full-Stack Developer</h2>
        <p>Building scalable and user-focused web applications with React, TypeScript, and Node.js.</p>
        <div className="hero-links">
          <a href="mailto:shineinsa@gmail.com" target="_blank" rel="noreferrer">Email</a>
          <a href="https://linkedin.com/in/shine-verma-79bb97202" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://github.com/shine8522" target="_blank" rel="noreferrer">GitHub</a>
          <a href="/downloads/Shine_Resume_updated" download>Resume</a>
        </div>
      </div>
    </section>
  );
}
