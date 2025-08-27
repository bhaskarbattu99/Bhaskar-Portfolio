import React from 'react';
import { motion } from 'framer-motion';
import './Projects.css';
import weatherImg from '../assets/Weather..jpeg';
import libraryImg from '../assets/Library.jpg';
import bankImg from '../assets/Bank.jpg';

const Projects = ({ darkMode }) => {
  const projects = [
    {
      id: 1,
      title: 'Real-Time Weather and Health Forecast App',
      image: weatherImg,
      description: 'Built as a microservices-based system integrating third-party weather APIs. Used Eureka Server for service registration and API Gateway for routing API calls. Displayed real-time temperature, humidity, and AQI with health tips.',
      technologies: ['React.js', 'HTML', 'CSS', 'SQL', 'REST APIs', 'Microservices', 'API Gateway', 'Eureka Server'],
      duration: '2 Months',
      domain: 'Weather Forecasting'
    },
    {
      id: 2,
      title: 'Book Management System',
      image: libraryImg,
      description: 'Designed microservice-based modules for book inventory, transactions, and authentication. Implemented JWT authentication and role-based access control.',
      technologies: ['Angular', 'Spring Boot', 'PostgreSQL', 'JWT', 'Microservices', 'API Gateway', 'Eureka Server'],
      duration: '1.5 Months',
      domain: 'Library Management'
    },
    {
      id: 3,
      title: 'Bank Management System',
      image: bankImg,
      description: 'Created a customer data storage system using SQL database. Developed functionalities for registration, login, balance checking, and financial transactions.',
      technologies: ['Java', 'JSP', 'HTML', 'CSS', 'Servlets', 'JDBC', 'Oracle Database', 'Tomcat Server'],
      duration: 'Mini Project',
      domain: 'Banking'
    }
  ];

  return (
    <section className={`projects ${darkMode ? 'dark' : 'light'}`} id="projects">
      <motion.h2
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        ᴍʏ <span className="water-drop glow">ᴘʀᴏᴊᴇᴄᴛs</span>
      </motion.h2>

      <div className="projects-container">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            className={`project-card ${darkMode ? 'dark' : 'light'}`}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ 
              y: -10,
              boxShadow: darkMode 
                ? '0 15px 30px rgba(0, 0, 0, 0.5)'
                : '0 15px 30px rgba(0, 0, 0, 0.1)'
            }}
          >
            <div className="project-image water-drop">
              <img src={project.image} alt={project.title} />
              <div className="project-overlay">
                <div className="project-details">
                  <span className="project-duration">{project.duration}</span>
                  <span className="project-domain">{project.domain}</span>
                </div>
              </div>
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech, i) => (
                  <span key={i} className={`tech ${darkMode ? 'dark' : 'light'}`}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;