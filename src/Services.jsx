import React, { useState } from 'react';
import './Services.css';

const servicesData = [
  {
    id: 1,
    title: "WEB DEVELOPMENT SERVICES",
    tech: "JavaScript - HTML 5 - CSS 3 - jQuery - Vue - React - PHP - MySQL",
    items: [
      "Website development",
      "Corporate website",
      "Startup websites",
      "Landings and promo sites",
      "E-commerce",
      "Web applications development",
      "Wordpress development"
    ]
  },
  {
    id: 2,
    title: "DESIGN SERVICES",
    tech: "Figma - Adobe XD - Sketch - Photoshop - Illustrator",
    items: [
      "UI/UX Design",
      "Web Design",
      "Mobile App Design",
      "Branding & Logo",
      "Responsive Design"
    ]
  },
  {
    id: 3,
    title: "OUTSOURCE",
    tech: "Dedicated Teams - IT Staff Augmentation - Custom Software",
    items: [
      "Dedicated Developers",
      "QA & Testing",
      "Project Management",
      "IT Consulting",
      "Maintenance & Support"
    ]
  },
  {
    id: 4,
    title: "DIGITAL MARKETING",
    tech: "Google Ads - Facebook Ads - Copywriting - SMM",
    items: [
      "Social Media Marketing",
      "Content Marketing",
      "PPC Advertising",
      "Email Marketing",
      "Brand Strategy"
    ]
  },
  {
    id: 5,
    title: "SEO SERVICES",
    tech: "On-Page SEO - Off-Page SEO - Keyword Research - Analytics",
    items: [
      "SEO Audit",
      "Technical SEO",
      "Local SEO",
      "Link Building",
      "Competitor Analysis"
    ]
  }
];

const Services = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="services" className="services-section">
      <div className="services-container">
        <h2 className="services-title">SERVICES</h2>

        <div className="services-content">
          {/* Left Navigation */}
          <div className="services-nav">
            {servicesData.map((service, index) => (
              <div
                key={service.id}
                className={`service-tab ${activeTab === index ? 'active' : ''}`}
                onMouseEnter={() => setActiveTab(index)}
              >
                {service.title}
              </div>
            ))}
          </div>

          {/* Right Content */}
          <div className="services-details">
            <div className="tech-stack">
              {servicesData[activeTab].tech}
            </div>

            <ul className="service-list">
              {servicesData[activeTab].items.map((item, idx) => (
                <li key={idx}>
                  <span className="arrow">→</span> {item}
                </li>
              ))}
            </ul>

            <button className="read-more-btn">READ MORE</button>

            {/* Floating 3D cubes / graphics can be added here conceptually */}
            <div className="floating-graphics">
              {/* Placeholders for the 3D icons from the design */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
