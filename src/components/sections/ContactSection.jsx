import React, { useState } from "react";
import "./ContactSection.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from "react-icons/fa";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log("Form Data Submitted:", formData);
      setSubmitStatus('success');
      
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      setSubmitStatus('error');
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfoItems = [
    {
      icon: <FaMapMarkerAlt />,
      title: "Address",
      lines: ["Office No# 511, 5th Floor, SIT Tower, Dubai Silicon Oasis, 44413, Dubai"],
    },
    {
      icon: <FaPhoneAlt />,
      title: "Mobile",
      lines: [{ text: "+971(56)121-7416", href: "tel:+971561217416" }],
    },
    {
      icon: <FaEnvelope />,
      title: "Email",
      lines: [
        { text: "contactus@innoira.com", href: "mailto:contactus@innoira.com" },
        { text: "sales@innoira.com", subtext: "Your IT Solutions Start Here!", href: "mailto:sales@innoira.com" },
        { text: "careers@innoira.com", subtext: "Join Our Talent Network!", href: "mailto:careers@innoira.com" },
      ],
    },
  ];

  const InfoItem = ({ icon, title, lines }) => (
    <div className="info-item">
      <span className="info-icon">{icon}</span>
      <div>
        <h4>{title}</h4>
        {lines.map((line, index) => (
          <p key={index}>
            {line.href ? <a href={line.href}>{line.text}</a> : line}
            {line.subtext && <><br /><small>{line.subtext}</small></>}
          </p>
        ))}
      </div>
    </div>
  );

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <h2 className="contact-title">Get in Touch</h2>
          <p className="contact-subtitle">
            Have questions or ready to transform your business? Reach out to INNOIRA today—let’s create innovative solutions and drive your success forward!
          </p>
        </div>

        <div className="contact-content">
          {/* Contact Information */}
          <div className="contact-info">
            <h3>Contact Information</h3>
            <div className="info-items">
              {contactInfoItems.map((item, index) => (
                <InfoItem key={index} {...item} />
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-container">
            <h3>Send Us a Message</h3>
            
            {submitStatus === 'success' && (
              <div className="success-message">
                 Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="error-message">
                 Sorry! There was an error sending your message. Please try again.
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="firstName">First Name *</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    placeholder="Enter your first name"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lastName">Last Name *</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    placeholder="Enter your last name"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Enter the subject"
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Enter your message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
