import React from 'react';
import './education.css';

export default function Education() {
  return (
    <section className="education" id="education">
      <h2>Education</h2>

      <div className="edu-card">
        <h3>Thapar Institute of Engineering and Technology</h3>
        <p className="edu-details">
          B.Tech – Electronics and Communication Engineering  
          <br />
          GPA: 8.7 | 2020 – 2024
        </p>
      </div>

      <div className="edu-card">
        <h3>S.B.P.D.A.V. Centenary Public School</h3>
        <p className="edu-details">
          Class XII – CBSE | GPA: 94.6% | 2019 – 2020
        </p>
        <p className="edu-details">
          Class X – CBSE | GPA: 86.6% | 2017 – 2018
        </p>
      </div>
    </section>
  );
}
