import './App.css';
import React,{ useState } from 'react';
import Navbar from './components/Navbar/navbar.js';
import Hero from './components/Hero/hero';
import Skills from './components/Skills/skills.js';
import Experience from './components/Experience/experience.js';
import Projects from './components/Projects/project.js';
import Education from './components/Education/education.js';
import Contact from './components/Contact/contact.js';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </div>
  );
}

export default App;
