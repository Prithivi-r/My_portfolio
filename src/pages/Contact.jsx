import { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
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
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="contact">
      <div className="container">
        <h1 className="section-title fade-in">Contact Me</h1>
        
        <div className="contact-intro fade-in-up">
          <p>
            I'm always open to discussing new opportunities, collaborations, or just having a chat about technology. 
            Feel free to reach out through any of the channels below.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info fade-in-up">
            <div className="card">
              <h2>Get In Touch</h2>
              
              <div className="contact-methods">
                <div className="contact-method">
                  <div className="method-icon">📧</div>
                  <div className="method-content">
                    <h3>Email</h3>
                    <a href="mailto:Prithivi.r2024cse@sece.ac.in">Prithivi.r2024cse@sece.ac.in</a>
                  </div>
                </div>
                
                <div className="contact-method">
                  <div className="method-icon">📱</div>
                  <div className="method-content">
                    <h3>Phone</h3>
                    <a href="tel:+918248005808">+91 8248005808</a>
                  </div>
                </div>
                
                <div className="contact-method">
                  <div className="method-icon">💼</div>
                  <div className="method-content">
                    <h3>LinkedIn</h3>
                    <a 
                      href="https://www.linkedin.com/in/prithivi-r" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      linkedin.com/in/prithivi-r
                    </a>
                  </div>
                </div>
                
                <div className="contact-method">
                  <div className="method-icon">🔗</div>
                  <div className="method-content">
                    <h3>GitHub</h3>
                    <a 
                      href="https://github.com/Prithivi-r" 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      github.com/Prithivi-r
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="contact-form-container fade-in-up">
            <div className="card">
              <h2>Send a Message</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Tell me about your project or just say hello..."
                  ></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary submit-btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;