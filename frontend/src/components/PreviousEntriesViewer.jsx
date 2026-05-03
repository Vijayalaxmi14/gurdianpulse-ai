import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const PreviousEntriesViewer = ({ userId }) => {
  const [entries, setEntries] = useState([]);
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEntries();
  }, [userId]);

  const fetchEntries = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/data/${userId}`);
      setEntries(response.data.slice(0, 10)); // Show last 10 entries
      setLoading(false);
    } catch (error) {
      console.error('Error fetching entries:', error);
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'HIGH': return 'text-red-500 bg-red-500/10';
      case 'MEDIUM': return 'text-yellow-500 bg-yellow-500/10';
      case 'LOW': return 'text-green-500 bg-green-500/10';
      default: return 'text-slate-400 bg-slate-500/10';
    }
  };

  const getMoodEmoji = (mood) => {
    const moodMap = {
      happy: '😊',
      neutral: '😐',
      sad: '😔',
      angry: '😠'
    };
    return moodMap[mood] || '😊';
  };

  if (loading) {
    return (
      <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-2 border-cyan-500 border-t-transparent mx-auto"></div>
        <p className="text-slate-400 text-xs mt-4">Loading your history...</p>
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 text-center">
        <p className="text-slate-400">No previous entries yet. Start tracking today! 📊</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-3xl overflow-hidden">
        <div className="px-6 py-4 bg-slate-900/80 border-b border-slate-800">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            📋 Previous Entries
            <span className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded-full ml-auto">
              {entries.length} entries
            </span>
          </h3>
        </div>

        <div className="divide-y divide-slate-800 max-h-[600px] overflow-y-auto">
          {entries.map((entry, idx) => (
            <motion.div
              key={entry._id || idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => setSelectedEntry(selectedEntry === idx ? null : idx)}
              className="p-4 hover:bg-slate-800/50 cursor-pointer transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="text-3xl">{getMoodEmoji(entry.mood)}</div>
                  <div>
                    <p className="font-bold text-white">{formatDate(entry.date)}</p>
                    <p className="text-xs text-slate-400">
                      💤 {entry.sleepHours}h | 📱 {entry.screenTime}h | 📚 {entry.studyHours}h
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-lg font-bold text-cyan-400">{entry.immuneScore}</p>
                    <p className={`text-xs font-bold px-2 py-1 rounded ${getRiskColor(entry.anxietyRisk)}`}>
                      {entry.anxietyRisk}
                    </p>
                  </div>
                  <svg 
                    className={`w-4 h-4 text-slate-400 transform transition-transform ${selectedEntry === idx ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              </div>

              {/* Expanded Details */}
              <AnimatePresence>
                {selectedEntry === idx && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 pt-4 border-t border-slate-700 space-y-3"
                  >
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-slate-400 text-xs uppercase">Sleep Quality</p>
                        <p className="text-white font-bold">{entry.sleepQuality}/10</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-xs uppercase">Stress Level</p>
                        <p className="text-white font-bold">{entry.stressLevel}/10</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-xs uppercase">Activity Level</p>
                        <p className="text-white font-bold capitalize">{entry.activityLevel}</p>
                      </div>
                      <div>
                        <p className="text-slate-400 text-xs uppercase">Burnout Risk</p>
                        <p className={`font-bold ${getRiskColor(entry.burnoutRisk)}`}>
                          {entry.burnoutRisk}
                        </p>
                      </div>
                    </div>

                    {entry.suggestions && entry.suggestions.length > 0 && (
                      <div>
                        <p className="text-slate-400 text-xs uppercase mb-2">Suggestions</p>
                        <div className="space-y-2">
                          {entry.suggestions.slice(0, 3).map((suggestion, idx) => (
                            <p key={idx} className="text-sm text-cyan-300 flex items-start gap-2">
                              <span className="text-cyan-500 mt-1">✓</span>
                              {suggestion}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {entry.journalText && (
                      <div>
                        <p className="text-slate-400 text-xs uppercase mb-2">Journal Entry</p>
                        <p className="text-sm text-slate-300 bg-slate-800/50 p-2 rounded">
                          "{entry.journalText}"
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={fetchEntries}
          className="text-xs text-cyan-400 hover:text-cyan-300 font-bold uppercase tracking-widest"
        >
          ↻ Refresh History
        </button>
      </div>
    </motion.div>
  );
};

export default PreviousEntriesViewer;