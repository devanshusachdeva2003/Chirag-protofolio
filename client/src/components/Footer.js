import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} Chirag Gupta. Built with <span className="heart">❤</span>{' '}
          using React & Node.js
        </p>
      </div>
    </footer>
  );
};

export default Footer;

