import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loader from './components/Loader';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Add Inter font family
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const timer = setTimeout(() => {
      setLoading(false);
      document.body.style.backgroundColor = darkMode ? '#0a0a0a' : '#f8f9fa';
    }, 2000);
    
    return () => {
      clearTimeout(timer);
      document.head.removeChild(link);
    };
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.style.backgroundColor = darkMode ? '#f8f9fa' : '#0a0a0a';
  };

  if (loading) {
    return <Loader darkMode={darkMode} />;
  }

  return (
    <div className={darkMode ? 'app dark' : 'app light'}>
      <Navbar toggleTheme={toggleTheme} darkMode={darkMode} />
      <Hero darkMode={darkMode} />
      <About darkMode={darkMode} />
      <Experience darkMode={darkMode} />
      <Projects darkMode={darkMode} />
      <Skills darkMode={darkMode} />
      <Contact darkMode={darkMode} />
      <Footer darkMode={darkMode} />
    </div>
  );
}

export default App;