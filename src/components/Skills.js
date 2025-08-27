import React from 'react';
import { motion } from 'framer-motion';
import './Skills.css';

const Skills = ({ darkMode }) => {
  const technologies = [
    { name: 'Java', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'React', level: 80 },
    { name: 'Spring Boot', level: 75 },
    { name: 'HTML/CSS', level: 95 },
    { name: 'SQL', level: 70 },
    { name: 'Angular', level: 70 },
  ];

  const otherSkills = [
    'Git', 'REST APIs', 'Docker', 'AWS', 'Microservices', 
    'JWT', 'PostgreSQL', 'MongoDB', 'Hibernate', 'API Gateway',
    'Eureka Server', 'JSP', 'Servlets', 'JDBC'
  ];

  return (
    <section className={`skills ${darkMode ? 'dark' : 'light'}`} id="skills">
      <motion.h2 
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        ᴍʏ <span className="water-drop glow">sᴋɪʟʟs</span>
      </motion.h2>

      <div className="skills-container">
        {technologies.map((tech, index) => (
          <motion.div 
            key={index}
            className="skill-item"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="skill-circle">
              <svg className="circle-chart" viewBox="0 0 36 36">
                <path
                  className="circle-bg"
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="circle-fill"
                  strokeDasharray={`${tech.level}, 100`}
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="skill-percent">
                {tech.level}%
              </div>
            </div>
            <h3>{tech.name}</h3>
          </motion.div>
        ))}
      </div>

      <div className="other-skills">
        <h3>Other Technologies:</h3>
        <div className="skills-tags">
          {otherSkills.map((skill, i) => (
            <motion.span
              key={i}
              className={`skill-tag ${darkMode ? 'dark' : 'light'}`}
              whileHover={{ scale: 1.1, y: -3 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;