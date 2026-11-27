import React from 'react';

const Achievements = () => {
  return (
    <section className="section" id="achievements" style={{ background: 'var(--bg-darker)' }}>
      <div className="container">
        <div className="section-title fade-in">
          <h2>Achievements</h2>
          <div className="underline"></div>
        </div>
        <div className="achievements-grid fade-in">
          <div className="achievement-card">
            <span className="trophy">🏆</span>
            <div>
              <h4>First Prize — Poster Presentation</h4>
              <p>
                13th IAPT National Student Symposium on Physics (NSSP-2026), Shri Vaishnav
                Vidyapeeth Vishwavidyalaya, Indore — Oct 2026. Paper: "Hot corrosion behaviour of
                A8YCe/A3Y bi-layer thermal barrier coatings deposited by APS and SPS."
              </p>
            </div>
          </div>
          <div className="achievement-card">
            <span className="trophy">🥇</span>
            <div>
              <h4>University Topper (Rank 1)</h4>
              <p>M.Sc. Physics, JECRC University, Jaipur — Final CGPA 8.78 (Oct 2026).</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;

