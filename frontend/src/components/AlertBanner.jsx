import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AlertBanner = ({ alerts }) => {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div className="fixed top-24 right-8 w-80 space-y-4 z-50">
      <AnimatePresence>
        {alerts.map((alert, idx) => (
          <motion.div
            key={idx}
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 300, opacity: 0 }}
            className={`p-4 rounded-2xl shadow-xl backdrop-blur-md border ${
              alert.severity === 'CRITICAL' 
                ? 'bg-rose-500/20 border-rose-500 text-rose-200' 
                : 'bg-amber-500/20 border-amber-500 text-amber-200'
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{alert.severity === 'CRITICAL' ? '🚨' : '⚠️'}</span>
              <div>
                <h4 className="font-bold text-sm uppercase tracking-tight">{alert.type} ALERT</h4>
                <p className="text-sm mt-1 font-medium">{alert.message}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default AlertBanner;
