import React from 'react';
import './education.css';

export default function Education() {
  return (
    <section className="education" id="education">
      <h2 className="education-title">Education</h2>

      <div className="education-timeline">
        {/* Thapar University */}
        <div className="edu-card">
          <div className="edu-header">
            <h3>Thapar Institute of Engineering and Technology</h3>
            <span className="edu-duration">2020 – 2024</span>
          </div>
          <p className="edu-details">
            B.Tech – Electronics and Communication Engineering <br />
            <strong>GPA: 8.7</strong>
          </p>
        </div>

        {/* High School */}
        <div className="edu-card">
          <div className="edu-header">
            <h3>S.B.P.D.A.V. Centenary Public School</h3>
            <span className="edu-duration">2017 – 2020</span>
          </div>
          <p className="edu-details">Class XII – CBSE | <strong>94.6%</strong> (2019 – 2020)</p>
          <p className="edu-details">Class X – CBSE | <strong>86.6%</strong> (2017 – 2018)</p>
        </div>
      </div>
    </section>
  );
}
