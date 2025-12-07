import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import { ChatMessage } from '../types';
import { createChatSession } from '../services/geminiService';

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Namaste! I am GramSahayak. How can I help you today? You can ask about certificates, schemes, or how to file a complaint.",
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Use a ref to persist the chat session across renders, but not re-create it unless needed
  const chatSessionRef = useRef(createChatSession());
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputText,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const result = await chatSessionRef.current.sendMessage(userMsg.text);
      const responseText = result.response.text();
      
      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: responseText,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      console.error("Chat Error", error);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: "Sorry, I am having trouble connecting to the server. Please try again.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-orange-600 p-4 text-white">
            <h3 className="font-semibold flex items-center">
                <Bot className="mr-2" size={20} /> Gram Sahayak AI Assistant
            </h3>
            <p className="text-xs text-orange-100 opacity-80">Powered by Gemini 2.5 Flash</p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                            msg.sender === 'user' ? 'bg-orange-100 text-orange-600 ml-2' : 'bg-blue-100 text-blue-600 mr-2'
                        }`}>
                            {msg.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
                        </div>
                        <div className={`p-3 rounded-lg shadow-sm text-sm whitespace-pre-wrap leading-relaxed ${
                            msg.sender === 'user' 
                            ? 'bg-orange-600 text-white rounded-tr-none' 
                            : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                        }`}>
                            {msg.text}
                        </div>
                    </div>
                </div>
            ))}
            {isLoading && (
                <div className="flex justify-start">
                     <div className="flex flex-row items-center bg-white p-3 rounded-lg border border-slate-100 ml-10">
                        <Loader2 size={16} className="animate-spin text-orange-600 mr-2" />
                        <span className="text-xs text-slate-500">Thinking...</span>
                     </div>
                </div>
            )}
            <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-white border-t border-slate-200">
            <div className="flex items-center space-x-2">
                <input
                    type="text"
                    className="flex-1 p-3 border border-slate-300 rounded-full focus:ring-2 focus:ring-orange-500 focus:outline-none focus:border-transparent text-sm"
                    placeholder="Type your message in Hindi or English..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    disabled={isLoading}
                />
                <button 
                    onClick={handleSend}
                    disabled={isLoading || !inputText.trim()}
                    className="p-3 bg-orange-600 text-white rounded-full hover:bg-orange-700 disabled:opacity-50 transition-colors shadow-sm"
                >
                    <Send size={18} />
                </button>
            </div>
        </div>
    </div>
  );
};

export default Chatbot;
