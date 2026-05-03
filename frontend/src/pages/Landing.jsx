import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDF6EC] to-[#EEF6F1] overflow-hidden relative text-[#2E2E2E]">

      {/* Soft Background Glow */}
      <div className="absolute top-0 -left-20 w-[600px] h-[600px] bg-[#6BA368]/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 -right-20 w-[600px] h-[600px] bg-[#E6B800]/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Navbar */}
      <nav className="relative z-10 max-w-7xl mx-auto px-8 py-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#6BA368] to-[#E6B800] rounded-xl flex items-center justify-center shadow-lg">
            <div className="w-5 h-5 border-2 border-white rounded-full"></div>
          </div>
          <span className="text-2xl font-black tracking-tighter text-center">
            GuardianPulse <span className="text-[#6BA368]">AI</span>
          </span>
        </div>

        <Link
          to="/login"
          className="px-6 py-2 rounded-xl bg-white/60 backdrop-blur-md border border-gray-200 font-bold hover:shadow-md transition-all"
        >
          Login
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="inline-block px-4 py-2 rounded-full bg-[#6BA368]/10 border border-[#6BA368]/20 text-[#6BA368] text-sm font-bold mb-6 tracking-widest uppercase">
            Smart Child Health Monitoring
          </div>

          <h1 className="text-5xl lg:text-6xl font-black leading-tight mb-6">
            Because early <span className="text-[#6BA368]">care</span> builds happy futures
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed mb-4 max-w-xl">
            We help parents understand their child’s hidden health signals — from sleep and mood to stress patterns — before they become serious.
          </p>

          <p className="text-sm text-[#6BA368] font-semibold mb-8">
            A happier child starts with early care 💚
          </p>

          <div className="flex gap-4 flex-wrap">
            <Link
              to="/login"
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#6BA368] to-[#E6B800] text-white font-bold text-lg hover:shadow-xl transition-all"
            >
              Start Monitoring
            </Link>

            <div className="flex items-center gap-3 text-gray-500">
              
              
            </div>
          </div>

        </motion.div>

        {/* Right - Family Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          
        </motion.div>

      </section>

      {/* Stats Section */}
      <section className="bg-white/70 backdrop-blur-md border-y border-gray-200 py-20">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">

          <div>
            <h3 className="text-4xl font-black mb-2">1 in 5</h3>
            <p className="text-gray-500 text-sm uppercase tracking-wide">
              Children show signs of stress
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-black text-[#6BA368] mb-2">40%</h3>
            <p className="text-gray-500 text-sm uppercase tracking-wide">
              Impact from poor sleep habits
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-black mb-2">92%</h3>
            <p className="text-gray-500 text-sm uppercase tracking-wide">
              Parent satisfaction rate
            </p>
          </div>

        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-8 py-24">
        <h2 className="text-3xl font-black text-center mb-16">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {[
            {
              step: "01",
              title: "Track",
              desc: "Daily check-ins capture sleep, mood, and screen habits."
            },
            {
              step: "02",
              title: "Analyze",
              desc: "AI detects patterns and predicts health risks early."
            },
            {
              step: "03",
              title: "Guide",
              desc: "Parents receive alerts and personalized suggestions."
            }
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white shadow-md hover:shadow-lg transition-all">

              <span className="text-5xl font-black text-[#6BA368]/30 block mb-4">
                {item.step}
              </span>

              <h4 className="text-xl font-bold mb-2">
                {item.title}
              </h4>

              <p className="text-gray-600">
                {item.desc}
              </p>

            </div>
          ))}

        </div>
      </section>

    </div>
  );
};

export default Landing;