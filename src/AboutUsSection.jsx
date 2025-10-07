import React from 'react';
import './AboutUsSection.css';

const AboutUsSection = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-image">
          <img src="seo.jpg" alt="Tech Interface" />
        </div>
        <div className="about-text">
          <span className="section-label">Who We Are?</span>
          <h2 className="section-title">
            We Make Tech <span className="gradient-text">Work For You</span>
          </h2>
          <p>
            Innoira solves your most pressing business challenges with a suite of specialised services designed for growth.
            From AI-powered process automation to seamless enterprise integrations, we enable faster, more intelligent scaling.
            Our services in Managed IT, Hyperautomation Consulting, Process Discovery, and Enterprise Integration help
            businesses optimise workflows, modernise legacy systems, and automate key processes with precision.
          </p>
          <p>
            With a deep focus on AI-driven insights, we assist you in streamlining operations and enhancing customer experiences.
            We specialise in transforming complex systems into agile, future-ready infrastructures, ensuring your business accelerates
            growth while maintaining seamless operations.
          </p>
          <a href="#" className="cta-link">
            Let Innoira power your journey toward digital excellence
          </a>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
