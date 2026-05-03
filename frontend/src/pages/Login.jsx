import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('child');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    linkedChildId: ''
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
    try {
      const res = await axios.post(`http://127.0.0.1:8000${endpoint}`, {
        ...formData,
        role
      });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      
      if (res.data.user.role === 'child') {
        navigate('/child-dashboard');
      } else {
        navigate('/parent-dashboard');
      }
    } catch (err) {
      alert(err.response?.data?.message || "Auth Error");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center p-8"
    style={{
        backgroundImage: "url('/backcover.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.1),transparent)] pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-slate-900/50 backdrop-blur-2xl border border-white/10 rounded-[40px] p-10 shadow-2xl relative z-10"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-teal-400 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-cyan-500/20">
            <div className="w-8 h-8 border-4 border-white rounded-full"></div>
          </div>
          <h2 className="text-3xl font-black text-white uppercase tracking-tighter">
            {isLogin ? 'Welcome Back' : 'Join GuardianPulse'}
          </h2>
          <p className="text-slate-500 mt-2 font-medium">Protecting the next generation</p>
        </div>

        {/* Role Toggle */}
        <div className="flex bg-slate-800/50 p-1 rounded-2xl mb-8 border border-slate-700">
          <button 
            onClick={() => setRole('child')}
            className={`flex-1 py-3 rounded-xl font-bold transition-all ${role === 'child' ? 'bg-cyan-500 text-slate-900 shadow-lg' : 'text-slate-400'}`}
          >
            Child
          </button>
          <button 
            onClick={() => setRole('parent')}
            className={`flex-1 py-3 rounded-xl font-bold transition-all ${role === 'parent' ? 'bg-teal-500 text-slate-900 shadow-lg' : 'text-slate-400'}`}
          >
            Parent
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <input 
              type="text" placeholder="Full Name" required
              className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500 transition-all"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          )}
          <input 
            type="email" placeholder="Email Address" required
            value={formData.email}
            className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500 transition-all"
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input 
            type="password" placeholder="Password" required
            value={formData.password}
            className="w-full bg-slate-800/50 border border-slate-700 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-500 transition-all"
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          
          <button 
            type="submit"
            className="w-full py-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-900 font-black text-xl hover:shadow-2xl hover:shadow-cyan-500/40 transition-all transform hover:-translate-y-1 active:translate-y-0"
          >
            {isLogin ? 'Login Now' : 'Register Now'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-slate-500 hover:text-cyan-400 font-bold transition-colors text-sm uppercase tracking-widest"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Login"}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
