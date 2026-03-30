import React, { useState, useRef, useEffect } from 'react';
import './Contact.css';

const CustomSelect = ({ options, value, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="custom-select-wrapper" ref={dropdownRef}>
      <div 
        className={`custom-select-display ${value ? 'has-value' : ''} ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{value || placeholder}</span>
        <div className="custom-select-arrow">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
      </div>
      
      {isOpen && (
        <div className="custom-select-options">
          {options.map((opt, idx) => (
            <div 
              key={idx} 
              className={`custom-select-option ${opt === value ? 'selected' : ''}`}
              onClick={() => {
                onChange(opt);
                setIsOpen(false);
              }}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const Contact = () => {
  const [interested, setInterested] = useState('');
  const [budget, setBudget] = useState('');

  const interestedOptions = [
    'Web development',
    'Design',
    'Outsource services',
    'Digital Marketing',
    'SEO Services',
    'Partnership',
    'Others'
  ];

  const budgetOptions = [
    'Under $1,000',
    '$1,000 - $5,000',
    '$5,000 - $10,000',
    '$10,000+'
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-info-wrapper">
          <h2 className="contact-title">Ready to Start Your Project?</h2>
          <p className="contact-subtitle">Let's discuss how we can help your business grow with our digital expertise. Get in touch with us!</p>
          
          <div className="contact-methods">
            <div className="contact-method">
              <div className="method-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <div>
                <h3>Visit Us</h3>
                <p>123 Innovation Drive, Tech City</p>
              </div>
            </div>
            
            <div className="contact-method">
              <div className="method-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <div>
                <h3>Call Us</h3>
                <p>+1 (555) 123-4567</p>
              </div>
            </div>
            
            <div className="contact-method">
              <div className="method-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <div>
                <h3>Email Us</h3>
                <p>hello@octolink.agency</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="contact-form-wrapper">
          <h3 className="form-title">WANT TO WORK WITH US<span className="red-text">?</span></h3>
          <form className="contact-form form-minimal">
            <div className="form-row">
              <input type="text" placeholder="Name*" required />
              <input type="email" placeholder="Email*" required />
            </div>
            <div className="form-row">
              <CustomSelect 
                options={interestedOptions} 
                value={interested} 
                onChange={setInterested} 
                placeholder="Interested" 
              />
              <CustomSelect 
                options={budgetOptions} 
                value={budget} 
                onChange={setBudget} 
                placeholder="Your budget" 
              />
            </div>
            <div className="form-row">
              <input type="text" placeholder="Subject" />
              <input type="tel" placeholder="Phone" />
            </div>
            <div className="form-row full-width">
              <textarea placeholder="Message" rows="3"></textarea>
            </div>
            <button type="submit" className="submit-btn" onClick={(e) => e.preventDefault()}>Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
