import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { Lock, Mail, ArrowRight, Sparkles, Building2 } from 'lucide-react';

export default function AgentLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/agents/login', {
        email,
        password
      });

      localStorage.setItem('agentToken', response.data.token);
      localStorage.setItem('email', email);
      localStorage.setItem('name', response.data.name || 'Authorized Agent');

      setLoading(false);
      navigate('/agent-dashboard');
    } catch (err) {
      console.error("Login error:", err);
      setLoading(false);
      setError(err.response?.data?.message || 'Invalid credentials. Please verify your website agent email and password.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex items-center justify-center p-6 selection:bg-blue-600 selection:text-white relative overflow-hidden">
      
      {/* Background Ambient Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full bg-white border border-slate-200 p-8 sm:p-10 rounded-3xl shadow-xl relative z-10">
        
        {/* Brand Logo / Icon Header */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-blue-50 border border-blue-100 rounded-2xl mx-auto flex items-center justify-center text-blue-600 mb-4 shadow-sm">
            <Building2 size={28} />
          </div>
          <span className="text-blue-600 text-[10px] font-extrabold uppercase tracking-widest bg-blue-50 px-3 py-1.5 rounded-full border border-blue-200 inline-flex items-center gap-1.5 mb-2">
            <Sparkles size={12} /> Agent Portal
          </span>
          <h2 className="text-2xl font-black tracking-tight text-blue-950 mt-1">Welcome Back</h2>
          <p className="text-xs text-slate-500 mt-1">Sign in to manage your luxury property portfolio</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-2xl text-xs font-semibold text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="text-blue-900 font-bold ml-1">Agent Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 text-slate-400" size={16} />
              <input 
                type="email" 
                required 
                placeholder="Enter your registered email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-3.5 text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none transition font-medium" 
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-blue-900 font-bold ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 text-slate-400" size={16} />
              <input 
                type="password" 
                required 
                placeholder="••••••••" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-3.5 text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none transition font-medium" 
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl transition-all shadow-lg cursor-pointer flex items-center justify-center gap-2 mt-6 text-sm active:scale-[0.98]"
          >
            {loading ? 'Authenticating...' : 'Access Dashboard'} <ArrowRight size={16} />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-200 text-center">
          <Link to="/" className="text-slate-500 hover:text-blue-600 text-xs transition font-semibold inline-flex items-center gap-1.5">
            ← Back to Public Website
          </Link>
        </div>

      </div>
    </div>
  );
}