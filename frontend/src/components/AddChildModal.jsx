import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const AddChildModal = ({ isOpen, onClose, onLinkSuccess, parentId }) => {
  const [email, setEmail] = useState('');
  const [isLinking, setIsLinking] = useState(false);
  const [error, setError] = useState('');

  const handleLink = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    
    setIsLinking(true);
    setError('');
    
    try {
      await axios.post('http://127.0.0.1:8000/api/auth/link-child', {
        parentId: parentId,
        childEmail: email
      });
      setEmail('');
      onLinkSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Error linking child account");
    } finally {
      setIsLinking(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
          onClick={onClose} 
        />
        
        <motion.div 
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative bg-slate-900 border border-white/5 rounded-[40px] p-10 w-full max-w-md shadow-2xl"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-cyan-500/10 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4">🔗</div>
            <h2 className="text-3xl font-black text-white">
              Link Child Account
            </h2>
            <p className="text-slate-400 text-sm mt-2 font-medium">Enter your child's registration email to add them to your dashboard</p>
          </div>

          <form onSubmit={handleLink} className="space-y-6">
            <div>
              <label className="text-[10px] uppercase tracking-widest font-black text-slate-500 ml-1 mb-2 block">Child's Email Address</label>
              <input
                type="email"
                placeholder="e.g. child@demo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-800/50 border border-slate-700 p-4 rounded-2xl text-white outline-none focus:border-cyan-500 transition-all font-medium"
              />
              {error && (
                <p className="text-rose-400 text-xs mt-3 ml-1 font-bold">⚠️ {error}</p>
              )}
            </div>

            <div className="flex gap-4 mt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-4 border border-slate-700 text-slate-400 rounded-2xl font-bold hover:bg-slate-800 transition-all"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLinking}
                className="flex-2 py-4 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-2xl font-black hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all active:scale-95 disabled:opacity-50"
              >
                {isLinking ? 'Linking...' : 'Connect Child ✅'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default AddChildModal;
