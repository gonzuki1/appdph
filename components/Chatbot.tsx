import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { askGemini } from '../services/geminiService';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen && messages.length === 0) {
        setMessages([{ sender: 'bot', text: "¡Hola! Soy tu asistente de ventas. ¿Cómo puedo ayudarte hoy?" }]);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() === '' || isLoading) return;

    const userMessage: ChatMessage = { sender: 'user', text: inputValue };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    const botResponseText = await askGemini(inputValue);
    const botMessage: ChatMessage = { sender: 'bot', text: botResponseText };

    setMessages((prev) => [...prev, botMessage]);
    setIsLoading(false);
  };

  return (
    <>
      <button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 bg-primary hover:bg-primary-hover text-neutral-dark w-16 h-16 rounded-full shadow-lg flex items-center justify-center transition-transform transform hover:scale-110 z-50"
        aria-label="Open chatbot"
      >
        <span className="material-symbols-outlined text-3xl">
          {isOpen ? 'close' : 'voice_chat'}
        </span>
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[calc(100vw-3rem)] max-w-sm h-[60vh] max-h-[500px] bg-surface-light dark:bg-surface-dark rounded-xl shadow-2xl flex flex-col z-50 animate-fade-in-up">
          {/* Header */}
          <div className="p-4 border-b border-border-color dark:border-gray-700">
            <h3 className="font-bold text-lg text-text-main dark:text-white">Asistente de Ventas</h3>
            <p className="text-xs text-text-muted">Desarrollado por Gemini</p>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg, index) => (
              <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.sender === 'bot' && (
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-primary">spark</span>
                  </div>
                )}
                <div className={`max-w-[80%] p-3 rounded-xl ${
                    msg.sender === 'user' 
                    ? 'bg-primary text-neutral-dark rounded-br-none' 
                    : 'bg-neutral-light dark:bg-gray-800 text-text-main dark:text-white rounded-bl-none'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-end gap-2 justify-start">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <span className="material-symbols-outlined text-primary">spark</span>
                  </div>
                  <div className="max-w-[80%] p-3 rounded-xl bg-neutral-light dark:bg-gray-800 rounded-bl-none">
                     <div className="flex gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-text-muted animate-pulse"></span>
                        <span className="w-2 h-2 rounded-full bg-text-muted animate-pulse" style={{animationDelay: '0.2s'}}></span>
                        <span className="w-2 h-2 rounded-full bg-text-muted animate-pulse" style={{animationDelay: '0.4s'}}></span>
                    </div>
                  </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <div className="p-4 border-t border-border-color dark:border-gray-700">
            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Haz una pregunta..."
                className="flex-1 bg-neutral-light dark:bg-gray-800 border-none rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary focus:ring-opacity-50"
                disabled={isLoading}
              />
              <button
                type="submit"
                className="w-10 h-10 flex items-center justify-center bg-primary rounded-lg text-neutral-dark disabled:bg-opacity-50"
                disabled={isLoading || inputValue.trim() === ''}
              >
                <span className="material-symbols-outlined">send</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
