import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './Home.css';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="home">
      <div className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <div className="hero-text fade-in-up">
                <h1 className="hero-greeting">Hello, I'm</h1>
                <h2 className="hero-name">Prithivi R</h2>
                <h3 className="hero-title">Computer Science Engineer</h3>
                <p className="hero-subtitle">Web Developer & Problem Solver</p>
                <p className="hero-description">
                  Passionate Computer Science student with expertise in web development and problem-solving. 
                  I love creating innovative solutions and building impactful projects that make a difference.
                </p>
                <div className="hero-buttons">
                  <Link to="/about" className="btn btn-primary">About Me</Link>
                  <Link to="/contact" className="btn btn-outline">Get In Touch</Link>
                </div>
                <div className="hero-social">
                  <a 
                    href="mailto:Prithivi.r2024cse@sece.ac.in" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    Email
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/prithivi-r" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    LinkedIn
                  </a>
                  <a 
                    href="https://github.com/Prithivi-r" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
            <div className="hero-image-container fade-in">
              <div className="hero-image">
                <img src="/prithivi_port.png" alt="Prithivi R" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;