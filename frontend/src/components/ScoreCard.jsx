import React from 'react';
import { motion } from 'framer-motion';

const ScoreCard = ({ score, risk }) => {
  const getColor = (s) => {
    if (s >= 75) return 'text-emerald-400';
    if (s >= 50) return 'text-amber-400';
    return 'text-rose-500';
  };

  const getBgColor = (s) => {
    if (s >= 75) return 'stroke-emerald-400';
    if (s >= 50) return 'stroke-amber-400';
    return 'stroke-rose-500';
  };

  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`bg-slate-900/50 backdrop-blur-xl border border-cyan-500/30 p-8 rounded-3xl text-center relative overflow-hidden ${risk === 'HIGH' ? 'ring-2 ring-rose-500 animate-pulse' : ''}`}
    >
      <h3 className="text-xl font-semibold text-slate-300 mb-6">Immune Score</h3>
      
      <div className="relative inline-flex items-center justify-center">
        <svg className="w-48 h-48 transform -rotate-90">
          <circle
            cx="96" cy="96" r="88"
            stroke="currentColor" strokeWidth="12" fill="transparent"
            className="text-slate-800"
          />
          <motion.circle
            cx="96" cy="96" r="88"
            stroke="currentColor" strokeWidth="12" fill="transparent"
            strokeDasharray={2 * Math.PI * 88}
            initial={{ strokeDashoffset: 2 * Math.PI * 88 }}
            animate={{ strokeDashoffset: 2 * Math.PI * 88 * (1 - score / 100) }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className={getBgColor(score)}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className={`text-5xl font-black ${getColor(score)}`}>{score}</span>
          <span className="text-slate-500 text-sm font-bold mt-1">POINTS</span>
        </div>
      </div>

      <div className="mt-8">
        <span className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider ${
          risk === 'LOW' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
          risk === 'MEDIUM' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
          'bg-rose-500/10 text-rose-500 border border-rose-500/30'
        }`}>
          {risk} RISK {risk === 'LOW' ? '✅' : risk === 'MEDIUM' ? '⚠️' : '🚨'}
        </span>
      </div>
      
      {risk === 'HIGH' && (
        <div className="mt-4 text-rose-400 text-sm font-medium animate-bounce">
          Sudden health drop detected!
        </div>
      )}

      <div className="mt-6 pt-6 border-t border-white/5">
        <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">Latest Update</p>
        <p className="text-xs font-bold text-cyan-400 mt-1">
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • LIVE 📡
        </p>
      </div>
    </motion.div>
  );
};

export default ScoreCard;
