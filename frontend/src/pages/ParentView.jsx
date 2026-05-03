import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import ScoreCard from '../components/ScoreCard';
import TrendChart from '../components/TrendChart';
import AlertBanner from '../components/AlertBanner';
import ParentChildChat from '../components/ParentChildChat';
import ScorePassport from '../components/ScorePassport';
import DoctorReport from '../components/DoctorReport';
import EmergencyModal from '../components/EmergencyModal';
import ParentChatbot from '../components/ParentChatbot';

const ParentView = () => {
  const [childData, setChildData] = useState(null);
  const [history, setHistory] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [user, setUser] = useState(null);
  const [childEmail, setChildEmail] = useState('');
  const [isLinking, setIsLinking] = useState(false);
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    setUser(userData);
    if (userData) {
      fetchParentDashboardData(userData.id);
      
      // Auto-refresh every 10 seconds for the demo
      const interval = setInterval(() => {
        fetchParentDashboardData(userData.id);
      }, 10000);
      return () => clearInterval(interval);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchParentDashboardData = async (parentId) => {
    try {
      const res = await axios.get(`http://127.0.0.1:8000/api/dashboard/parent/${parentId}`);
      
      if (res.data && res.data.childName) {
        setChildData(res.data);
        setHistory(res.data.history || []);
        
        if (res.data.history && res.data.history.length > 0) {
          const alertsRes = await axios.get(`http://127.0.0.1:8000/api/alerts/${res.data.history[0].userId}`);
          setAlerts(alertsRes.data);
        }
      }
    } catch (err) {
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLinkChild = async (e) => {
    e.preventDefault();
    setIsLinking(true);
    try {
      await axios.post('http://127.0.0.1:8000/api/auth/link-child', {
        parentId: user.id,
        childEmail: childEmail
      });
      alert("Success! Account linked. Generating your child's AI Health Pulse...");
      window.location.reload();
    } catch (err) {
      alert(err.response?.data?.message || "Linking failed. Is the email correct?");
    } finally {
      setIsLinking(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-cyan-500 font-bold uppercase tracking-widest text-xs">Accessing GuardianPulse Core...</p>
        </div>
      </div>
    );
  }

  const hasData = childData && history.length > 0;
  const currentRisk = history[0]?.burnoutRisk || 'LOW';
  const isHighRisk = currentRisk === 'HIGH' || currentRisk === 'CRITICAL';

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white p-8">
      <AlertBanner alerts={alerts.filter(a => !a.isRead)} />
      
      <EmergencyModal 
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
        childName={childData?.childName || 'Child'}
        currentRisk={currentRisk}
        currentScore={history[0]?.immuneScore || 0}
      />

      <div className="max-w-7xl mx-auto space-y-12">
        <header className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Guardian Dashboard</h1>
            <p className="text-slate-500 font-medium">Monitoring health pulse for <span className="text-cyan-400 font-bold">{childData?.childName || 'unlinked profile'}</span></p>
          </div>
          <div className="flex gap-4">
            <motion.button 
              onClick={() => setIsEmergencyModalOpen(true)}
              animate={isHighRisk ? {
                boxShadow: ["0 0 0px rgba(244,63,94,0)", "0 0 20px rgba(244,63,94,0.6)", "0 0 0px rgba(244,63,94,0)"],
                scale: [1, 1.05, 1]
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
              className={`px-6 py-3 rounded-xl border font-bold flex items-center gap-2 transition-all ${
                isHighRisk 
                  ? 'bg-rose-500 text-white border-rose-400 shadow-lg' 
                  : 'bg-rose-500/10 text-rose-500 border-rose-500/20 hover:bg-rose-500/20'
              }`}
            >
              <div className={`w-2 h-2 rounded-full ${isHighRisk ? 'bg-white animate-ping' : 'bg-rose-500'}`}></div>
              Emergency Support
            </motion.button>
            <button 
              onClick={() => { localStorage.clear(); window.location.href = '/'; }}
              className="bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/30 px-6 py-3 rounded-xl font-bold transition-all"
            >
              Logout
            </button>
          </div>
        </header>

        {childData ? (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {hasData ? (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-1">
                    <ScoreCard score={history[0].immuneScore} risk={history[0].anxietyRisk} />
                  </div>
                  <div className="lg:col-span-2">
                    <ScorePassport summary={{
                      grade: history[0].immuneScore > 80 ? 'A' : history[0].immuneScore > 60 ? 'B' : 'C',
                      weekStart: new Date(),
                      topSuggestion: history[0].suggestions[0] || 'Maintain healthy sleep cycles'
                    }} />
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    <TrendChart data={history} />
                    <DoctorReport childName={childData.childName} data={history} />
                  </div>
                <div className="lg:col-span-1 space-y-8">
                  <ParentChatbot 
                    childId={history[0]?.userId}
                    childName={childData.childName}
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 p-20 rounded-[40px] text-center shadow-2xl h-full flex flex-col justify-center">
                  <div className="text-6xl mb-8">⏳</div>
                  <h3 className="text-2xl font-black mb-4">Awaiting Child Data</h3>
                  <p className="text-slate-500 max-w-md mx-auto">Connection successful! Dashboard analytics will activate once your child submits their first health pulse entry.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
          <div className="max-w-2xl mx-auto bg-slate-900/50 backdrop-blur-xl border border-white/5 p-12 rounded-[40px] text-center shadow-2xl animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-cyan-500/10 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-8 shadow-inner">🔭</div>
            <h3 className="text-3xl font-black mb-4">Connect to your Child</h3>
            <p className="text-slate-500 mb-10 font-medium">Link your child's account to unlock real-time health trends, AI-driven burnout predictions, and printable medical reports.</p>
            
            <form onSubmit={handleLinkChild} className="space-y-4">
              <input 
                type="email" 
                placeholder="Child's registered email (e.g. Rani@gmail.com)"
                value={childEmail}
                onChange={(e) => setChildEmail(e.target.value)}
                required
                className="w-full bg-slate-800/40 border border-slate-700 p-5 rounded-2xl text-white outline-none focus:border-cyan-500 transition-all font-bold placeholder:text-slate-600 focus:bg-slate-800/60"
              />
              <div className="grid grid-cols-3 gap-3">
                <button 
                  type="button"
                  onClick={() => setChildEmail('child@demo.com')}
                  className="bg-slate-800/80 hover:bg-slate-700 text-slate-300 font-bold py-4 rounded-2xl transition-all border border-white/5 text-[10px] uppercase"
                >
                  Demo
                </button>
                <button 
                  type="button"
                  onClick={() => setChildEmail('sahasra@gmail.com')}
                  className="bg-slate-800/80 hover:bg-slate-700 text-slate-300 font-bold py-4 rounded-2xl transition-all border border-white/5 text-[10px] uppercase"
                >
                  Sahasra
                </button>
                <button 
                  type="submit" 
                  disabled={isLinking}
                  className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-cyan-500/20 disabled:opacity-50 text-xs"
                >
                  {isLinking ? '...' : 'LINK ✅'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
      <ParentChildChat 
        userId={user?.id} 
        otherId={childData?.childId} 
        otherName={childData?.childName || 'Child'}
        userRole="parent"
      />
    </div>
  );
};

export default ParentView;
