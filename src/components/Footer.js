import React from 'react';
import { motion } from 'framer-motion';
import './Footer.css';
import { FaHeart } from 'react-icons/fa';

const Footer = ({ darkMode }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`footer ${darkMode ? 'dark' : 'light'}`}>
      <div className="footer-container">
        <motion.div 
          className="footer-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="footer-logo">
            <span className="logo-text">ʙʜᴀsᴋᴀʀ ʙᴀᴛᴛᴜ</span>
          </div>
          <p className="footer-text">
            Crafting digital experiences with modern technologies and clean code.
          </p>
          <div className="footer-links">
            <a href="#home" className="footer-link">Home</a>
            <a href="#about" className="footer-link">About</a>
            <a href="#projects" className="footer-link">Projects</a>
            <a href="#contact" className="footer-link">Contact</a>
          </div>
          <div className="footer-bottom">
            <p>
              © {currentYear} Made with <FaHeart className="heart-icon" /> by Bhaskar Battu
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;