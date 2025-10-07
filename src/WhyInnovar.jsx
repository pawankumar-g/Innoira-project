import React from "react";
import "./WhyInnovar.css";

function WhyInnovar() {
  return (
    <section className="why-innovar">
      <div className="why-innovar-container">
        {/* Left Side Image */}
        <div className="why-innovar-image">
          <img src="star.jpg" alt="Business Analytics" />
          {/* 👆 Replace chart-image.jpg with your actual file name */}
        </div>

        {/* Right Side Content */}
        <div className="why-innovar-content">
          <button className="why-btn">Why INNOVAR?</button>
          <h2 className="why-title">
            Human-Centered <span>IT Consultancy</span>
          </h2>

          <p className="why-text">
            We’re your trusted partner. We collaborate with you to develop
            solutions that match your unique needs. Our services keep us ahead
            of trends, so you stay ahead too. Your success is our priority, and
            we focus on what matters most to you. With years of experience and
            in-depth knowledge, our team brings proven skills to every project.
          </p>

          <p className="why-text">
            As a leading provider of Digital Transformation Consulting, we
            understand the challenges you face and help you take the future with
            confidence. We understand your goals and make sure our services
            solve problems while driving growth.
          </p>

          <ul className="why-list">
            <li>Proven Experience</li>
            <li>Tailored IT solutions</li>
            <li>
              Innovation-driven strategies for sustainable success and
              fulfillment
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default WhyInnovar;
