import React, { useState, useRef, useEffect } from 'react';
import type { Message } from '../types/Messge';

const quickReplies = [
  "What are your skills?",
  "Tell me about your projects",
  "What experience do you have?",
  "How can I contact you?"
];

const ChatWidget: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: "Hi! I'm the Portfolio Assistant. Ask me about skills, projects, or experience!",
      timestamp: new Date()
    }
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const generateResponse = (userInput: string): string => {
    const text = userInput.toLowerCase();

    if (text.includes('skill')) {
      return "I specialize in React, TypeScript, Node.js, Firebase, Redux, and Tailwind CSS.";
    }

    if (text.includes('project')) {
      return "Projects include Limpopo Guesthouse Website, Plumbing Services Website, Sleeqhouse Carpentry Website, and mLab applications.";
    }

    if (text.includes('experience')) {
      return "I worked as a Junior Developer at mLab building full-stack web and mobile applications.";
    }

    if (text.includes('contact')) {
      return "You can contact me via the contact section on this portfolio.";
    }

    return "You can ask me about skills, projects, experience, or contact details.";
  };

  const sendMessage = (text: string) => {
    if (isTyping) return;

    const userMsg: Message = {
      role: 'user',
      text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateResponse(text);

      setMessages(prev => [
        ...prev,
        {
          role: 'model',
          text: response,
          timestamp: new Date()
        }
      ]);

      setIsTyping(false);
    }, 600);
  };

  return (
    <div className="flex flex-col h-full bg-slate-800/20 rounded-2xl border border-slate-700/50 overflow-hidden">

      {/* Header */}
      <div className="p-4 border-b border-slate-700/50 bg-slate-800/40">
        <h2 className="text-sm font-bold">Portfolio Assistant</h2>
        <p className="text-[10px] text-slate-400">Quick Chat</p>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4">

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm ${
                msg.role === 'user'
                  ? 'bg-indigo-600 text-white rounded-br-none'
                  : 'bg-slate-700/80 text-slate-200 rounded-bl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {/* Quick Reply Buttons (Only show at start or after model message) */}
        {!isTyping && (
          <div className="flex flex-wrap gap-2 mt-2">
            {quickReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => sendMessage(reply)}
                className="text-xs px-3 py-1.5 bg-slate-700 hover:bg-indigo-600 transition rounded-full text-slate-200"
              >
                {reply}
              </button>
            ))}
          </div>
        )}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-700/80 px-4 py-2 rounded-2xl text-sm">
              Typing...
            </div>
          </div>
        )}

      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-700/50 bg-slate-800/40">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
            placeholder="Ask something..."
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 pr-12"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={isTyping || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-indigo-400 disabled:text-slate-600"
          >
            ➤
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWidget;