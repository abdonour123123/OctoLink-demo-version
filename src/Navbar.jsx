import React from 'react';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-container">

                {/* Logo Section */}
                <a href="/" className="navbar-logo">
                    <div className="logo-icon">
                        <img src="src/assets/ChatGPT.png" alt="" className='logo' />
                    </div>
                    <span className="logo-text">OctoLink</span>
                </a>

                {/* Navigation Links */}
                <div className="navbar-links">
                    <a href="#services" className="nav-link">Services</a>
                    <a href="#portfolio" className="nav-link">Our Work</a>
                    <a href="#about" className="nav-link">About Agency</a>
                    <a href="#contact" className="nav-link">Contact</a>
                </div>

                {/* Actions */}
                <div className="navbar-actions">
                    <a href="#quote" className="nav-btn">
                        Get a Quote
                        <span className="btn-icon">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                        </span>
                    </a>
                </div>

            </div>
        </nav>
    );
};

export default Navbar;
