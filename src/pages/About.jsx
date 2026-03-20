import './About.css';

const About = () => {
  return (
    <div className="about">
      <div className="container">
        <h1 className="section-title fade-in">About Me</h1>
        
        <div className="about-intro fade-in-up">
          <div className="card">
            <p className="intro-text">
              I'm a passionate Computer Science Engineering student at Sri Eshwar College of Engineering 
              with a strong foundation in programming and web development. I enjoy solving complex problems 
              and building innovative solutions that make a real impact.
            </p>
          </div>
        </div>

        <div className="about-grid">
          <div className="card fade-in-up">
            <div className="card-header">
              <h2>🎓 Education</h2>
            </div>
            <div className="education-list">
              <div className="education-item">
                <h3>B.E Computer Science Engineering</h3>
                <p className="institution">Sri Eshwar College of Engineering</p>
                <p className="details">CGPA: 7.9 | 2024–2028</p>
              </div>
              <div className="education-item">
                <h3>Higher Secondary Certificate (HSC)</h3>
                <p className="details">Score: 85%</p>
              </div>
              <div className="education-item">
                <h3>Secondary School Leaving Certificate (SSLC)</h3>
                <p className="details">Score: 83.2%</p>
              </div>
            </div>
          </div>

          <div className="card fade-in-up">
            <div className="card-header">
              <h2>🚀 Projects</h2>
            </div>
            <div className="projects-list">
              <div className="project-item">
                <h3>QUICKTUBE</h3>
                <p>YouTube Video Summarizer - AI-powered tool to generate concise summaries of YouTube videos</p>
              </div>
              <div className="project-item">
                <h3>GUARDIAN AI</h3>
                <p>AI-based Surveillance System - Intelligent monitoring solution using computer vision</p>
              </div>
            </div>
          </div>

          <div className="card fade-in-up">
            <div className="card-header">
              <h2>🏆 Achievements</h2>
            </div>
            <div className="achievements-list">
              <div className="achievement-item">
                <h3>SelfE Hackathon 2024</h3>
                <span className="badge">4th Runner Up</span>
              </div>
              <div className="achievement-item">
                <h3>YUGAM'25</h3>
                <span className="badge">Finalist</span>
              </div>
              <div className="achievement-item">
                <h3>Elect-Era'25</h3>
                <span className="badge">Finalist</span>
              </div>
              <div className="achievement-item">
                <h3>AI-Datathon'25</h3>
                <span className="badge">Finalist</span>
              </div>
            </div>
          </div>

          <div className="card fade-in-up">
            <div className="card-header">
              <h2>💻 Technical Skills</h2>
            </div>
            <div className="skills-container">
              <div className="skill-category">
                <h4>Programming Languages</h4>
                <div className="skills-tags">
                  <span className="skill-tag">C</span>
                  <span className="skill-tag">C++</span>
                  <span className="skill-tag">Python</span>
                </div>
              </div>
              <div className="skill-category">
                <h4>Core Concepts</h4>
                <div className="skills-tags">
                  <span className="skill-tag">Data Structures</span>
                  <span className="skill-tag">OOP</span>
                </div>
              </div>
              <div className="skill-category">
                <h4>Web Technologies</h4>
                <div className="skills-tags">
                  <span className="skill-tag">HTML</span>
                  <span className="skill-tag">CSS</span>
                  <span className="skill-tag">JavaScript</span>
                </div>
              </div>
              <div className="skill-category">
                <h4>Tools</h4>
                <div className="skills-tags">
                  <span className="skill-tag">GitHub</span>
                  <span className="skill-tag">VS Code</span>
                  <span className="skill-tag">Canva</span>
                  <span className="skill-tag">Excel</span>
                  <span className="skill-tag">PowerPoint</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card fade-in-up">
            <div className="card-header">
              <h2>🔗 Coding Platforms</h2>
            </div>
            <div className="platforms-grid">
              <div className="platform-item">
                <h4>LeetCode</h4>
                <p>Problem solving and algorithm practice</p>
              </div>
              <div className="platform-item">
                <h4>SkillRack</h4>
                <p>Programming challenges and contests</p>
              </div>
              <div className="platform-item">
                <h4>HackerRank</h4>
                <p>Coding skills assessment</p>
              </div>
              <div className="platform-item">
                <h4>CodeChef</h4>
                <p>Competitive programming</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;