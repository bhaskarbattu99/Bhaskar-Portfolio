import React from 'react';
import { motion } from 'framer-motion';
import './Contact.css';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const Contact = ({ darkMode }) => {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic here
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({
      name: '',
      email: '',
      message: ''
    });
  };

  return (
    <section className={`contact ${darkMode ? 'dark' : 'light'}`} id="contact">
      <motion.h2
        className="section-heading"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        ɢᴇᴛ ɪɴ <span className="water-drop glow">ᴛᴏᴜᴄʜ</span>
      </motion.h2>

      <div className="contact-container">
        <motion.div 
          className="contact-info"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className={`contact-item ${darkMode ? 'dark' : 'light'}`}>
            <div className="contact-icon">
              <FaEnvelope />
            </div>
            <div className="contact-text">
              <h3>Email</h3>
              <a href="mailto:bhaskarbattu99@gmail.com">bhaskarbattu99@gmail.com</a>
            </div>
          </div>
          
          <div className={`contact-item ${darkMode ? 'dark' : 'light'}`}>
            <div className="contact-icon">
              <FaPhone />
            </div>
            <div className="contact-text">
              <h3>Phone</h3>
              <a href="tel:+918501001842">+91 8501001842</a>
            </div>
          </div>
          
          <div className={`contact-item ${darkMode ? 'dark' : 'light'}`}>
            <div className="contact-icon">
              <FaMapMarkerAlt />
            </div>
            <div className="contact-text">
              <h3>Location</h3>
              <p>Hyderabad, India</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="social-links"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a href="https://github.com/bhaskarbattu99" target="_blank" rel="noopener noreferrer" className="social-link github">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/bhaskar" target="_blank" rel="noopener noreferrer" className="social-link linkedin">
            <FaLinkedin />
          </a>
          <a href="https://twitter.com/bhaskar" target="_blank" rel="noopener noreferrer" className="social-link twitter">
            <FaTwitter />
          </a>
        </motion.div>

        <motion.form 
          onSubmit={handleSubmit}
          className={`contact-form ${darkMode ? 'dark' : 'light'}`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`form-control ${darkMode ? 'dark' : 'light'}`}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`form-control ${darkMode ? 'dark' : 'light'}`}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className={`form-control ${darkMode ? 'dark' : 'light'}`}
              rows="5"
              required
            ></textarea>
          </div>
          
          <button type="submit" className={`submit-btn ${darkMode ? 'dark' : 'light'}`}>
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;