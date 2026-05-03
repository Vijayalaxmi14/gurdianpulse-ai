import React from 'react';

const ChildSelectorBar = ({ children, activeChildId, onSelect, onAddChild }) => {
  // Auto avatar color based on name
  const getAvatarColor = (name) => {
    const colors = ['#e74c3c','#3498db','#2ecc71','#9b59b6',
                    '#f39c12','#1abc9c','#e67e22','#00d4ff'];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 mb-10 no-scrollbar" style={{ scrollbarWidth: 'none' }}>
      
      {/* Add Child Button */}
      <button
        onClick={onAddChild}
        className="min-w-[120px] p-4 bg-cyan-500/10 border-2 border-dashed border-cyan-500/40 rounded-[24px] text-cyan-400 font-bold cursor-pointer hover:bg-cyan-500/20 transition-all flex flex-col items-center justify-center gap-2"
      >
        <span className="text-2xl">+</span>
        <span className="text-xs">Add Child</span>
      </button>

      {/* Child Cards */}
      {children.map((child) => {
        const isActive = activeChildId === child.childId;
        return (
          <div
            key={child.childId}
            onClick={() => onSelect(child.childId)}
            className={`min-w-[160px] p-4 rounded-[28px] cursor-pointer transition-all relative ${
              isActive 
                ? 'bg-cyan-500/15 border-2 border-cyan-500/60 shadow-[0_0_25px_rgba(6,182,212,0.25)]' 
                : 'bg-slate-900/50 border border-white/5 hover:border-white/10'
            }`}
          >
            {/* Alert Badge */}
            {child.hasCriticalAlert && (
              <div className="absolute top-3 right-3 w-3 h-3 bg-rose-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(244,63,94,0.8)]" />
            )}

            <div className="flex items-center gap-3 mb-3">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm"
                style={{ background: getAvatarColor(child.name) }}
              >
                {child.name.charAt(0).toUpperCase()}
              </div>
              <div className="overflow-hidden">
                <p className="text-white font-bold text-sm truncate">{child.name}</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">Age {child.age}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-auto">
              <div className="flex items-center gap-1.5">
                <span className="text-sm">
                  {child.currentRisk === 'HIGH' || child.currentRisk === 'CRITICAL' ? '🚨' 
                   : child.currentRisk === 'MEDIUM' ? '⚠️' : '✅'}
                </span>
                <span className={`text-xs font-bold ${
                  child.currentRisk === 'HIGH' || child.currentRisk === 'CRITICAL' ? 'text-rose-400'
                       : child.currentRisk === 'MEDIUM' ? 'text-amber-400' : 'text-emerald-400'
                }`}>
                  {child.currentRisk || 'LOW'}
                </span>
              </div>
              <span className="text-lg font-black text-white/90">
                {child.currentScore ?? '--'}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ChildSelectorBar;
