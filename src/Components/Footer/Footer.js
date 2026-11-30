import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-bar">
      <div className="footer-container">
        <div className="footer-left">
          <span>© {currentYear} Kavinkumar R. All Rights Reserved.</span>
        </div>
        <div className="footer-right font-mono">
          <span>Dindigul / Chennai, India · Full Stack & AI Engineer</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
