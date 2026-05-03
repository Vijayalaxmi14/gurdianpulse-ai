import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const ParentChatbot = ({ childId, childName }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: `Hello! I'm your health assistant for ${childName}. I can help you understand their health data and provide insights. What would you like to know?`,
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [childData, setChildData] = useState(null);
  const scrollRef = useRef();

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    // Fetch child data when component mounts
    fetchChildData();
  }, [childId]);

  const fetchChildData = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/dashboard/child/${childId}`);
      if (response.data.length > 0) {
        setChildData(response.data[0]); // Most recent data
      }
    } catch (error) {
      console.error('Error fetching child data:', error);
    }
  };

  const generateBotResponse = (userMessage) => {
    if (!childData) {
      return "I'm still loading your child's health data. Please try again in a moment.";
    }

    const message = userMessage.toLowerCase();

    // Analyze message for keywords and generate appropriate response
    if (message.includes('risk') || message.includes('high risk') || message.includes('danger')) {
      const riskLevel = childData.anxietyRisk > 70 ? 'high' : childData.anxietyRisk > 40 ? 'moderate' : 'low';
      return `Your child's current risk level is ${riskLevel} (${childData.anxietyRisk}/100). This is mainly due to ${childData.sleepHours < 7 ? 'reduced sleep' : ''} ${childData.screenTime > 4 ? 'increased screen time' : ''} ${childData.immuneScore < 60 ? 'and recent negative mood patterns' : ''}. Encouraging better sleep habits and limiting screen exposure can significantly improve their condition.`;
    }

    if (message.includes('sleep') || message.includes('bedtime') || message.includes('rest')) {
      return `Your child slept ${childData.sleepHours} hours last night. The recommended amount for their age is 8-10 hours. ${childData.sleepHours < 7 ? 'They seem to be getting less sleep than ideal. Consider establishing a consistent bedtime routine and reducing screen time before bed.' : 'Their sleep duration looks good! Keep up the consistent routine.'}`;
    }

    if (message.includes('screen') || message.includes('phone') || message.includes('device')) {
      return `Your child spent ${childData.screenTime} hours on screens yesterday. The recommended limit is 2 hours per day for better mental health. ${childData.screenTime > 3 ? 'This is higher than recommended and may be contributing to stress. Try setting screen time limits and encouraging other activities.' : 'Their screen time is within reasonable limits. Great job monitoring this!'}`;
    }

    if (message.includes('mood') || message.includes('feeling') || message.includes('happy')) {
      const moodScore = childData.immuneScore;
      return `Your child's current mood score is ${moodScore}/100. ${moodScore > 80 ? 'They seem to be in a good mood overall!' : moodScore > 60 ? 'Their mood is moderate. Keep encouraging positive activities.' : 'Their mood appears low. Consider talking to them about how they\'re feeling and offering support.'}`;
    }

    if (message.includes('score') || message.includes('immune') || message.includes('health')) {
      return `Your child's overall health score is ${childData.immuneScore}/100. This comprehensive score considers sleep quality, screen time, mood patterns, and activity levels. ${childData.immuneScore > 80 ? 'Excellent score! They\'re doing great.' : childData.immuneScore > 60 ? 'Good progress. Small improvements in daily habits can boost this further.' : 'There\'s room for improvement. Focus on better sleep and reduced screen time.'}`;
    }

    if (message.includes('burnout') || message.includes('stress') || message.includes('overwhelmed')) {
      return `Based on the data, your child's burnout risk is ${childData.burnoutRisk}%. ${childData.burnoutRisk > 70 ? 'This indicates high risk. Immediate action needed: reduce workload, ensure adequate rest, and encourage stress-relief activities.' : childData.burnoutRisk > 40 ? 'Moderate risk detected. Monitor closely and consider implementing more breaks and relaxation time.' : 'Low burnout risk. Continue supporting healthy habits.'}`;
    }

    if (message.includes('trend') || message.includes('progress') || message.includes('getting better')) {
      return "To see trends and progress over time, I recommend checking the trend chart in their dashboard. It shows how their sleep, screen time, and mood have changed over the past weeks. Consistent improvements in these areas lead to better overall health.";
    }

    if (message.includes('suggestion') || message.includes('recommend') || message.includes('help')) {
      const suggestions = childData.suggestions || [];
      if (suggestions.length > 0) {
        return `Here are some personalized suggestions for your child: ${suggestions.join('. ')}. These are based on their recent health data and can help improve their well-being.`;
      } else {
        return "Based on their current data, focus on maintaining consistent sleep schedules, limiting screen time, and encouraging physical activity. Regular check-ins and open communication are also very helpful.";
      }
    }

    if (message.includes('alert') || message.includes('warning') || message.includes('concern')) {
      return "I don't have access to current alerts, but you can check the alert banner at the top of their dashboard. It will show any immediate concerns that need attention, such as very low sleep or high screen time.";
    }

    // Default response
    return "I'm here to help you understand your child's health data. You can ask me about their risk levels, sleep patterns, screen time, mood, or general health scores. What specific aspect would you like to know more about?";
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
            🩺
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">Health Assistant</h3>
            <p className="text-xs text-slate-400">Insights about {childName}'s health</p>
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
            placeholder="Ask about your child's health..."
            className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-cyan-500 transition-colors"
          />
          <button
            onClick={sendMessage}
            className="px-4 py-2 rounded-xl bg-cyan-600 text-white hover:bg-cyan-500 transition-colors text-sm font-medium"
          >
            Ask
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ParentChatbot;