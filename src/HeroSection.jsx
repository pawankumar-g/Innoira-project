import React from "react";
import "./HeroSection.css";

const HeroSection = ({
  welcomeTag = "Welcome to INNOIRA",
  titleLine1 = "Intelligence Redefining",
  gradientText = "Acceleration",
  paragraph1 = "At INNOIRA, we believe technology isn’t just a tool—it’s a catalyst for growth. With our expertise in Artificial Intelligence, Automation, Development, and Managed Services, we help businesses unlock their true potential.",
  paragraph2 = "We deliver transformative services. Our mission is simple: to empower businesses with innovation, drive efficiency, and redefine success through cutting-edge technology.",
  buttonText = "Partner with us and experience the future—today.",
  buttonLink = "#contact", // Example link
}) => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <span className="welcome-tag">{welcomeTag}</span>
          <h1>
            {titleLine1} <span className="gradient-text">{gradientText}</span>
          </h1>

          <p>{paragraph1}</p>

          <p>{paragraph2}</p>

          <a href={buttonLink} className="hero-btn" rel="noopener noreferrer">
            {buttonText}
          </a>
        </div>

        <div className="hero-image">
          <img src="lap.jpg" alt="Robot on Laptop" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
