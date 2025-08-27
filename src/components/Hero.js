import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';
import profileImg from '../assets/profile.jpg';

const Hero = ({ darkMode }) => {
  return (
    <section className={`hero ${darkMode ? 'dark' : 'light'}`} id="home">
      <div className="hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Hi, I'm <span className="water-drop glow">ʙʜᴀsᴋᴀʀ ʙᴀᴛᴛᴜ</span>
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            ғᴜʟʟ sᴛᴀᴄᴋ ᴅᴇᴠᴇʟᴏᴘᴇʀ
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            Crafting digital experiences with modern technologies and clean code.
          </motion.p>
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <a 
              href="#contact" 
              className={`btn primary ${darkMode ? 'dark' : 'light'}`}
            >
              ᴄᴏɴᴛᴀᴄᴛ ᴍᴇ
            </a>
            <a 
              href="#projects" 
              className={`btn outline ${darkMode ? 'dark' : 'light'}`}
            >
              ᴠɪᴇᴡ ᴡᴏʀᴋ
            </a>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="hero-image-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          whileHover={{ rotate: 5 }}
        >
          <div className="image-wrapper water-drop">
            <img 
              src={profileImg} 
              alt="Bhaskar Battu" 
              className="profile-image"
            />
            <div className="image-border"></div>
            <div className="image-dots"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;