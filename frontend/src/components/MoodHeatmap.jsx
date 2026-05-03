import React from 'react';
import { motion } from 'framer-motion';

const MoodHeatmap = ({ data }) => {
  const moods = {
    happy: '#00b894',
    neutral: '#fdcb6e',
    sad: '#e17055',
    angry: '#d63031',
    none: '#1e293b'
  };

  // Mocking 30 days of data for the heatmap demo
  const days = Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    const matchingData = data.find(item => new Date(item.date).toDateString() === d.toDateString());
    return {
      date: d,
      mood: matchingData ? matchingData.mood : 'none',
      score: matchingData ? matchingData.immuneScore : null
    };
  });

  return (
    <div className="bg-slate-900/50 backdrop-blur-xl border border-cyan-500/30 p-8 rounded-3xl">
      <h3 className="text-xl font-bold text-white mb-6">Mood Heatmap</h3>
      <div className="grid grid-cols-7 gap-3">
        {days.map((day, idx) => (
          <motion.div
            key={idx}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: idx * 0.02 }}
            className="group relative"
          >
            <div 
              className="w-full aspect-square rounded-md border border-slate-700/50 transition-all duration-300 cursor-pointer hover:scale-110"
              style={{ backgroundColor: moods[day.mood] }}
            ></div>
            
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-slate-800 text-xs text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 border border-slate-700 pointer-events-none shadow-xl">
              <p className="font-bold">{day.date.toLocaleDateString()}</p>
              <p className="capitalize">{day.mood !== 'none' ? `Mood: ${day.mood}` : 'No data'}</p>
              {day.score && <p>Score: {day.score}</p>}
              <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-slate-800"></div>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-6 flex justify-end gap-3 text-xs text-slate-500">
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-[#00b894]"></div> Happy</div>
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-[#fdcb6e]"></div> Neutral</div>
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-[#e17055]"></div> Sad</div>
        <div className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-[#d63031]"></div> Angry</div>
      </div>
    </div>
  );
};

export default MoodHeatmap;
