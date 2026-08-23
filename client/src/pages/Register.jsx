import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/register', formData);
      alert('Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed!');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex items-center justify-center px-6 pt-20 selection:bg-blue-600 selection:text-white">
      <div className="bg-white border border-slate-200 p-8 rounded-3xl w-full max-w-md shadow-xl relative overflow-hidden">
        
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <h2 className="text-2xl font-extrabold text-blue-950 mb-2 text-center">Create Account</h2>
        <p className="text-slate-500 text-xs text-center mb-6">Join RUMH for exclusive luxury real estate access[cite: 7].</p>

        {error && <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-xl text-xs mb-4 font-semibold text-center">{error}</div>}

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-xs text-blue-900 font-bold mb-1">Full Name</label>
            <input 
              type="text" 
              name="name" 
              required 
              placeholder="Alexander Wright"
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 font-medium"
            />
          </div>
          <div>
            <label className="block text-xs text-blue-900 font-bold mb-1">Email Address</label>
            <input 
              type="email" 
              name="email" 
              required 
              placeholder="alexander@example.com"
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 font-medium"
            />
          </div>
          <div>
            <label className="block text-xs text-blue-900 font-bold mb-1">Password</label>
            <input 
              type="password" 
              name="password" 
              required 
              placeholder="••••••••"
              onChange={handleChange}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 font-medium"
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl transition text-sm shadow-md cursor-pointer">
            Sign Up
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 mt-6 font-semibold">
          Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
}