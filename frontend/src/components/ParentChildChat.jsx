import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const ParentChildChat = ({ userId, otherId, otherName, userRole = 'parent' }) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(true);
  
  const socketRef = useRef();
  const scrollRef = useRef();
  const notificationSound = useRef(new Audio('https://assets.mixkit.co/active_storage/sfx/2354/2354-preview.mp3'));

  // Request notification permission
  useEffect(() => {
    if ("Notification" in window && Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  const quickResponses = [
    "I'm here for you 💙",
    "Let's talk tonight 🗣️",
    "Want to go for a walk together? 🌳",
    "How are you feeling now? 😊"
  ];

  // Helper to load history - now integrated into initChat for fallback support

  const [activePartner, setActivePartner] = useState(null);

  useEffect(() => {
    const initChat = async () => {
      setLoading(true);
      const localUser = JSON.parse(localStorage.getItem('user'));
      const myId = userId || localUser?.id || localUser?._id;
      
      if (!myId) {
        console.warn('[Chat] No MyId found');
        setLoading(false);
        return;
      }

      let activeOtherId = otherId;
      let activeOtherName = otherName;

      // 1. Try to find partner from backend if props are empty
      if (!activeOtherId) {
        try {
          if (userRole === 'parent') {
            const res = await axios.get(`http://127.0.0.1:8000/api/dashboard/parent/${myId}`);
            activeOtherId = res.data?.childId;
            activeOtherName = res.data?.childName;
          } else {
            const res = await axios.get(`http://127.0.0.1:8000/api/children/parent/${myId}`);
            activeOtherId = res.data?._id;
            activeOtherName = res.data?.name;
          }
        } catch (e) {
          console.log('[Chat] Auto-detect failed, using hardcoded demo fallback');
        }
      }

      // 2. Hardcoded Hackathon Demo Fallback (Absolute Last Resort)
      if (!activeOtherId) {
        activeOtherId = userRole === 'child' ? '69f6339179fd4e9917048341' : '69f638495a933707db486290';
        activeOtherName = userRole === 'child' ? 'Parent' : 'Sahasra';
      }

      console.log('[Chat] ACTIVE SESSION:', { myId, activeOtherId, userRole });
      setActivePartner({ id: activeOtherId, name: activeOtherName });

      // 3. Load History
      try {
        const response = await axios.get(`http://127.0.0.1:8000/api/chat/${myId}/${activeOtherId}`);
        setMessages(response.data || []);
      } catch (error) {
        console.error('History load failed');
      }
      setLoading(false);

      // 4. Setup Socket.IO
      socketRef.current = io('http://127.0.0.1:8000', { transports: ['websocket'] });
      
      const room = [String(myId), String(activeOtherId)].sort().join('-');
      
      socketRef.current.on('connect', () => {
        console.log('[Socket] Connected to Room:', room);
        socketRef.current.emit('joinRoom', room);
      });

      socketRef.current.on('newMessage', (msg) => {
        console.log('[Socket] Received:', msg);
        
        // Auto-open chat if message is from the other person
        const localUser = JSON.parse(localStorage.getItem('user'));
        const myId = userId || localUser?.id || localUser?._id;
        
        if (String(msg.senderId) !== String(myId)) {
          setIsOpen(true);
          notificationSound.current.play().catch(() => {});
        }

        setMessages(prev => {
          const exists = prev.some(m => m._id === msg._id || (m.message === msg.message && String(m.senderId) === String(msg.senderId) && Math.abs(new Date(m.timestamp) - new Date(msg.timestamp)) < 2000));
          if (exists) return prev;
          return [...prev, msg].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
        });
      });
    };

    initChat();

    // ADVANCED METHOD: REST Polling Fallback (Every 5 seconds)
    const pollingInterval = setInterval(async () => {
      const localUser = JSON.parse(localStorage.getItem('user'));
      const currentUserId = userId || localUser?.id || localUser?._id;

      if (currentUserId && activePartner?.id) {
        try {
          const response = await axios.get(`http://127.0.0.1:8000/api/chat/${currentUserId}/${activePartner.id}`);
          setMessages(prev => {
            let updated = [...prev];
            let changed = false;
            response.data.forEach(nm => {
              const exists = updated.some(pm => pm._id === nm._id || (pm.message === nm.message && String(pm.senderId) === String(nm.senderId) && Math.abs(new Date(pm.timestamp) - new Date(nm.timestamp)) < 5000));
              if (!exists) {
                updated.push(nm);
                changed = true;
              }
            });
            return changed ? updated.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp)) : prev;
          });
        } catch (e) {}
      }
    }, 5000);

    return () => {
      clearInterval(pollingInterval);
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [userId, otherId, activePartner?.id]);

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    
    const uId = String(userId);
    const oId = String(activePartner?.id);
    if (!uId || !oId) return;

    const roomId = [uId, oId].sort().join('-');
    
    const msg = {
      roomId: roomId,
      senderId: uId,
      receiverId: oId,
      message: text,
      senderModel: userRole === 'parent' ? 'Parent' : 'Child',
      timestamp: new Date()
    };
    
    // Send via Socket.IO
    if (socketRef.current?.connected) {
      socketRef.current.emit('sendMessage', msg);
    } else {
      // Fallback to REST API for sending if socket is down
      try {
        await axios.post('http://127.0.0.1:8000/api/chat/send', msg);
      } catch (e) {
        console.error('[Chat] REST Send failed', e);
      }
    }
    
    setInput('');
  };

  if (loading) {
    return null; // Or a small loading indicator that doesn't block the whole screen
  }

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="w-[400px] h-[600px] bg-slate-950/90 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-cyan-500/20">
                    {activePartner?.name?.charAt(0) || 'P'}
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-slate-900 rounded-full"></div>
                </div>
                <div>
                  <h3 className="text-white font-black text-sm tracking-tight">{activePartner?.name || 'Pulse User'}</h3>
                  <p className="text-[10px] text-cyan-400 uppercase tracking-widest font-black">Online Now</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 transition-all"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
              {!activePartner ? (
                <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-6 px-4">
                  <div className="w-24 h-24 rounded-full bg-cyan-500/10 flex items-center justify-center text-5xl">🔭</div>
                  <div className="text-center space-y-2">
                    <h4 className="text-white font-black">Connection Required</h4>
                    <p className="text-xs leading-relaxed">
                      {userRole === 'child' 
                        ? "Ask your parent to link your account using your email to start chatting." 
                        : "Link your child's account in the dashboard to enable private messaging."}
                    </p>
                  </div>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-4">
                      <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-4xl">💬</div>
                      <p className="text-center font-medium max-w-[200px] text-xs">Start your private conversation with {activePartner.name}.</p>
                    </div>
                  ) : (
                    messages.map((msg, idx) => {
                      const localUser = JSON.parse(localStorage.getItem('user'));
                      const myId = String(userId || localUser?.id || localUser?._id || '').toLowerCase().trim();
                      const sId = String(msg.senderId || '').toLowerCase().trim();
                      const isMe = sId === myId;
                      
                      return (
                        <motion.div
                          key={msg._id || `msg-${idx}`}
                          initial={{ opacity: 0, x: isMe ? 20 : -20, scale: 0.9 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`group relative max-w-[85%] p-4 rounded-3xl ${
                            isMe 
                              ? 'bg-emerald-600 text-white rounded-tr-none shadow-lg' 
                              : 'bg-slate-100 text-slate-900 rounded-tl-none border border-white/5'
                          }`}>
                            <p className="text-sm font-bold leading-relaxed">{msg.message}</p>
                            <div className={`flex items-center gap-2 mt-1.5 opacity-60 ${isMe ? 'justify-end' : 'justify-start'}`}>
                              <p className="text-[8px] uppercase font-black tracking-widest">
                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })
                  )}
                </AnimatePresence>
              )}
              <div ref={scrollRef} />
            </div>

            {/* Quick Responses */}
            <div className="px-6 py-4 bg-slate-900/40 flex gap-2 overflow-x-auto no-scrollbar border-t border-white/5">
              {activePartner && quickResponses.map((qr, idx) => (
                <button
                  key={idx}
                  onClick={() => sendMessage(qr)}
                  className="whitespace-nowrap px-4 py-2 rounded-2xl bg-white/5 border border-white/10 text-[10px] font-black text-cyan-400 hover:border-cyan-500 hover:bg-cyan-500/10 transition-all"
                >
                  {qr}
                </button>
              ))}
            </div>

            {/* Input */}
            {activePartner && (
              <div className="p-6 bg-slate-900/60 backdrop-blur-xl border-t border-white/5 flex gap-4 items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage(input)}
                  placeholder="Type a message..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 text-white focus:outline-none focus:border-cyan-500/50 transition-all text-xs font-medium placeholder:text-slate-600"
                />
                <button
                  onClick={() => sendMessage(input)}
                  className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 flex items-center justify-center group active:scale-95"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:rotate-12 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 rounded-3xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-2xl shadow-cyan-500/40 flex items-center justify-center relative group overflow-hidden"
      >
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        {isOpen ? (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <div className="relative z-10">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            {unreadCount > 0 && (
              <div className="absolute -top-2 -right-2 w-7 h-7 bg-rose-500 border-2 border-slate-900 rounded-full flex items-center justify-center text-[10px] font-black animate-bounce shadow-lg">
                {unreadCount}
              </div>
            )}
          </div>
        )}
      </motion.button>
    </div>
  );
};

export default ParentChildChat;
