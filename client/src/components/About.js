import React from 'react';

const About = () => {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-title fade-in">
          <h2>About Me</h2>
          <div className="underline"></div>
        </div>
        <div className="about-grid fade-in">
          <div className="about-image-wrapper">
            <div className="image-frame">
              <div className="placeholder-avatar">👨‍🔬</div>
            </div>
          </div>
          <div className="about-info">
            <h3>Chirag Gupta</h3>
            <p>
              Highly motivated M.Sc. Physics graduate with Materials Science specialization and
              a keen interest in high-temperature ceramics and thermal barrier coatings. Passionate
              about learning new characterization techniques and eager to build a strong research
              foundation through hands-on lab experience and continuous exploration in the field.
            </p>
            <p>
              Currently serving as a Student Research Associate at IIT Kanpur under the Virtual
              Reality Lab Phase III project, bringing hands-on experience with advanced materials
              processing, characterization, and analysis techniques.
            </p>
            <div className="about-details">
              <div className="about-detail-item">
                <span className="icon">📍</span>
                <div>
                  <span className="label">Location</span>
                  <div className="value">Rajasthan, India</div>
                </div>
              </div>
              <div className="about-detail-item">
                <span className="icon">🎓</span>
                <div>
                  <span className="label">Degree</span>
                  <div className="value">M.Sc. Physics</div>
                </div>
              </div>
              <div className="about-detail-item">
                <span className="icon">📧</span>
                <div>
                  <span className="label">Email</span>
                  <div className="value">chiraggupta3263@gmail.com</div>
                </div>
              </div>
              <div className="about-detail-item">
                <span className="icon">🏫</span>
                <div>
                  <span className="label">Research At</span>
                  <div className="value">IIT Kanpur</div>
                </div>
              </div>
            </div>
            <h4 style={{ marginBottom: '10px', fontSize: '1rem', color: '#b4b4cc' }}>
              Areas of Interest
            </h4>
            <div className="about-interests">
              {[
                'Materials Science',
                'High-Temperature Ceramics',
                'Thermal Barrier Coatings',
                'Materials Characterization',
                'Thermal Spray Coatings',
              ].map((interest) => (
                <span key={interest} className="interest-tag">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

