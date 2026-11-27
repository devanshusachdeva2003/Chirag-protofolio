import React from 'react';

const publications = [
  {
    type: 'poster',
    title:
      'Hot Corrosion Behaviour of Bare Inconel-718 and APS-Deposited A8YCe/A3Y Bi-Layer Thermal Barrier Coating in Na₂SO₄ + V₂O₅ Environment',
    venue:
      'Research Conclave on Advanced Materials and Emerging Technologies (ANRF PAIR Project), SMVDU, Katra, Jammu — Nov 2026',
  },
  {
    type: 'poster',
    title:
      'Hot corrosion behaviour of A8YCe/A3Y bi-layer thermal barrier coatings deposited by APS and SPS',
    venue:
      '13th IAPT NSSP-2026, Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore — Oct 2026',
  },
  {
    type: 'conference',
    title:
      'E-International Conference on Recent Trends in Nanomaterials and Its Applications (RTNA-2026)',
    venue: 'Dr. Ganpatrao Deshmukh Mahavidyalaya, Sangola — Feb 2026',
  },
  {
    type: 'conference',
    title: 'National Conference on Functional Materials (NCFM-2026)',
    venue:
      'Punyashlok Ahilyadevi Holkar Solapur University, Solapur — Jan 2026',
  },
  {
    type: 'conference',
    title:
      'International Conference on Innovations and Advances in Material Science for Sustainable Goals (IAMSSG-2025)',
    venue: 'JECRC University, Jaipur — Oct 2025',
  },
  {
    type: 'symposium',
    title: '12th IAPT National Student Symposium on Physics (NSSP-2025)',
    venue: 'Panjab University, Chandigarh — Oct 2025',
  },
  {
    type: 'symposium',
    title: '11th IAPT National Student Symposium on Physics (NSSP-2024)',
    venue: 'USTM, Meghalaya — Nov 2024',
  },
  {
    type: 'seminar',
    title: 'Discovery and Detection of Gravitational Waves & the LIGO Mission',
    venue: 'Jawaharlal Nehru University (JNU), New Delhi — Sep 2024',
  },
];

const iconMap = {
  poster: '📄',
  conference: '🎤',
  symposium: '🏛️',
  seminar: '📡',
};

const Publications = () => {
  return (
    <section className="section" id="publications">
      <div className="container">
        <div className="section-title fade-in">
          <h2>Conferences & Publications</h2>
          <div className="underline"></div>
        </div>
        <div className="fade-in">
          <div
            className="research-card"
            style={{ marginBottom: '30px', borderColor: 'rgba(255, 165, 0, 0.2)' }}
          >
            <span
              className="research-type"
              style={{ background: 'rgba(255, 165, 0, 0.15)', color: '#ffa500' }}
            >
              Journal Publications
            </span>
            <p style={{ marginTop: '10px', fontStyle: 'italic' }}>
              Manuscripts under preparation (M.Sc. thesis work). Will be updated upon submission.
            </p>
          </div>

          {publications.map((pub, index) => (
            <div className="publication-item" key={index}>
              <span className="pub-icon">{iconMap[pub.type]}</span>
              <div className="pub-content">
                <h4>{pub.title}</h4>
                <p>{pub.venue}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Publications;

