import { useState } from 'react';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm here to help you learn more about my portfolio. Ask me anything!", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');

  const responses = {
    'hello': "Hello! Welcome to my portfolio. How can I help you today?",
    'hi': "Hi there! Feel free to ask me about my skills, projects, or experience.",
    'skills': "I have experience in web development, React, JavaScript, and more. Check out my Resume page for details!",
    'projects': "You can see my projects on the Home page. I've worked on various web applications and software solutions.",
    'contact': "You can reach me through the Contact page or connect with me on LinkedIn!",
    'experience': "I have experience in full-stack development. Visit my Resume page to see my complete work history.",
    'education': "My educational background is detailed in the Resume section of my portfolio.",
    'default': "That's interesting! Feel free to ask me about my skills, projects, experience, or how to contact me."
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage = { text: inputValue, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);

    const lowerInput = inputValue.toLowerCase();
    let botResponse = responses.default;

    for (const [key, response] of Object.entries(responses)) {
      if (lowerInput.includes(key)) {
        botResponse = response;
        break;
      }
    }

    setTimeout(() => {
      const botMessage = { text: botResponse, sender: 'bot' };
      setMessages(prev => [...prev, botMessage]);
    }, 500);

    setInputValue('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="chatbot-container">
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <h4>Portfolio Assistant</h4>
            <button onClick={() => setIsOpen(false)} className="close-btn">×</button>
          </div>
          <div className="chatbot-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.sender}`}>
                {message.text}
              </div>
            ))}
          </div>
          <div className="chatbot-input">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me about my portfolio..."
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}
      <button 
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        💬
      </button>
    </div>
  );
};

export default Chatbot;