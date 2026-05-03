import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import InputForm from '../components/InputForm';
import ScoreCard from '../components/ScoreCard';
import AlertBanner from '../components/AlertBanner';
import TrendChart from '../components/TrendChart';
import SuggestionCard from '../components/SuggestionCard';
import MoodHeatmap from '../components/MoodHeatmap';
import HabitStreakTracker from '../components/HabitStreakTracker';
import BurnoutPredictor from '../components/BurnoutPredictor';
import SleepCoach from '../components/SleepCoach';
import PeerInsights from '../components/PeerInsights';
import ChildChatbot from '../components/ChildChatbot';
import ParentChildChat from '../components/ParentChildChat';

const ChildDashboard = () => {
  const [history, setHistory] = useState([]);
  const [currentData, setCurrentData] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [streaks, setStreaks] = useState([]);
  const [user, setUser] = useState(null);
  const [parent, setParent] = useState(null);
  const [showInputForm, setShowInputForm] = useState(false);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);
    fetchDashboardData(userData.id);
  }, []);

  const fetchDashboardData = async (userId) => {
    try {
      const historyRes = await axios.get(`http://127.0.0.1:8000/api/dashboard/child/${userId}`);
      const alertsRes = await axios.get(`http://127.0.0.1:8000/api/alerts/${userId}`);
      const streaksRes = await axios.get(`http://127.0.0.1:8000/api/streaks/${userId}`);
      const parentRes = await axios.get(`http://127.0.0.1:8000/api/children/parent/${userId}`);
      
      setHistory(historyRes.data);
      setAlerts(alertsRes.data.filter(a => !a.isRead));
      setStreaks(streaksRes.data);
      setParent(parentRes.data);
      
      if (historyRes.data.length > 0) {
        setCurrentData(historyRes.data[0]);
      }
    } catch (err) {
      console.error("Error fetching dashboard data", err);
    }
  };

  const handleNewData = (data) => {
    setCurrentData(data);
    setHistory([data, ...history]);
    setShowInputForm(false);
    // Refresh alerts
    fetchDashboardData(user.id);
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white p-8">
      <AlertBanner alerts={alerts} />
      
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-black mb-2">Hey {user?.name}, how are you? 👋</h1>
            <p className="text-slate-400 font-medium">Your daily health pulse is ready for review.</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 bg-slate-900/80 border border-white/10 p-2 rounded-2xl">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
                {history.length}d
              </div>
              <div className="pr-4">
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest">Active Days</p>
                <p className="text-sm font-bold text-white">Continuous tracking</p>
              </div>
            </div>
            
            <button 
              onClick={() => {
                localStorage.clear();
                window.location.href = '/';
              }}
              className="bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/30 px-6 py-3 rounded-2xl font-bold transition-all"
            >
              Logout
            </button>
          </div>
        </div>

        {(!currentData || new Date(currentData.date).toDateString() !== new Date().toDateString() || showInputForm) ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              {currentData && (
                <button 
                  onClick={() => setShowInputForm(false)}
                  className="text-cyan-400 font-bold flex items-center gap-2 hover:text-cyan-300 transition-colors"
                >
                  ← Back to Dashboard
                </button>
              )}
              <InputForm onDataSubmit={handleNewData} />
            </div>
            <div className="lg:col-span-1 space-y-8">
              <ChildChatbot />
              {!parent && (
                <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 p-8 rounded-[32px] text-center">
                  <p className="text-slate-500 text-sm mb-4">Ask your parent to link your account using your email: <span className="text-cyan-400 font-bold">{user?.email}</span> to start chatting!</p>
                  <button 
                    onClick={async () => {
                      try {
                        await axios.post('http://127.0.0.1:8000/api/auth/link-child', {
                          parentId: "69f6339179fd4e9917048341", // Default demo parent ID if it exists, or we can just tell them how to do it.
                          childEmail: user.email
                        });
                        window.location.reload();
                      } catch(e) {
                        alert("Please link from the Parent Dashboard first!");
                      }
                    }}
                    className="text-[10px] bg-cyan-500/10 text-cyan-400 px-4 py-2 rounded-xl border border-cyan-500/20 hover:bg-cyan-500/20 transition-all font-black"
                  >
                    🚀 MAGIC LINK (FOR DEMO)
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-12">
            {/* Quick Action */}
            <div className="flex justify-end">
              <button 
                onClick={() => setShowInputForm(true)}
                className="bg-cyan-500 hover:bg-cyan-400 text-white font-black px-8 py-4 rounded-2xl shadow-xl shadow-cyan-500/20 transition-all active:scale-95"
              >
                + Log New Health Session
              </button>
            </div>

            {/* Main Results Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <ScoreCard score={currentData.immuneScore} risk={currentData.anxietyRisk} />
              <div className="lg:col-span-2">
                <SuggestionCard suggestions={currentData.suggestions} />
              </div>
            </div>

            {/* AI Predictions */}
            <BurnoutPredictor riskData={{ 
              burnoutRisk: currentData.burnoutRisk, 
              daysToRisk: 2, 
              confidence: 78 
              }} />

            {/* Health Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <TrendChart data={history} />
              <MoodHeatmap data={history} />
            </div>

            {/* Lifestyle Coaching Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <HabitStreakTracker streaks={streaks} />
              </div>
              <SleepCoach insights={{ 
                recommendations: [
                  "Your optimal sleep duration seems to be 8.5 hours.",
                  "You slept less on days with high screen time.",
                  "Avoid screens 1hr before bed",
                  "Keep your room cool and dark"
                ],
                consistency: "Consistent 🌟"
              }} />
            </div>

            {/* Peer Comparisons */}
            <PeerInsights userStats={{
              sleep: currentData.sleepHours,
              screen: currentData.screenTime,
              moodScore: currentData.immuneScore
            }} />

            {/* Health Companion & Parent Chat */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <ChildChatbot />
            </div>
          </div>
        )}
      </div>
      <ParentChildChat 
        userId={user?.id}
        otherId={parent?._id}
        otherName={parent?.name || 'Parent'}
        userRole="child"
      />
    </div>
  );
};

export default ChildDashboard;
