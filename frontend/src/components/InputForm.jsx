import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import VoiceMoodInput from './VoiceMoodInput';

const InputForm = ({ onDataSubmit }) => {
  const [mood, setMood] = useState('happy');
  const [sleepHours, setSleepHours] = useState(8);
  const [screenTime, setScreenTime] = useState(2);
  const [activityLevel, setActivityLevel] = useState('medium');
  const [journalText, setJournalText] = useState('');
  const [studyHours, setStudyHours] = useState(5);
  const [sleepQuality, setSleepQuality] = useState(5);
  const [stressLevel, setStressLevel] = useState(5);
  const [physicalActivity, setPhysicalActivity] = useState(60);
  const [caffeineIntake, setCaffeineIntake] = useState(1);
  const [academicPressure, setAcademicPressure] = useState(5);
  const [deviceBeforeSleep, setDeviceBeforeSleep] = useState('No');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const user = JSON.parse(localStorage.getItem('user'));
    const payload = {
      userId: user.id,
      sleepHours,
      screenTime,
      mood,
      activityLevel,
      journalText,
      studyHours,
      sleepQuality,
      stressLevel,
      physicalActivity,
      caffeineIntake,
      academicPressure,
      deviceBeforeSleep
    };

    try {
      const res = await axios.post('http://127.0.0.1:8000/api/data/submit', payload);
      onDataSubmit(res.data);
    } catch (err) {
      console.error("Error submitting data", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-900/50 backdrop-blur-xl border border-cyan-500/30 p-8 rounded-3xl shadow-2xl shadow-cyan-500/10 max-w-2xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-8 text-center bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
        How are you feeling today? 👋
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Mood Selector */}
        <div>
          <label className="block text-slate-400 mb-4 font-medium">Your Mood</label>
          <div className="flex justify-between gap-4">
            {[
              { emoji: '😊', value: 'happy', label: 'Happy' },
              { emoji: '😐', value: 'neutral', label: 'Neutral' },
              { emoji: '😞', value: 'sad', label: 'Sad' },
              { emoji: '😠', value: 'angry', label: 'Angry' }
            ].map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => setMood(m.value)}
                className={`flex-1 p-4 rounded-2xl transition-all duration-300 border ${
                  mood === m.value 
                    ? 'bg-cyan-500/20 border-cyan-500 shadow-lg shadow-cyan-500/20' 
                    : 'bg-slate-800/50 border-slate-700 hover:border-slate-500'
                }`}
              >
                <div className="text-4xl mb-2">{m.emoji}</div>
                <div className="text-sm text-slate-300">{m.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-slate-400 font-medium">🌙 Sleep Hours</label>
              <span className="text-cyan-400 font-bold text-xl">{sleepHours}h</span>
            </div>
            <input 
              type="range" min="0" max="12" step="0.5"
              value={sleepHours} onChange={(e) => setSleepHours(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-slate-400 font-medium">📱 Screen Time</label>
              <span className="text-teal-400 font-bold text-xl">{screenTime}h</span>
            </div>
            <input 
              type="range" min="0" max="12" step="0.5"
              value={screenTime} onChange={(e) => setScreenTime(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-500"
            />
          </div>
        </div>

        {/* Activity Level */}
        <div>
          <label className="block text-slate-400 mb-4 font-medium">Activity Level</label>
          <div className="flex gap-4">
            {[
              { label: '🏃 High', value: 'high' },
              { label: '🚶 Medium', value: 'medium' },
              { label: '🛋️ Low', value: 'low' }
            ].map((a) => (
              <button
                key={a.value}
                type="button"
                onClick={() => setActivityLevel(a.value)}
                className={`flex-1 py-3 px-4 rounded-xl border transition-all ${
                  activityLevel === a.value 
                    ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' 
                    : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-500'
                }`}
              >
                {a.label}
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: Study and Sleep Quality */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-slate-400 font-medium">📚 Study Hours</label>
              <span className="text-purple-400 font-bold text-xl">{studyHours}h</span>
            </div>
            <input 
              type="range" min="0" max="12" step="0.5"
              value={studyHours} onChange={(e) => setStudyHours(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-slate-400 font-medium">💤 Sleep Quality (1-10)</label>
              <span className="text-indigo-400 font-bold text-xl">{sleepQuality}</span>
            </div>
            <input 
              type="range" min="1" max="10" step="1"
              value={sleepQuality} onChange={(e) => setSleepQuality(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
          </div>
        </div>

        {/* Row 3: Stress and Pressure */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-slate-400 font-medium">😰 Stress Level (1-10)</label>
              <span className="text-red-400 font-bold text-xl">{stressLevel}</span>
            </div>
            <input 
              type="range" min="1" max="10" step="1"
              value={stressLevel} onChange={(e) => setStressLevel(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-red-500"
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-slate-400 font-medium">📝 Academic Pressure (1-10)</label>
              <span className="text-orange-400 font-bold text-xl">{academicPressure}</span>
            </div>
            <input 
              type="range" min="1" max="10" step="1"
              value={academicPressure} onChange={(e) => setAcademicPressure(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
          </div>
        </div>

        {/* Row 4: Activity and Caffeine */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-slate-400 font-medium">🏃 Physical Activity (mins)</label>
              <span className="text-green-400 font-bold text-xl">{physicalActivity}m</span>
            </div>
            <input 
              type="range" min="0" max="180" step="5"
              value={physicalActivity} onChange={(e) => setPhysicalActivity(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-green-500"
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-slate-400 font-medium">☕ Caffeine Intake (cups)</label>
              <span className="text-amber-600 font-bold text-xl">{caffeineIntake}</span>
            </div>
            <input 
              type="range" min="0" max="8" step="1"
              value={caffeineIntake} onChange={(e) => setCaffeineIntake(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-600"
            />
          </div>
        </div>

        {/* Device before sleep */}
        <div className="flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 rounded-2xl">
          <label className="text-slate-400 font-medium">📱 Device Usage Before Sleep?</label>
          <div className="flex gap-2">
            {['Yes', 'No'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setDeviceBeforeSleep(opt)}
                className={`px-6 py-2 rounded-xl transition-all ${
                  deviceBeforeSleep === opt 
                    ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/20' 
                    : 'bg-slate-700 text-slate-400'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Journal */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <label className="text-slate-400 font-medium">How was your day?</label>
            <VoiceMoodInput onTranscript={(text) => setJournalText(text)} />
          </div>
          <textarea 
            className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl p-4 text-white focus:outline-none focus:border-cyan-500 transition-colors h-32"
            placeholder="Write how you feel today in your own words..."
            value={journalText}
            onChange={(e) => setJournalText(e.target.value)}
          ></textarea>
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-bold text-xl hover:shadow-lg hover:shadow-cyan-500/30 transition-all transform hover:-translate-y-1 active:translate-y-0"
        >
          {loading ? 'Analyzing Health...' : 'Analyze My Health'}
        </button>
      </form>
    </motion.div>
  );
};

export default InputForm;
