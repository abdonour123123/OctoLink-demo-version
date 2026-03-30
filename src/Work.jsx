import React from 'react';
import './Work.css';

const workItems = [
  { id: 1, title: 'E-commerce Platform', category: 'Web Development', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800' },
  { id: 2, title: 'Banking App Concept', category: 'UI/UX Design', image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&q=80&w=800' },
  { id: 3, title: 'Corporate Rebranding', category: 'Branding', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800' },
  { id: 4, title: 'Marketing Dashboard', category: 'Web Application', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800' },
];

const Work = () => {
  return (
    <section className="work-section" id="portfolio">
      <div className="work-container">
        <div className="work-header">
          <h2 className="work-title">OUR WORK</h2>
          <p className="work-subtitle">Explore some of our recent digital experiences, from sleek web designs to complex applications.</p>
        </div>
        
        <div className="work-grid">
          {workItems.map(item => (
            <div key={item.id} className="work-card">
              <div className="work-image-wrapper">
                <img src={item.image} alt={item.title} className="work-image" />
                <div className="work-overlay">
                  <span className="view-project-btn">View Project</span>
                </div>
              </div>
              <div className="work-info">
                <h3>{item.title}</h3>
                <p>{item.category}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="work-footer">
          <button className="btn-view-all">See All Projects</button>
        </div>
      </div>
    </section>
  );
};

export default Work;
