import React from 'react';
import './contact.css';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Get in Touch</h2>
      <p className="contact-message">
        I’m always open to discussing new projects, collaborations, or opportunities.  
        Let’s connect!
      </p>

      <div className="contact-grid">
        <a href="mailto:shineinsa@gmail.com" className="contact-card">
          📧 <span>Email</span>
          <p>shineinsa@gmail.com</p>
        </a>

        <a 
          href="https://linkedin.com/in/shine-verma-79bb97202" 
          target="_blank" 
          rel="noreferrer" 
          className="contact-card"
        >
          💼 <span>LinkedIn</span>
          <p>/shine-verma-79bb97202</p>
        </a>

        <a 
          href="https://github.com/shine8522" 
          target="_blank" 
          rel="noreferrer" 
          className="contact-card"
        >
          🖥️ <span>GitHub</span>
          <p>@shine8522</p>
        </a>
      </div>
    </section>
  );
}
