import React from 'react';
import './contact.css';

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Get in Touch</h2>
      <p className="contact-message">
        Feel free to reach out for collaborations, opportunities, or just a quick chat.
      </p>

      <div className="contact-links">
        <a href="mailto:shineinsa@gmail.com">shineinsa@gmail.com</a>
        <a href="https://linkedin.com/in/shine-verma-79bb97202" target="_blank" rel="noreferrer">
          LinkedIn Profile
        </a>
        <a href="https://github.com/yourusername" target="_blank" rel="noreferrer">
          GitHub Profile
        </a>
      </div>
    </section>
  );
}
