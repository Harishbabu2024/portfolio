import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Dart", "Java", "JavaScript"]
    },
    {
      title: "Frameworks & Libraries",
      skills: ["Flutter", "Spring", "SpringBoot", "React.js", "Node.js", "Express.js"]
    },
    {
      title: "Architecture & Data",
      skills: ["Microservices", "RESTful APIs", "Hibernate", "MongoDB", "PostgreSQL", "Firebase"]
    },
    {
      title: "Tools & IDEs",
      skills: ["Git", "GitHub", "Android Studio", "Postman", "VS Code"]
    }
  ];

  return (
    <section className="section" id="skills" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <h2 className="section-title">Technical <span className="gradient-text">Skills</span></h2>
        
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-card glass-card">
              <h3 className="skill-category-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
