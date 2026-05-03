import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ChildChatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi there! I'm your friendly health companion. How are you feeling today? 😊",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef();

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const generateBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    // Analyze message for keywords and generate appropriate response
    if (message.includes('tired') || message.includes('sleep') || message.includes('exhausted')) {
      return "I'm sorry you're feeling tired 😔. It sounds like you need some rest. Try going to bed a bit earlier tonight, even just 30 minutes can make a big difference. Maybe read a book or listen to calming music before sleep?";
    }

    if (message.includes('stressed') || message.includes('anxious') || message.includes('worried')) {
      return "I understand feeling stressed can be really tough 😔. Take a deep breath with me - inhale for 4 counts, hold for 4, exhale for 4. Even a short break from your worries can help. What usually helps you feel calmer?";
    }

    if (message.includes('sad') || message.includes('unhappy') || message.includes('down')) {
      return "I'm here for you, and it's okay to feel sad sometimes 😔. You matter, and your feelings are important. Try doing something you enjoy today, even if it's just for a few minutes. Maybe call a friend or go for a walk?";
    }

    if (message.includes('angry') || message.includes('mad') || message.includes('frustrated')) {
      return "Feeling angry is completely normal, and it's okay to feel that way 😔. When you're ready, try some deep breaths or go for a quick walk to let off steam. Remember, tomorrow is a new day!";
    }

    if (message.includes('screen') || message.includes('phone') || message.includes('social media')) {
      return "I hear you about screen time! 😊 It can be hard to put down, but even small breaks help. Try the 20-20-20 rule: every 20 minutes, look at something 20 feet away for 20 seconds. Your eyes will thank you!";
    }

    if (message.includes('exercise') || message.includes('active') || message.includes('sport')) {
      return "That's great that you're thinking about being active! 🌟 Even a 10-minute walk or dance party in your room can boost your mood. What kind of movement do you enjoy most?";
    }

    if (message.includes('eat') || message.includes('food') || message.includes('hungry')) {
      return "Good job thinking about your nutrition! 😊 Try having some fruits, vegetables, or nuts as a snack. Eating healthy foods gives you energy for the day. What did you have for breakfast?";
    }

    if (message.includes('friend') || message.includes('alone') || message.includes('lonely')) {
      return "Friends are so important for feeling good 😊. It's okay to reach out when you need someone to talk to. Maybe send a quick message to someone you care about? You're not alone!";
    }

    if (message.includes('school') || message.includes('homework') || message.includes('study')) {
      return "School work can be challenging sometimes 😊. Try breaking it into smaller tasks and taking short breaks. You've got this! Maybe reward yourself after finishing a section?";
    }

    if (message.includes('good') || message.includes('great') || message.includes('happy') || message.includes('awesome')) {
      return "I'm so glad to hear you're feeling good! 🌟 That's wonderful! Keep doing what makes you happy. What made you smile today?";
    }

    if (message.includes('okay') || message.includes('fine') || message.includes('alright')) {
      return "It's good to check in with how you're feeling 😊. If there's anything on your mind, I'm here to listen. Sometimes sharing can help us feel better.";
    }

    // Default empathetic response
    return "Thank you for sharing that with me 😊. I'm here to listen and support you. Remember, it's okay to have different feelings, and you're doing your best. What would help you feel a little better right now?";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Generate bot response after a short delay
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        text: generateBotResponse(input),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-900/50 backdrop-blur-xl border border-cyan-500/30 rounded-3xl overflow-hidden shadow-2xl h-[500px] flex flex-col"
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/80">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center text-white font-bold">
            🤖
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">Health Companion</h3>
            <p className="text-xs text-slate-400">Your friendly support buddy</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] p-3 rounded-2xl ${
                msg.sender === 'user'
                  ? 'bg-cyan-600 text-white rounded-tr-none'
                  : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
              }`}>
                <p className="text-sm">{msg.text}</p>
                <p className="text-[10px] mt-1 opacity-50">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        <div ref={scrollRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-slate-900/80 border-t border-slate-800">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Share how you're feeling..."
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors"
          />
          <button
            onClick={sendMessage}
            className="px-4 py-2 rounded-xl bg-cyan-600 text-white hover:bg-cyan-500 transition-colors text-sm font-medium"
          >
            Send
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ChildChatbot;