import React, { useState, useEffect } from 'react';

const typingTexts = [
  'Materials Science Researcher',
  'High-Temperature Ceramics Enthusiast',
  'Thermal Barrier Coatings Specialist',
  'Physics Graduate — IIT Kanpur Experience',
];

const Hero = () => {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    const currentText = typingTexts[textIndex];
    let timeout;

    if (!isDeleting && charIndex < currentText.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }, 60);
    } else if (!isDeleting && charIndex === currentText.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      }, 30);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % typingTexts.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex]);

  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-content">
          <p className="hero-greeting">Welcome to my portfolio</p>
          <h1 className="hero-name">
            Hi, I'm <span>Chirag Gupta</span>
          </h1>
          <p className="hero-title">M.Sc. Physics | Materials Science Specialization</p>
          <div className="hero-typewriter">
            {displayText}
            <span className="cursor">|</span>
          </div>
          <div className="hero-buttons">
            <button
              className="btn-primary"
              onClick={() =>
                document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })
              }
            >
              Get In Touch
            </button>
            <a
              href="https://drive.google.com/drive/folders/16PdB1W98Xg-mWOxn8VdC_J0LLxltQwcx?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="btn-outline">View Certificates</button>
            </a>
          </div>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

