/**
 * ChatBot Component
 * Floating chat support with AI-like responses
 */

import React, { useState, useRef, useEffect } from 'react';
import './ChatBot.css';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! 👋 Welcome to FoodDel Support. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  /**
   * Predefined responses based on keywords
   */
  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase().trim();

    // Define keyword patterns and responses
    const responses = {
      // Order Status
      'order status': {
        text: "📦 To check your order status:\n1. Go to Your Profile\n2. Click on Active Orders\n3. Click 'View Details' to see real-time tracking\n\nOr reply with your Order ID and I'll help!",
        typing: 2000
      },
      'where is my order': {
        text: "🚚 Your order location is shown in the Order Details page with live map tracking. You can follow your delivery agent in real-time!",
        typing: 1500
      },

      // Payment Issues
      'payment': {
        text: "💳 Payment Issues?\n\n✓ Card Declined: Check card details and try again\n✓ Payment Failed: Your order will be processed when payment succeeds\n✓ Duplicate Charge: Contact us for refund\n\nHow can I help specifically?",
        typing: 2000
      },
      'refund': {
        text: "💰 Refund Process:\n1. Cancellations within 2 mins = Full refund\n2. Order Processing = Partial refund (50%)\n3. Out for Delivery = No refund possible\n\nWould you like to cancel your current order?",
        typing: 2000
      },

      // Cancel Order
      'cancel': {
        text: "❌ Order Cancellation:\n\n⚠️ Only possible while 'Food Processing'\n🕐 Takes up to 24 hours to process\n\nWhich order would you like to cancel?\n(Please provide Order ID)",
        typing: 1500
      },

      // General Help
      'help': {
        text: "🆘 Available Topics:\n• Order Status 📦\n• Payment Issues 💳\n• Cancellation ❌\n• Delivery 🚚\n• App Features ⚙️\n\nJust ask!",
        typing: 1500
      },

      // App Features
      'feature': {
        text: "⚙️ FoodDel Features:\n\n✨ Real-time Order Tracking\n📍 Live Delivery Map\n💬 24/7 Chat Support\n📧 Email Notifications\n🧾 Digital Invoices\n⭐ Order History\n\nExplore your profile to see them!",
        typing: 2000
      },

      // Contact info
      'contact': {
        text: "📞 Contact Us:\n\n📧 Email: support@fooddel.com\n📱 Phone: +91-800-123-4567\n🕐 Support Hours: 24/7\n\nResponse time: Usually within 1 hour",
        typing: 1500
      },

      // Default response
      'default': {
        text: "I'm not sure I understand. Can you rephrase that?\n\nYou can ask me about:\n• Order Status\n• Payments\n• Cancellation\n• Features\n• Contact Info",
        typing: 1500
      }
    };

    // Check for keyword matches
    for (const [keyword, response] of Object.entries(responses)) {
      if (keyword !== 'default' && message.includes(keyword)) {
        return response;
      }
    }

    return responses.default;
  };

  /**
   * Handle sending message
   */
  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    // Add user message
    const newUserMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate bot response delay
    const botResponse = getBotResponse(inputValue);
    setTimeout(() => {
      const newBotMessage = {
        id: Date.now() + 1,
        text: botResponse.text,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, newBotMessage]);
      setIsLoading(false);
    }, botResponse.typing);
  };

  /**
   * Quick action buttons
   */
  const quickActions = [
    { label: 'Order Status', value: 'order status' },
    { label: 'Payment Issue', value: 'payment' },
    { label: 'Cancel Order', value: 'cancel' },
    { label: 'Contact Us', value: 'contact' }
  ];

  const handleQuickAction = (value) => {
    setInputValue(value);
    setTimeout(() => {
      const form = document.querySelector('.chat-input-form');
      const event = new Event('submit', { bubbles: true });
      form?.dispatchEvent(event);
    }, 100);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        className={`chat-button ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        title="Need Help?"
      >
        {isOpen ? '✕' : '💬'}
      </button>

      {/* Chat Modal */}
      {isOpen && (
        <div className="chat-modal">
          {/* Header */}
          <div className="chat-header">
            <div className="chat-header-content">
              <h3>FoodDel Support</h3>
              <p className="status">Online - Always here to help!</p>
            </div>
            <button className="chat-close" onClick={() => setIsOpen(false)}>
              ✕
            </button>
          </div>

          {/* Messages Container */}
          <div className="chat-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`message message-${msg.sender}`}>
                {msg.sender === 'bot' && (
                  <div className="message-avatar">🤖</div>
                )}
                <div className="message-content">
                  <p className="message-text">{msg.text}</p>
                  <span className="message-time">
                    {msg.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
                {msg.sender === 'user' && (
                  <div className="message-avatar">👤</div>
                )}
              </div>
            ))}

            {/* Loading indicator */}
            {isLoading && (
              <div className="message message-bot">
                <div className="message-avatar">🤖</div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions (show if only initial message) */}
          {messages.length === 1 && (
            <div className="quick-actions">
              {quickActions.map((action) => (
                <button
                  key={action.value}
                  className="quick-action-btn"
                  onClick={() => handleQuickAction(action.value)}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}

          {/* Input Form */}
          <form className="chat-input-form" onSubmit={handleSendMessage}>
            <input
              type="text"
              placeholder="Type your message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
              autoFocus
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              title="Send message"
            >
              ➤
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatBot;
