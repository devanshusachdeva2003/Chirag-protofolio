import React from 'react';

const skillsData = [
  {
    category: 'Materials Processing',
    icon: '⚙️',
    skills: [
      'Atmospheric Plasma Spraying (APS)',
      'Thermal Spray Coating Deposition',
      'Surface Preparation',
      'Metallographic Polishing',
    ],
  },
  {
    category: 'Characterization & Analysis',
    icon: '🔬',
    skills: [
      'XRD Data Analysis',
      'SEM/EDS Data Interpretation',
      'Raman Spectral Analysis',
      'Optical Microscopy',
      'Optical Profilometry',
    ],
  },
  {
    category: 'Mechanical Testing',
    icon: '🔧',
    skills: ['Vickers Microhardness'],
  },
  {
    category: 'Data Analysis & Software',
    icon: '💻',
    skills: ['OriginPro', 'ImageJ', 'Expert Score', 'Basic Python (NPTEL Certified)'],
  },
  {
    category: 'Laboratory Skills',
    icon: '🧪',
    skills: ['Hot Corrosion Testing', 'Isothermal Oxidation Testing', 'Ultrasonic Cleaning'],
  },
  {
    category: 'Office & General',
    icon: '📋',
    skills: ['MS Word', 'MS Excel', 'MS PowerPoint'],
  },
];

const Skills = () => {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="section-title fade-in">
          <h2>Skills</h2>
          <div className="underline"></div>
        </div>
        <div className="skills-grid fade-in">
          {skillsData.map((cat, index) => (
            <div className="skill-category" key={index}>
              <div className="skill-category-header">
                <span className="icon">{cat.icon}</span>
                <h3>{cat.category}</h3>
              </div>
              <div className="skill-tags">
                {cat.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

