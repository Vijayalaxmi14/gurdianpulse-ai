import React from 'react';
import { motion } from 'framer-motion';

const BurnoutPredictor = ({ riskData }) => {
  if (!riskData || riskData.burnoutRisk === 'LOW') return null;

  const isHigh = riskData.burnoutRisk === 'HIGH';

  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`p-8 rounded-3xl border-2 shadow-2xl relative overflow-hidden ${
        isHigh 
          ? 'bg-rose-500/10 border-rose-500 shadow-rose-500/20' 
          : 'bg-amber-500/10 border-amber-500 shadow-amber-500/20'
      }`}
    >
      <div className="flex items-start gap-6 relative z-10">
        <div className={`p-4 rounded-2xl ${isHigh ? 'bg-rose-500 text-white' : 'bg-amber-500 text-white shadow-lg'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        
        <div className="flex-1">
          <h3 className={`text-2xl font-bold mb-2 ${isHigh ? 'text-rose-400' : 'text-amber-400'}`}>
            Burnout Risk Detected
          </h3>
          <p className="text-slate-300 text-lg leading-relaxed">
            If this pattern continues, high risk is expected in <span className="font-bold text-white">{riskData.daysToRisk || 2} days</span>.
          </p>
          
          <div className="mt-6 flex items-center gap-8">
            <div>
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Confidence</div>
              <div className={`text-xl font-black ${isHigh ? 'text-rose-400' : 'text-amber-400'}`}>
                {riskData.confidence}%
              </div>
            </div>
            <div className="flex-1 max-w-[200px]">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Recommended Action</div>
              <div className="text-sm text-white bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700">
                Recommend rest day tomorrow
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`absolute -right-12 -bottom-12 w-48 h-48 rounded-full blur-3xl ${isHigh ? 'bg-rose-500/20' : 'bg-amber-500/20'}`}></div>
    </motion.div>
  );
};

export default BurnoutPredictor;
