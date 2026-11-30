import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { Link } from 'react-scroll';
import Icon from '../Common/Icons';
import Toggle from '../Toogle/Toggle';

const Navbar = () => {

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const resumeUrl = "https://drive.google.com/file/d/16MnmtFf6HQFvDSxVs324ompLVcRVETdR/view?usp=sharing";

  return (
    <header className={`navbar-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Brand / Logo */}
        <Link to="Home" smooth={true} offset={-70} duration={500} className="navbar-brand">
          <span className="brand-dot"></span>
          <span className="brand-text">Kavinkumar</span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="navbar-nav" aria-label="Primary navigation">
          <Link to="About" smooth={true} offset={-70} duration={500} className="nav-link" spy={true} activeClass="active">
            About
          </Link>
          <Link to="Services" smooth={true} offset={-70} duration={500} className="nav-link" spy={true} activeClass="active">
            Services
          </Link>
          <Link to="Skills" smooth={true} offset={-70} duration={500} className="nav-link" spy={true} activeClass="active">
            Skills
          </Link>
          <Link to="Experience" smooth={true} offset={-70} duration={500} className="nav-link" spy={true} activeClass="active">
            Experience
          </Link>
          <Link to="Projects" smooth={true} offset={-70} duration={500} className="nav-link" spy={true} activeClass="active">
            Projects
          </Link>
          <Link to="Contact" smooth={true} offset={-70} duration={500} className="nav-link" spy={true} activeClass="active">
            Contact
          </Link>
        </nav>

        {/* Right Actions: Social Icons + Resume Button + Toggle */}
        <div className="navbar-actions">
          <Toggle />
          
          <a
            href="https://github.com/Kavinkumar1998"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            title="GitHub Profile"
            aria-label="GitHub"
          >
            <Icon name="github" size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/kavinkumar-dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            title="LinkedIn Profile"
            aria-label="LinkedIn"
          >
            <Icon name="linkedin" size={18} />
          </a>

          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-nav-btn"
          >
            <span>Résumé</span>
            <Icon name="arrowright" size={14} />
          </a>

          {/* Hamburger Mobile Menu Toggle */}
          <button
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <Link
            to="About"
            smooth={true}
            offset={-70}
            duration={500}
            className="mobile-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </Link>
          <Link
            to="Services"
            smooth={true}
            offset={-70}
            duration={500}
            className="mobile-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            to="Skills"
            smooth={true}
            offset={-70}
            duration={500}
            className="mobile-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Skills
          </Link>
          <Link
            to="Experience"
            smooth={true}
            offset={-70}
            duration={500}
            className="mobile-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Experience & Education
          </Link>
          <Link
            to="Projects"
            smooth={true}
            offset={-70}
            duration={500}
            className="mobile-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Projects
          </Link>
          <Link
            to="Contact"
            smooth={true}
            offset={-70}
            duration={500}
            className="mobile-link"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>
          <div className="mobile-resume-wrapper">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <span>Download Résumé</span>
              <Icon name="arrowright" size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
