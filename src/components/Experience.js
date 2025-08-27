import React from 'react';
import { motion } from 'framer-motion';
import './Experience.css';

const Experience = ({ darkMode }) => {
  const experiences = [
    {
      id: 1,
      role: 'Full Stack Web Developer Intern',
      company: 'Tech at Core',
      period: 'Apr 2023 – Sep 2023',
      description: 'Developed and tested microservice-based web applications using Java, Spring Boot, and Eureka Server. Implemented API Gateway for centralized routing and authentication. Created responsive UI components with React.js, HTML, CSS, and JavaScript. Optimized SQL queries and implemented CRUD operations.',
      tags: ['Java', 'Spring Boot', 'React.js', 'Microservices', 'API Gateway', 'Eureka Server']
    },
    {
      id: 2,
      role: 'Web Full Stack Developer Intern',
      company: 'Bharath Intern',
      period: 'Oct 2022 – Nov 2022',
      description: 'Built RESTful APIs using Java, Spring Boot, Hibernate, and Microservices architecture. Integrated API Gateway for secure endpoint access and routing. Registered services with Eureka Server for dynamic service discovery. Designed responsive UIs using React.js, HTML, CSS, and JavaScript. Implemented JWT authentication and role-based access control.',
      tags: ['Java', 'Spring Boot', 'Hibernate', 'React.js', 'JWT', 'RBAC']
    }
  ];

  return (
    <section className={`experience ${darkMode ? 'dark' : 'light'}`} id="experience">
      <motion.h2 
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        ᴇxᴘᴇʀɪᴇɴᴄᴇ
      </motion.h2>

      <div className="timeline">
        {experiences.map((exp, index) => (
          <motion.div 
            key={exp.id}
            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <div className="timeline-content">
              <div className="timeline-period">{exp.period}</div>
              <h3>{exp.role}</h3>
              <h4>{exp.company}</h4>
              <p>{exp.description}</p>
              <div className="timeline-tags">
                {exp.tags.map((tag, i) => (
                  <span key={i} className={`tag ${darkMode ? 'dark' : 'light'}`}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
        <div className="timeline-line"></div>
      </div>
    </section>
  );
};

export default Experience;