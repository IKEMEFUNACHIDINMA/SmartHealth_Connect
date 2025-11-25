import React, { useState, useEffect, useRef } from 'react';
import SockJS from 'sockjs-client';
import { Client } from '@stomp/stompjs';
import axios from 'axios';
import { API_ENDPOINTS } from '../config/api';
import './ChatInterface.css';

const ChatInterface = ({ currentUser, otherUser, onBack }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [stompClient, setStompClient] = useState(null);
  const messagesEndRef = useRef(null);

  const fetchChatHistory = async () => {
    try {
      const response = await axios.get(
        API_ENDPOINTS.CHAT.HISTORY(currentUser.id, otherUser.id)
      );
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching chat history:', error);
    }
  };

  const connectWebSocket = () => {
    const socket = new SockJS(API_ENDPOINTS.WEBSOCKET.ENDPOINT);
    const client = new Client({
      webSocketFactory: () => socket,
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        client.subscribe(`/queue/messages/${currentUser.id}`, (message) => {
          const newMsg = JSON.parse(message.body);
          setMessages((prev) => {
            // Prevent duplicates
            const exists = prev.some(msg => 
              msg.id === newMsg.id || 
              (msg.senderId === newMsg.senderId && 
               msg.receiverId === newMsg.receiverId && 
               msg.content === newMsg.content &&
               Math.abs(new Date(msg.timestamp) - new Date(newMsg.timestamp)) < 1000)
            );
            return exists ? prev : [...prev, newMsg];
          });
        });
      },
      onStompError: (frame) => {
        console.error('STOMP error:', frame);
      }
    });

    client.activate();
    setStompClient(client);
  };

  useEffect(() => {
    fetchChatHistory();
    connectWebSocket();

    return () => {
      if (stompClient) {
        stompClient.deactivate();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otherUser?.id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !stompClient) return;

    const message = {
      senderId: currentUser.id,
      receiverId: otherUser.id,
      content: newMessage
    };

    stompClient.publish({
      destination: '/app/chat.send',
      body: JSON.stringify(message)
    });

    setNewMessage('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chat-interface">
      <div className="chat-header">
        <button onClick={onBack} className="back-button">← Back</button>
        <div className="chat-user-info">
          <div className="chat-user-avatar">
            {otherUser.fullName?.charAt(0) || otherUser.username?.charAt(0) || 'U'}
          </div>
          <div>
            <div className="chat-user-name-row">
              <span>{otherUser.fullName || otherUser.username}</span>
              {otherUser.online && <span className="online-indicator"></span>}
            </div>
            {otherUser.specialization && (
              <span className="chat-user-specialty">{otherUser.specialization}</span>
            )}
          </div>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div
            key={msg.id || `${msg.senderId}-${msg.timestamp}-${index}`}
            className={`message ${msg.senderId === currentUser.id ? 'sent' : 'received'}`}
          >
            <div className="message-content">{msg.content}</div>
            <div className="message-time">
              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-container">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          className="chat-input"
        />
        <button onClick={sendMessage} className="send-button">
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatInterface;

