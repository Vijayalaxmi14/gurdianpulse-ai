import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EmergencyModal = ({ isOpen, onClose, childName, currentRisk, currentScore }) => {
  const [alertSent, setAlertSent] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [guardian, setGuardian] = useState({ name: '', phone: '' });
  const [counselor, setCounselor] = useState({ name: '', email: '' });

  // ✅ NEW: Validation error states
  const [phoneError, setPhoneError] = useState('');
  const [phoneValid, setPhoneValid] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [emailValid, setEmailValid] = useState(false);

  const helplines = [
    { name: 'iCall (TISS)', number: '9152987821', desc: 'Free counseling, Mon-Sat' },
    { name: 'Vandrevala Foundation', number: '1860-2662-345', desc: '24/7 available' },
    { name: 'NIMHANS Bangalore', number: '080-46110007', desc: 'For Bangalore families' }
  ];

  // ✅ NEW: Email validation function
  const validateEmail = (email) => {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email);
  };

  // ✅ NEW: Indian phone number validation (10 digits, starts with 6-9)
  const validatePhone = (phone) => {
    const regex = /^[6-9]\d{9}$/;
    return regex.test(phone);
  };

  // ✅ NEW: Handle email change with live validation
  const handleEmailChange = (e) => {
    const value = e.target.value;
    setCounselor({ ...counselor, email: value });

    if (value === '') {
      setEmailError('');
      setEmailValid(false);
    } else if (!validateEmail(value)) {
      setEmailError('Please enter a valid email (e.g. teacher@school.com)');
      setEmailValid(false);
    } else {
      setEmailError('');
      setEmailValid(true);
    }
  };

  // ✅ NEW: Handle phone change with live validation
  const handlePhoneChange = (e) => {
    const value = e.target.value;

    // Only allow digits
    if (!/^\d*$/.test(value)) {
      setPhoneError('Phone number must contain only digits');
      setPhoneValid(false);
      setGuardian({ ...guardian, phone: value });
      return;
    }

    setGuardian({ ...guardian, phone: value });

    if (value === '') {
      setPhoneError('');
      setPhoneValid(false);
    } else if (value.length < 10) {
      setPhoneError(`Phone number must be 10 digits (${value.length}/10 entered)`);
      setPhoneValid(false);
    } else if (value.length > 10) {
      setPhoneError('Phone number cannot exceed 10 digits');
      setPhoneValid(false);
    } else if (!validatePhone(value)) {
      setPhoneError('Please enter a valid Indian mobile number (starts with 6-9)');
      setPhoneValid(false);
    } else {
      setPhoneError('');
      setPhoneValid(true);
    }
  };

  // ✅ NEW: Handle send alert with validation check
  const handleSendAlert = () => {
    if (!guardian.name.trim()) {
      setPhoneError('Please enter guardian name');
      return;
    }
    if (!phoneValid) {
      setPhoneError('Please enter a valid 10-digit phone number');
      return;
    }
    setAlertSent(true);
  };

  // ✅ NEW: Handle send email with validation check
  const handleSendEmail = () => {
    if (!counselor.name.trim()) {
      setEmailError('Please enter counselor name');
      return;
    }
    if (!emailValid) {
      setEmailError('Please enter a valid email address');
      return;
    }
    setEmailSent(true);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-[40px] overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="p-8 border-b border-slate-800 bg-gradient-to-r from-rose-500/10 to-transparent">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-3xl font-black text-white flex items-center gap-3">
                <span className="text-rose-500">🚨</span> Emergency Support Options
              </h2>
              <button onClick={onClose} className="text-slate-500 hover:text-white text-2xl">✕</button>
            </div>
            <div className="flex items-center gap-4 bg-slate-800/50 p-4 rounded-2xl border border-slate-700">
              <div className={`px-4 py-2 rounded-lg font-black text-xs uppercase tracking-widest ${currentRisk === 'HIGH' || currentRisk === 'CRITICAL'
                ? 'bg-rose-500 text-white'
                : 'bg-emerald-500 text-white'
                }`}>
                {currentRisk} RISK
              </div>
              <p className="text-slate-300 font-medium">
                {childName}'s current risk: <span className="text-white font-bold">{currentRisk}</span> |
                Score: <span className="text-white font-bold">{currentScore}</span> |
                Last updated: <span className="text-slate-400">today</span>
              </p>
            </div>
          </div>

          <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-6 overflow-y-auto max-h-[70vh]">

            {/* Card 1: Alert Guardian */}
            <div className="flex flex-col bg-slate-800/30 border border-slate-800 p-6 rounded-3xl">
              <div className="text-4xl mb-4">👨‍👩‍👧</div>
              <h3 className="text-xl font-bold mb-2">Alert Other Guardian</h3>
              <p className="text-slate-400 text-sm mb-6">Send immediate alert to the second guardian</p>

              {alertSent ? (
                <div className="mt-auto bg-emerald-500/20 text-emerald-400 p-4 rounded-xl font-bold text-center border border-emerald-500/30">
                  ✅ Alert sent to {guardian.name}
                </div>
              ) : (
                <div className="space-y-4 mt-auto">
                  {/* Guardian Name */}
                  <input
                    placeholder="Guardian Name"
                    value={guardian.name}
                    className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl text-sm outline-none focus:border-rose-500 text-white"
                    onChange={(e) => setGuardian({ ...guardian, name: e.target.value })}
                  />

                  {/* ✅ NEW: Phone input with validation */}
                  <div className="relative">
                    <input
                      placeholder="Phone Number (10 digits)"
                      value={guardian.phone}
                      maxLength={10}
                      onChange={handlePhoneChange}
                      className="w-full bg-slate-900 p-3 pr-10 rounded-xl text-sm outline-none text-white transition-all"
                      style={{
                        border: guardian.phone === ''
                          ? '1px solid rgb(51 65 85)'
                          : phoneValid
                            ? '1px solid #00b894'
                            : '1px solid #d63031'
                      }}
                    />
                    {/* Validation icon */}
                    {guardian.phone !== '' && (
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm">
                        {phoneValid ? '✅' : '❌'}
                      </span>
                    )}
                  </div>

                  {/* Phone error message */}
                  {phoneError && (
                    <p className="text-xs flex items-center gap-1" style={{ color: '#d63031', marginTop: '-8px' }}>
                      ⚠️ {phoneError}
                    </p>
                  )}

                  {/* Phone helper text */}
                  {!phoneError && guardian.phone && !phoneValid && (
                    <p className="text-xs text-slate-500" style={{ marginTop: '-8px' }}>
                      Enter 10-digit Indian mobile number
                    </p>
                  )}

                  {/* ✅ NEW: Button disabled until valid */}
                  <button
                    onClick={handleSendAlert}
                    disabled={!phoneValid || !guardian.name.trim()}
                    className="w-full py-3 font-bold rounded-xl transition-all shadow-lg text-white"
                    style={{
                      background: phoneValid && guardian.name.trim()
                        ? 'rgb(244 63 94)'
                        : 'rgba(255,255,255,0.08)',
                      opacity: phoneValid && guardian.name.trim() ? 1 : 0.5,
                      cursor: phoneValid && guardian.name.trim() ? 'pointer' : 'not-allowed',
                      boxShadow: phoneValid && guardian.name.trim()
                        ? '0 8px 20px rgba(244,63,94,0.3)'
                        : 'none'
                    }}
                  >
                    {phoneValid && guardian.name.trim() ? 'Send Alert Now 🚨' : 'Fill valid details to send'}
                  </button>
                </div>
              )}
            </div>

            {/* Card 2: School Counselor */}
            <div className="flex flex-col bg-slate-800/30 border border-slate-800 p-6 rounded-3xl">
              <div className="text-4xl mb-4">🏫</div>
              <h3 className="text-xl font-bold mb-2">Notify School Counselor</h3>
              <p className="text-slate-400 text-sm mb-6">Send health summary to school counselor</p>

              {emailSent ? (
                <div className="mt-auto bg-cyan-500/20 text-cyan-400 p-4 rounded-xl font-bold text-center border border-cyan-500/30">
                  ✅ Email sent to counselor
                </div>
              ) : (
                <div className="space-y-4 mt-auto">
                  {/* Counselor Name */}
                  <input
                    placeholder="Counselor Name"
                    value={counselor.name}
                    className="w-full bg-slate-900 border border-slate-700 p-3 rounded-xl text-sm outline-none focus:border-cyan-500 text-white"
                    onChange={(e) => setCounselor({ ...counselor, name: e.target.value })}
                  />

                  {/* ✅ NEW: Email input with live validation */}
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="counselor@school.com"
                      value={counselor.email}
                      onChange={handleEmailChange}
                      className="w-full bg-slate-900 p-3 pr-10 rounded-xl text-sm outline-none text-white transition-all"
                      style={{
                        border: counselor.email === ''
                          ? '1px solid rgb(51 65 85)'
                          : emailValid
                            ? '1px solid #00b894'
                            : '1px solid #d63031'
                      }}
                    />
                    {/* Validation icon */}
                    {counselor.email !== '' && (
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm">
                        {emailValid ? '✅' : '❌'}
                      </span>
                    )}
                  </div>

                  {/* Email error message */}
                  {emailError && (
                    <p className="text-xs flex items-center gap-1" style={{ color: '#d63031', marginTop: '-8px' }}>
                      ⚠️ {emailError}
                    </p>
                  )}

                  {/* Email examples hint */}
                  {!emailError && !emailValid && counselor.email === '' && (
                    <p className="text-xs text-slate-500" style={{ marginTop: '-8px' }}>
                      Example: teacher@school.com or name@gmail.com
                    </p>
                  )}

                  {/* ✅ NEW: Button disabled until email is valid */}
                  <button
                    onClick={handleSendEmail}
                    disabled={!emailValid || !counselor.name.trim()}
                    className="w-full py-3 font-bold rounded-xl transition-all text-white"
                    style={{
                      background: emailValid && counselor.name.trim()
                        ? 'linear-gradient(135deg, #00d4ff, #00b894)'
                        : 'rgba(255,255,255,0.08)',
                      opacity: emailValid && counselor.name.trim() ? 1 : 0.5,
                      cursor: emailValid && counselor.name.trim() ? 'pointer' : 'not-allowed',
                      boxShadow: emailValid && counselor.name.trim()
                        ? '0 8px 20px rgba(0,212,255,0.25)'
                        : 'none'
                    }}
                  >
                    {emailValid && counselor.name.trim() ? 'Send Health Report 📧' : 'Fill valid details to send'}
                  </button>
                </div>
              )}
            </div>

            {/* Card 3: Professional Helplines — unchanged */}
            <div className="flex flex-col bg-slate-800/30 border border-slate-800 p-6 rounded-3xl">
              <div className="text-4xl mb-4">🧠</div>
              <h3 className="text-xl font-bold mb-2">Professional Helplines</h3>
              <p className="text-slate-400 text-sm mb-6">Connect with child mental health professionals</p>

              <div className="space-y-3 mt-auto">
                {helplines.map((h, i) => (
                  <div key={i} className="bg-slate-900 p-3 rounded-xl border border-slate-700">
                    <div className="flex justify-between items-center mb-1">
                      <p className="font-bold text-white text-xs">{h.name}</p>
                      <a
                        href={`tel:${h.number}`}
                        className="text-[10px] text-cyan-400 font-bold hover:underline"
                      >
                        📞 Call Now
                      </a>
                    </div>
                    <p className="text-[10px] text-slate-500">{h.number} • {h.desc}</p>
                  </div>
                ))}
                <p className="text-[10px] text-slate-500 text-center italic mt-2">
                  All helplines are free and confidential
                </p>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default EmergencyModal;
