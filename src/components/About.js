import React from 'react';
import { motion } from 'framer-motion';
import './About.css';
import aboutImg from '../assets/profile.jpg';

const About = ({ darkMode }) => {
  const skills = [
    'Java', 'JavaScript', 'React', 'Spring Boot', 
    'HTML/CSS', 'SQL', 'Git', 'REST APIs', 
    'Angular', 'Docker', 'AWS', 'Microservices'
  ];
  
  return (
    <section className={`about ${darkMode ? 'dark' : 'light'}`} id="about">
      <motion.h2 
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        ᴀʙᴏᴜᴛ <span className="water-drop glow">ᴍᴇ</span>
      </motion.h2>
      
      <div className="about-container">
        <motion.div 
          className="about-image"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ rotate: -5 }}
        >
          <div className="image-wrapper water-drop">
            <img 
              src={aboutImg}  
              alt="Bhaskar Battu"
              className="profile-image"
            />
            <div className="image-border"></div>
          </div>
        </motion.div>
        
        <motion.div 
          className="about-content"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Passionate Developer Creating Digital Solutions
          </motion.h3>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            I'm a Full Stack Developer with expertise in building web applications using modern technologies. 
            My focus is on creating efficient, scalable solutions with intuitive user interfaces.
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            With a strong foundation in computer science and hands-on experience across the stack, 
            I'm committed to writing clean, maintainable code and solving complex problems.
          </motion.p>
          
          <motion.div
            className="skills-container"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h4>Technologies I work with:</h4>
            <div className="skills">
              {skills.map((skill, index) => (
                <motion.span 
                  key={index}
                  className={`skill water-drop ${darkMode ? 'dark' : 'light'}`}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.5,
                    delay: 0.7 + (index * 0.05)
                  }}
                  whileHover={{ 
                    scale: 1.1,
                    y: -5
                  }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;