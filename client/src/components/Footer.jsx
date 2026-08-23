import React, { useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import axios from 'axios';
import logoImage from '../assets/logo.png';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    try {
      await axios.post('http://localhost:5000/api/newsletter', { email });
      alert('Subscribed successfully!');
      setEmail('');
    } catch (err) {
      alert(err.response?.data?.message || 'Subscription failed or already subscribed.');
    }
  };

  return (
    <footer className="bg-blue-600 border-t border-blue-500 text-white pt-16 pb-8 px-6 shadow-xl">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Brand Info with Logo */}
        <div>
          <div className="mb-4">
            <img 
              src={logoImage} 
              alt="GharSetu Logo" 
              className="h-16 w-auto object-contain filter brightness-0 invert" 
            />
          </div>
          <p className="text-blue-100 text-sm leading-relaxed mb-6 font-medium">
            Your premier destination for luxury real estate and exclusive architectural masterpieces worldwide.
          </p>
          <div className="flex items-center gap-3 text-white text-sm font-semibold">
            <MapPin size={18} className="text-blue-200 shrink-0" />
            <span>Jamnagar, Gujarat, India</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-black mb-4 text-xs tracking-widest uppercase">Quick Links</h4>
          <ul className="space-y-3 text-sm text-blue-100 font-semibold">
            <li><a href="#home" className="hover:text-white transition">Home</a></li>
            <li><a href="#about" className="hover:text-white transition">About Us</a></li>
            <li><a href="#properties" className="hover:text-white transition">Properties</a></li>
            <li><a href="#services" className="hover:text-white transition">Services</a></li>
            <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-black mb-4 text-xs tracking-widest uppercase">Contact Us</h4>
          <ul className="space-y-3 text-sm text-blue-100 font-semibold">
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-blue-200" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-blue-200" />
              <span>support@gharsetu.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-black mb-4 text-xs tracking-widest uppercase">Newsletter</h4>
          <p className="text-sm text-blue-100 mb-4 font-medium">Subscribe to receive exclusive luxury listings and updates.</p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email" 
              className="bg-blue-700 border border-blue-400 rounded-xl px-4 py-3 text-sm text-white placeholder-blue-200 focus:outline-none focus:border-white w-full transition shadow-sm font-medium" 
            />
            <button type="submit" className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-3 rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-md cursor-pointer">
              Subscribe <ArrowRight size={16} />
            </button>
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto border-t border-blue-500/80 pt-6 text-center text-xs text-blue-200 font-semibold">
        © {new Date().getFullYear()} GharSetu. All rights reserved.
      </div>
    </footer>
  );
}