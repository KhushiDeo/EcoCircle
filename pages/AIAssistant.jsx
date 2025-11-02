import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Send, Bot, User, Lightbulb, Recycle, Leaf, Wrench, LoaderCircle } from 'lucide-react';
import { useLocationContext } from '../context/LocationContext';
import { supabase } from '../supabaseClient';

const AIAssistant = () => {
  const { selectedLocation } = useLocationContext();
  const locationString = [selectedLocation.city, selectedLocation.state].filter(Boolean).join(', ') || 'India';
  const city = selectedLocation.city || 'your city';

  const [messages, setMessages] = useState([
    {
      type: 'bot',
      content: `Hello! I'm your AI sustainability assistant. I can help you find used goods, repair services, and recycling options specific to ${locationString}. How can I help you today?`
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const suggestions = [
    {
      icon: Recycle,
      text: 'How do I recycle e-waste in my city?',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Wrench,
      text: 'Find a phone repair shop near me',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Leaf,
      text: 'Tips to reduce household waste',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Lightbulb,
      text: 'How to sell scrap metal to manufacturers?',
      color: 'from-purple-500 to-indigo-500'
    }
  ];

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { type: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('ask-ai', {
        body: { query: input, location: locationString },
      });

      if (error) {
        throw new Error(error.message);
      }
      
      const botResponse = { type: 'bot', content: data.response };
      setMessages(prev => [...prev, botResponse]);

    } catch (error) {
      const errorResponse = { type: 'bot', content: `Sorry, I encountered an error. Please ensure your API key is configured correctly. Error: ${error.message}` };
      setMessages(prev => [...prev, errorResponse]);
    }

    setIsLoading(false);
  };

  const handleSuggestionClick = (text) => {
    setInput(text);
  };

  return (
    <div className="min-h-screen py-8 lg:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center space-x-2 bg-purple-100 px-4 py-2 rounded-full mb-4">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <span className="text-sm font-semibold text-purple-800">AI-Powered</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Your Ecosystem Assistant
          </h1>
          <p className="text-lg text-gray-600">
            Get personalized advice for {locationString}
          </p>
        </motion.div>

        {messages.length === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <p className="text-center text-gray-600 mb-6 font-medium">
              Popular questions to get started:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {suggestions.map((suggestion, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => handleSuggestionClick(suggestion.text)}
                  className={`flex items-center space-x-3 p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-left group`}
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${suggestion.color} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <suggestion.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-medium text-gray-900 group-hover:text-green-600 transition-colors">
                    {suggestion.text}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-3 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === 'user' 
                      ? 'bg-gradient-to-br from-green-500 to-teal-500' 
                      : 'bg-gradient-to-br from-purple-500 to-indigo-500'
                  }`}>
                    {message.type === 'user' ? (
                      <User className="w-5 h-5 text-white" />
                    ) : (
                      <Bot className="w-5 h-5 text-white" />
                    )}
                  </div>
                  <div className={`rounded-2xl p-4 ${
                    message.type === 'user'
                      ? 'bg-gradient-to-br from-green-500 to-teal-500 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}>
                    <p className="text-sm md:text-base whitespace-pre-line leading-relaxed">
                      {message.content}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
             {isLoading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="flex items-start space-x-3 max-w-[80%]">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-purple-500 to-indigo-500">
                    <LoaderCircle className="w-5 h-5 text-white animate-spin" />
                  </div>
                  <div className="rounded-2xl p-4 bg-gray-100 text-gray-900">
                    <p className="text-sm md:text-base">Thinking...</p>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-gray-200 p-4 bg-gray-50">
            <div className="flex space-x-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={`Ask about goods, services, materials in ${city}...`}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className={`gradient-primary text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
                  !input.trim() || isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-xl'
                }`}
              >
                <Send className="w-5 h-5" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
