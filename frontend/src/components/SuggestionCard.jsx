import React from 'react';
import { motion } from 'framer-motion';

const SuggestionCard = ({ suggestions }) => {
  if (!suggestions || suggestions.length === 0) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-900/50 backdrop-blur-xl border border-teal-500/30 p-8 rounded-3xl"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 rounded-2xl bg-teal-500/20 text-teal-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-white">Smart Suggestions</h3>
      </div>
      
      <div className="space-y-4">
        {suggestions.map((s, idx) => (
          <div key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-800/50 border border-slate-700/50 hover:border-teal-500/30 transition-all group">
            <div className="mt-1.5 h-2 w-2 rounded-full bg-teal-500 shadow-[0_0_8px_rgba(20,184,166,0.8)] group-hover:scale-125 transition-transform"></div>
            <p className="text-slate-300 text-lg">{s}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default SuggestionCard;
