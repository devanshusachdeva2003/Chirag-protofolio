import React from 'react';

const Experience = () => {
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="section-title fade-in">
          <h2>Experience</h2>
          <div className="underline"></div>
        </div>

        <div className="fade-in">
          {/* Professional Experience */}
          <div className="experience-card">
            <div className="experience-header">
              <h3>Student Research Associate</h3>
              <span className="duration">Jan 2026 – Jun 2026</span>
            </div>
            <h4>Virtual Reality Lab Phase III — Project No. MHRD/MET/2018064</h4>
            <p>
              Dean of R&D Office, IIT Kanpur | Principal Investigator: Prof. Kantesh Balani
            </p>
          </div>

          {/* Teaching Experience */}
          <div className="experience-card">
            <div className="experience-header">
              <h3>Teaching Intern — Extended Practicum (16 Weeks)</h3>
              <span className="duration">2023</span>
            </div>
            <h4>Govt. Senior Secondary School 65 GB, Anupgarh, Ganganagar</h4>
            <ul>
              <li>
                Planned and delivered Physics lessons to Classes 9–12; developed lesson plans and
                assessments aligned with BSER curriculum.
              </li>
            </ul>
          </div>

          <div className="experience-card">
            <div className="experience-header">
              <h3>Teaching Intern — Observation Practicum (4 Weeks)</h3>
              <span className="duration">2022</span>
            </div>
            <h4>Govt. Senior Secondary School 65 GB, Anupgarh, Ganganagar</h4>
            <ul>
              <li>
                Assisted in classroom teaching and laboratory demonstrations; gained foundational
                pedagogy experience.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

