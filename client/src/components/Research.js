import React from 'react';

const Research = () => {
  return (
    <section className="section" id="research" style={{ background: 'var(--bg-darker)' }}>
      <div className="container">
        <div className="section-title fade-in">
          <h2>Research</h2>
          <div className="underline"></div>
        </div>

        <div className="fade-in">
          <div className="research-card">
            <span className="research-type">M.Sc. Dissertation — Completed</span>
            <h3>
              Thermal and Mechanical Evolution of Al₂O₃-8YSZ-CeO₂/Al₂O₃-3YSZ Based Bi-layer
              Thermal Barrier Coating
            </h3>
            <p className="supervisor">
              <strong>Lab:</strong> Biomaterials Processing & Characterization Laboratory (BPCL),
              Dept. of MSE, IIT Kanpur
            </p>
            <p className="supervisor">
              <strong>Supervisor:</strong> Dr. Pranav Saxena, Professor, Dept. of Physics, JECRC
              University, Jaipur
            </p>
            <p className="supervisor">
              <strong>Co-Supervisor:</strong> Prof. Kantesh Balani, Head, Dept. of MSE, IIT Kanpur
            </p>
            <p style={{ marginTop: '15px' }}>
              Investigated the phase stability and degradation behaviour of an APS-deposited
              Al₂O₃-8YSZ-CeO₂/Al₂O₃-3YSZ bi-layer thermal barrier coating under isothermal
              exposure at 900 °C and Na₂SO₄ + V₂O₅ hot corrosion, with bare Inconel-718 as
              reference, evaluating thermal and mechanical degradation mechanisms.
            </p>
            <ul style={{ marginTop: '15px' }}>
              <li>
                Gained practical experience in Atmospheric Plasma Spraying (APS)-based thermal spray
                coating deposition, surface preparation, and metallographic polishing.
              </li>
              <li>
                Performed hot corrosion and isothermal oxidation experiments, followed by Vickers
                microhardness testing, optical microscopy, and optical profilometry.
              </li>
              <li>
                Coordinated XRD, SEM/EDS, and Raman spectroscopy characterization and carried out
                subsequent data analysis and interpretation.
              </li>
              <li>
                Analysed XRD data using Expert Score and OriginPro, including phase identification;
                used ImageJ for grain size measurement and microstructural analysis.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Research;

