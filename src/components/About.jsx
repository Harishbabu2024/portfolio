import React from 'react';
import { User, Terminal, Coffee } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section className="section" id="about">
      <div className="container">
        <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
        
        <div className="about-content">
          <div className="about-text glass-card">
            <p>
              Full Stack Developer with hands-on experience in Flutter application development and a strong passion for building scalable Java backend systems.
            </p>
            <p>
              Skilled in designing secure RESTful APIs using Spring Boot, Hibernate, and Microservices architecture. Experienced in implementing real-time features, JWT-based authentication, and clean, modular backend structures.
            </p>
            <p>
              Committed to writing maintainable, high-performance code across both mobile and server-side applications.
            </p>
            <div className="about-stats">
              <div className="stat-item">
                <Terminal className="stat-icon" />
                <div>
                  <h4 className="stat-value">5+</h4>
                  <span className="stat-label">Projects Completed</span>
                </div>
              </div>
              <div className="stat-item">
                <Coffee className="stat-icon" />
                <div>
                  <h4 className="stat-value">Constantly</h4>
                  <span className="stat-label">Learning & Coding</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-image-container">
            <div className="about-image-placeholder">
              <User size={64} className="about-user-icon" />
            </div>
            <div className="about-decoration"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
