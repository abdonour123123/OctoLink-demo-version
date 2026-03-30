import React from 'react';
import './About.css';

const aboutData = [
  {
    id: 1,
    title: 'We are creative',
    shortText: 'We are masters in innovative, agile creative approaches in producing websites. Our refr...',
    fullText: 'We are masters in innovative, agile creative approaches in producing websites. Our refreshing strategies ensure your brand stands out in the crowded digital space, turning your creative vision into a tangible online reality.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2v1"/><path d="M12 7v1"/><path d="M15.5 4.5l-.707.707"/><path d="M19.5 8.5l-.707.707"/><path d="M4.5 8.5l.707.707"/><path d="M8.5 4.5l.707.707"/><circle cx="12" cy="13" r="5"/></svg>
    )
  },
  {
    id: 2,
    title: 'We love our services',
    shortText: 'Our approach to the work process, from sketch to development, is focused on creating an...',
    fullText: 'Our approach to the work process, from sketch to development, is focused on creating an engaging user experience. We meticulously craft every detail to ensure that our services perfectly align with your business goals.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
    )
  },
  {
    id: 3,
    title: 'We use the latest technologies',
    shortText: 'We create highly-usable websites that are powered by an array of technologies and then ...',
    fullText: 'We create highly-usable websites that are powered by an array of cutting-edge technologies. Our development stack is constantly updated to guarantee optimal performance, robust security, and scalable architecture for your projects.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
    )
  },
  {
    id: 4,
    title: 'Best team',
    shortText: 'Our team provides personal, professional and friendly service which carefully considers...',
    fullText: 'Our team provides personal, professional and friendly service which carefully considers your unique requirements. We are a group of passionate experts dedicated to delivering excellence and pushing the boundaries of digital innovation.',
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
    )
  }
];

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <h2 className="about-title">ABOUT US <span className="colon">:</span></h2>
        
        <div className="about-grid">
          {aboutData.map((item) => (
            <div className="about-card-container" key={item.id}>
              <div className="about-card-inner">
                {/* Front of Card */}
                <div className="about-card-front gradient-bg">
                  <div className="card-icon">{item.icon}</div>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-short-text">{item.shortText}</p>
                </div>
                
                {/* Back of Card */}
                <div className="about-card-back gradient-bg">
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-full-text">{item.fullText}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
