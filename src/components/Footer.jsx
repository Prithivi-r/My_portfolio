import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <p>&copy; 2024 Prithivi R. All rights reserved.</p>
          <div className="social-links">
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
    </footer>
  );
};

export default Footer;