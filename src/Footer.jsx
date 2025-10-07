import React from "react";
import "./Footer.css";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Left Section */}
        <div className="footer-section">
          <h2 className="footer-logo">
            INNO<span className="logo-gradient">IRA</span>
          </h2>
          <p className="footer-text">
            Connect with INNOIRA to learn how our strategic services help drive efficiency
          </p>
          <a href="mailto:contactus@innoira.com" className="footer-email">
            contactus@innoira.com
          </a>
        </div>

        {/* Middle Section */}
        <div className="footer-section">
          <h3 className="footer-heading">Navigation</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Blog</a></li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="footer-section">
          <h3 className="footer-heading">Contact Us</h3>
          <div className="contact-details">
            <p><FaMapMarkerAlt className="footer-icon" /> Office No# 511, 5th Floor, SIT Tower, Dubai Silicon Oasis, 44413, Dubai</p>
            <p><FaPhoneAlt className="footer-icon" /> +971(56)121-7416</p>
            <p><FaEnvelope className="footer-icon" /> contactus@innoira.com</p>
          </div>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaInstagram /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© Copyright 2025 by <span className="logo-gradient">INNOIRA</span></p>
        <div className="footer-links">
          <a href="#">Terms of Service</a>
          <a href="#">Privacy policy</a>
        </div>
        <button className="contact-btn">Contact Now</button>
      </div>
    </footer>
  );
};

export default Footer;
