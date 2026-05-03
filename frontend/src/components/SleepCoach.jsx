import React from 'react';
import { motion } from 'framer-motion';

const SleepCoach = ({ insights }) => {
  if (!insights) return null;

  return (
    <div className="bg-slate-900/50 backdrop-blur-xl border border-indigo-500/30 p-8 rounded-3xl h-full">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 rounded-2xl bg-indigo-500/20 text-indigo-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Smart Sleep Coach</h3>
          <p className="text-sm text-indigo-400 font-medium">{insights.consistency}</p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="p-6 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 relative overflow-hidden group">
          <p className="text-white text-lg font-medium relative z-10 leading-relaxed">
            {insights.recommendations[0]}
          </p>
          <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/10 rounded-full -mr-8 -mt-8 blur-xl"></div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {insights.recommendations.slice(1).map((tip, idx) => (
            <div key={idx} className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors">
              <div className="h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.8)]"></div>
              <p className="text-slate-300 text-sm">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SleepCoach;
