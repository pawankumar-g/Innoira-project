import React from 'react';
import './CaseStudies.css';

const caseImages = [
  { src: 'bank.jpg', alt: 'Finance or Government' },
  { src: 'bus.jpg', alt: 'Healthcare Technology' },
  { src: 'doctor.jpg', alt: 'Corporate Environment' },
  { src: 'seo.jpg', alt: 'Urban Development' },
  { src: 'star.jpg', alt: 'Logistics and Shipping' },
  { src: 'ip.jpg', alt: 'Maritime Industry' },

];

const CaseStudies = () => {
  return (
    <section className="case-studies">
      <div className="header">
        <h2>Our Case Studies</h2>
        <a href="/cases" className="view-all">All Latest Cases</a>
      </div>
      <div className="grid">
        {caseImages.map((img, index) => (
          <div key={index} className="card">
            <img src={img.src} alt={img.alt} />
            <p>{img.alt}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
