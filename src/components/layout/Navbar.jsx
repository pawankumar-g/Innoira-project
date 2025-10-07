import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';

function Navbar({ onSignInClick, onOurResultsClick, onHomeClick, onNavigateToSection }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const handleNavClick = (e, section) => {
    e.preventDefault(); // Prevent default anchor behavior

    if (section === 'home' && onHomeClick) {
      onHomeClick();
      return;
    }

    if (section === 'signin' && onSignInClick) {
      onSignInClick();
      return;
    }

    if (section === 'results' && onOurResultsClick) {
      onOurResultsClick();
      return;
    }

    // If we are on a different page (like Sign In or Results), navigate to the section on the home page
    if (onNavigateToSection) {
      onNavigateToSection(section);
      setIsMenuOpen(false);
      return;
    }

    setActiveSection(section);
    setIsMenuOpen(false);

    // Smooth scroll to section
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const sections = navLinks.map(link => document.getElementById(link.id)).filter(Boolean);

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, { rootMargin: "-50% 0px -50% 0px" });

    sections.forEach(section => {
      if (section) {
        observer.observe(section);
      }
    });

    return () => {
      sections.forEach(section => {
        if (section) {
          observer.unobserve(section);
        }
      });
    };
  }, []);

  const navLinks = [
    { id: 'home', text: 'HOME' },
    { id: 'about', text: 'ABOUT US' },
    { id: 'why-innovar', text: 'WHY INNOVAR' },
    { id: 'case-studies', text: 'CASE STUDIES' },
    { id: 'contact', text: 'CONTACT' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <motion.img
          src="logo.png"
          alt="Logo"
          className="logo"
          whileHover={{ scale: 1.1 }}
          transition={{ type: 'spring', stiffness: 300 }}
        />
        {/* <span className="brand-name">Data Valley</span> */}
      </div>

      <div
        className={`hamburger ${isMenuOpen ? 'active' : ''}`}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
        {navLinks.map((link) => (
          <motion.a
            key={link.id}
            href={`#${link.id}`}
            className={activeSection === link.id ? 'active' : ''}
            onClick={(e) => handleNavClick(e, link.id)}
            whileHover={{ color: '#667eea' }}
            whileTap={{ scale: 0.95 }}
          >
            {link.text}
            {activeSection === link.id && <motion.div className="active-indicator" layoutId="active-indicator" />}
          </motion.a>
        ))}
        <motion.a
          href="#signin" 
          className="signin"
          onClick={(e) => handleNavClick(e, 'signin')}
        >
          Sign In
        </motion.a>
      </div>
    </nav>
  );
}

export default Navbar;
