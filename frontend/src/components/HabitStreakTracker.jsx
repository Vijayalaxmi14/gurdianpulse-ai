import React from 'react';
import { motion } from 'framer-motion';

const HabitStreakTracker = ({ streaks }) => {
  const habits = [
    { type: 'sleep', label: 'Sleep Streak', icon: '🌙', color: 'cyan' },
    { type: 'screen', label: 'Screen Control', icon: '📱', color: 'teal' },
    { type: 'mood', label: 'Positive Mood', icon: '😊', color: 'emerald' },
    { type: 'activity', label: 'Active Days', icon: '🏃', color: 'indigo' }
  ];

  const getBadge = (count) => {
    if (count >= 30) return { name: 'Health Champion 🥇', color: 'text-yellow-400' };
    if (count >= 14) return { name: 'Habit Builder ⭐', color: 'text-purple-400' };
    if (count >= 7) return { name: 'One Week Warrior 🏆', color: 'text-blue-400' };
    if (count >= 3) return { name: 'Good Start 🌱', color: 'text-emerald-400' };
    return null;
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-xl border border-indigo-500/30 p-8 rounded-3xl">
      <h3 className="text-xl font-bold text-white mb-8">Habit Streaks</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {habits.map((habit) => {
          const streakData = streaks?.find(s => s.habitType === habit.type) || { currentStreak: 0 };
          const badge = getBadge(streakData.currentStreak);
          
          return (
            <motion.div 
              key={habit.type}
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 relative overflow-hidden group"
            >
              <div className="flex justify-between items-start relative z-10">
                <div className="flex items-center gap-4">
                  <div className="text-3xl p-3 rounded-2xl bg-slate-900/80">{habit.icon}</div>
                  <div>
                    <h4 className="text-slate-400 font-medium">{habit.label}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-2xl font-bold text-white">🔥 {streakData.currentStreak}</span>
                      <span className="text-slate-500 text-sm">DAYS</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {badge && (
                <div className={`mt-4 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-700 inline-block text-xs font-bold uppercase tracking-wider ${badge.color}`}>
                  {badge.name}
                </div>
              )}

              <div className={`absolute top-0 right-0 w-24 h-24 bg-${habit.color}-500/5 rounded-full -mr-8 -mt-8 blur-2xl group-hover:bg-${habit.color}-500/10 transition-colors`}></div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default HabitStreakTracker;
