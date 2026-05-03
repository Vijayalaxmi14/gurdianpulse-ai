import React from 'react';

const PeerInsights = ({ userStats }) => {
  const peers = [
    { label: 'Sleep Hours', user: userStats.sleep, avg: 8.5, unit: 'h' },
    { label: 'Screen Time', user: userStats.screen, avg: 4.2, unit: 'h' },
    { label: 'Mood Score', user: userStats.moodScore, avg: 72, unit: '' }
  ];

  return (
    <div className="bg-slate-900/50 backdrop-blur-xl border border-cyan-500/30 p-8 rounded-3xl h-full">
      <h3 className="text-xl font-bold text-white mb-8">Comparative Peer Insights</h3>
      
      <div className="space-y-8">
        {peers.map((p, idx) => {
          const diff = p.user - p.avg;
          const isBetter = p.label === 'Screen Time' ? diff < 0 : diff > 0;
          
          return (
            <div key={idx} className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-slate-400 font-medium">{p.label}</span>
                <span className={`text-sm font-bold ${isBetter ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {isBetter ? '🌟 Better than average' : '⚠️ Action recommended'}
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>You: {p.user}{p.unit}</span>
                  <span>Avg: {p.avg}{p.unit}</span>
                </div>
                <div className="h-3 w-full bg-slate-800 rounded-full overflow-hidden flex">
                  <div 
                    className="h-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)] transition-all duration-1000"
                    style={{ width: `${(p.user / (p.user + p.avg)) * 100}%` }}
                  ></div>
                  <div 
                    className="h-full bg-slate-700 transition-all duration-1000"
                    style={{ width: `${(p.avg / (p.user + p.avg)) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-8 p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
        <p className="text-cyan-400 text-sm italic">
          "Your mood score is better than 65% of your peers 🌟"
        </p>
      </div>
    </div>
  );
};

export default PeerInsights;
