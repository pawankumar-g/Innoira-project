import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import Curosel from './Curosel';
import Footer from './Footer';
import HeroSection from './HeroSection';
import StateBanner from './StateBanner';
import CaseStudies from './CaseStudies';
import AboutUsSection from './AboutUsSection';

import WhyInnovar from './WhyInnovar';
import ContactSection from './components/sections/ContactSection';
import SigninSignup from './components/layout/SigninSignup';


export default function App() {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleNavigate = (sectionId) => {
    // First, ensure we are on the main page
    setShowSignIn(false);
    setShowResults(false);

    // Use a timeout to allow the DOM to update before trying to scroll
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <>
      {showSignIn ? (
        <SigninSignup onNavigateHome={() => handleNavigate('home')} onNavigateToSection={handleNavigate} />
      ) : showResults ? (
        <PlacedStudents
          onNavigateHome={() => handleNavigate('home')}
          onNavigateToSection={handleNavigate}
          onShowSignIn={() => setShowSignIn(true)}
        />
      ) : (
        <div className="app">
          <Navbar
            onSignInClick={() => setShowSignIn(true)}
            onOurResultsClick={() => setShowResults(true)}
          />

          {/* Home Section */}
          <section id="home">
            <Curosel />
      
            <StateBanner />
            {/* <Consulting /> */}
            <AboutUsSection />
          </section>

          {/* Hero Section */}
          <HeroSection />

          <WhyInnovar />         
      
          {/* Contact Section */}
          <ContactSection />

          {/* Case Studies Section */}
          <CaseStudies />

          {/* Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}
