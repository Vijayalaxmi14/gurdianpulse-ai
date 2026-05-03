import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ScorePassport = ({ summary }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const getGradeColor = (grade) => {
    switch (grade) {
      case 'A': return 'text-emerald-400';
      case 'B': return 'text-cyan-400';
      case 'C': return 'text-amber-400';
      case 'D': return 'text-rose-500';
      default: return 'text-white';
    }
  };

  return (
    <div className="perspective-1000 w-full h-[400px] cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
      <motion.div 
        className="relative w-full h-full duration-700 preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        {/* Front Side */}
        <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl border-2 border-cyan-500/30 p-8 flex flex-col items-center justify-center shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <div className="w-12 h-12 border-4 border-cyan-500/20 rounded-full flex items-center justify-center">
              <span className="text-cyan-500 font-bold">GP</span>
            </div>
          </div>
          
          <motion.div 
            animate={{ scale: [1, 1.1, 1] }} 
            transition={{ repeat: Infinity, duration: 4 }}
            className="text-8xl mb-4"
          >
            🌟
          </motion.div>
          
          <h3 className="text-3xl font-black text-white mb-2 uppercase tracking-tighter">Weekly Health Passport</h3>
          <p className="text-slate-400 font-medium">Click to reveal {summary?.weekStart ? new Date(summary.weekStart).toLocaleDateString() : 'this week\'s'} results</p>
          
          <div className="mt-8 px-6 py-2 rounded-full bg-cyan-500 text-slate-900 font-black text-sm uppercase tracking-widest">
            Tap to Flip
          </div>
          
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl"></div>
        </div>

        {/* Back Side */}
        <div className="absolute w-full h-full backface-hidden bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl border-2 border-teal-500/30 p-8 shadow-2xl rotate-y-180 flex flex-col">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h4 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Overall Grade</h4>
              <span className={`text-6xl font-black ${getGradeColor(summary?.grade || 'A')}`}>
                {summary?.grade || 'A'}
              </span>
            </div>
            <div className="text-right">
              <span className="text-emerald-400 text-sm font-bold">↑ 12 points better</span>
              <p className="text-slate-500 text-xs mt-1">THAN LAST WEEK</p>
            </div>
          </div>

          <div className="space-y-4 flex-1">
            {[
              { label: 'Sleep Score', grade: 'A', color: 'bg-emerald-500' },
              { label: 'Screen Discipline', grade: 'C', color: 'bg-amber-500' },
              { label: 'Mood Stability', grade: 'B', color: 'bg-cyan-500' },
              { label: 'Activity Level', grade: 'A', color: 'bg-emerald-500' }
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between items-center p-3 rounded-xl bg-slate-800/50 border border-slate-700">
                <span className="text-slate-300 font-medium">{item.label}</span>
                <span className={`font-black ${getGradeColor(item.grade)}`}>{item.grade}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-center">
            <p className="text-teal-400 font-bold italic">"{summary?.topSuggestion || 'Excellent Health! 🌟'}"</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ScorePassport;
