import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { API_ENDPOINTS } from '../config/api';
import './AIPage.css';

const AIPage = () => {
  const [messages, setMessages] = useState([
    {
      type: 'ai',
      content: 'Hello! I\'m your AI Health Assistant. I can help you with symptom analysis, general health advice, and first-aid prescriptions when appropriate. How can I help you today?'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      type: 'user',
      content: inputMessage
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await axios.post(
        API_ENDPOINTS.AI.CHAT,
        {
          message: inputMessage,
          userId: user.id
        }
      );

      const aiMessage = {
        type: 'ai',
        content: response.data.response,
        isPrescription: response.data.isPrescription
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error sending message to AI:', error);
      const errorMessage = {
        type: 'ai',
        content: 'I apologize, but I\'m experiencing technical difficulties. Please try again or contact a doctor directly.',
        isError: true
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="ai-page-container">
      <div className="ai-header">
        <button onClick={() => navigate(-1)} className="back-button">← Back</button>
        <h1>AI Health Assistant</h1>
        <div className="ai-badge">Powered by Gemini AI</div>
      </div>

      <div className="ai-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`ai-message ${msg.type}`}>
            <div className="message-avatar">
              {msg.type === 'ai' ? '🤖' : '👤'}
            </div>
            <div className="message-bubble">
              <div className="message-content">{msg.content}</div>
              {msg.isPrescription && (
                <div className="prescription-note">
                  ⚠️ This is a first-aid prescription. Please consult with a real doctor for serious conditions.
                </div>
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="ai-message ai">
            <div className="message-avatar">🤖</div>
            <div className="message-bubble">
              <div className="loading-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="ai-input-container">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Describe your symptoms or ask a health question..."
          className="ai-input"
          disabled={isLoading}
        />
        <button
          onClick={sendMessage}
          className="ai-send-button"
          disabled={isLoading || !inputMessage.trim()}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default AIPage;

