import React from 'react';
import { ExternalLink, Link as LinkIcon } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "Network Interconnecting Partner",
      description: "A cross-platform Flutter business networking application featuring lead management, event booking, and secure real-time one-to-one chats.",
      tech: ["Flutter", "Socket.io", "Firebase", "REST APIs"],
      image: "https://placehold.co/800x600/324160/FFFFFF?text=NIP"
    },
    {
      title: "Medieiz Mobile App",
      description: "A comprehensive Flutter application developed for customers to seamlessly book home renovation services and receive real-time push notification updates.",
      tech: ["Flutter", "Push Notifications", "REST APIs"],
      image: "https://placehold.co/800x600/FFDDBB/2D3748?text=Building+Maintenance\\nMade+Effortless"
    },
    {
      title: "Medieiz Service Partner",
      description: "A dedicated portal application for contractors managing assigned renovation bookings, tracking specific work phases, and managing quotations.",
      tech: ["Flutter", "Sockets", "Dart"],
      image: "https://placehold.co/800x600/BBE0FF/2D3748?text=Skilled+Technicians\\nYou+Can+Rely+On"
    }
  ];

  return (
    <section className="section" id="projects">
      <div className="container">
        <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass-card">
              <div className="project-image-container">
                <img src={project.image} alt={project.title} className="project-image" />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href="#" className="project-link"><LinkIcon size={20} /></a>
                    <a href="#" className="project-link"><ExternalLink size={20} /></a>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="skill-tags">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="skill-tag project-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
