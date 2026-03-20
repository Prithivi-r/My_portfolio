import './Resume.css';

const Resume = () => {
  const handleViewResume = () => {
    window.open('/prithivi_resume.pdf', '_blank');
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/prithivi_resume.pdf';
    link.download = 'Prithivi_R_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="resume">
      <div className="container">
        <h1 className="section-title fade-in">Resume</h1>
        
        <div className="resume-content fade-in-up">
          <div className="card resume-card">
            <div className="resume-header">
              <h2>📄 My Resume</h2>
              <p>Download or view my complete resume with detailed information about my education, projects, skills, and achievements.</p>
            </div>
            
            <div className="resume-actions">
              <button onClick={handleViewResume} className="btn btn-primary">
                👁️ View Resume
              </button>
              <button onClick={handleDownloadResume} className="btn btn-outline">
                📥 Download Resume
              </button>
            </div>
            
            <div className="resume-preview">
              <h3>What's included in my resume:</h3>
              <ul className="resume-highlights">
                <li>✅ Complete educational background</li>
                <li>✅ Technical skills and programming languages</li>
                <li>✅ Project details and achievements</li>
                <li>✅ Hackathon participations and awards</li>
                <li>✅ Coding platform profiles</li>
                <li>✅ Contact information</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;