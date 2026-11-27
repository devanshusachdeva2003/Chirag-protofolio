import React from 'react';

const educationData = [
  {
    degree: 'M.Sc. Physics (Materials Science)',
    institution: 'JECRC University, Jaipur, Rajasthan',
    year: '2024 – Oct 2026',
    grade: 'CGPA: 8.78 / 10.0 — University Topper (Rank 1)',
  },
  {
    degree: 'B.Sc. B.Ed. (Physics, Chemistry, Mathematics)',
    institution: 'Patel Co-Edu T.T. College, Gharsana, Shri Ganganagar, Rajasthan',
    year: '2020 – Oct 2023',
    grade: 'CGPA: 9.01 / 10.0',
  },
  {
    degree: 'Senior Secondary Education (Science) — BSER',
    institution: 'Rajasthan Board of Secondary Education',
    year: '2019',
    grade: 'CGPA: 8.7 / 10.0',
  },
];

const Education = () => {
  return (
    <section className="section" id="education" style={{ background: 'var(--bg-darker)' }}>
      <div className="container">
        <div className="section-title fade-in">
          <h2>Education</h2>
          <div className="underline"></div>
        </div>
        <div className="timeline fade-in">
          {educationData.map((edu, index) => (
            <div className="timeline-item" key={index}>
              <span className="date">{edu.year}</span>
              <h3>{edu.degree}</h3>
              <h4>{edu.institution}</h4>
              <p className="grade">📊 {edu.grade}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

