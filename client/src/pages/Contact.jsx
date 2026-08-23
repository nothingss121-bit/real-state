import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, ShieldCheck, Clock, ArrowRight } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'Prime Villa Acquisition',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Agar field phone hai, toh sirf numbers allow karein aur max 10 digits tak restrict karein[cite: 13]
    if (name === 'phone') {
      const numericValue = value.replace(/\D/g, ''); // Non-digit characters remove karein[cite: 13]
      if (numericValue.length <= 10) {
        setFormData({ ...formData, [name]: numericValue });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }

    // Jaise hi user type karega, uska error remove ho jayega[cite: 13]
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    let tempErrors = {};
    
    // Name validation[cite: 13]
    if (!formData.name.trim()) {
      tempErrors.name = 'Full name is required.';
    }

    // Email validation[cite: 13]
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required.';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address (e.g., name@example.com).';
    }

    // Phone validation (Exact 10 digits check)[cite: 13]
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required.';
    } else if (formData.phone.length !== 10) {
      tempErrors.phone = 'Phone number must be exactly 10 digits.';
    }

    // Message validation[cite: 13]
    if (!formData.message.trim()) {
      tempErrors.message = 'Message criteria is required.';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      console.log("Contact form submitted successfully:", formData);
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white flex flex-col justify-between">

      

      {/* Main Content */}
      <main className="flex-1 pt-36 pb-24 px-6 max-w-7xl mx-auto w-full">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-blue-600 text-xs font-bold uppercase tracking-widest bg-blue-50 px-4 py-1.5 rounded-full border border-blue-200 inline-block mb-6 shadow-sm">
            Direct Concierge Desk
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-blue-950">
            Connect With Our <span className="text-blue-600 font-serif italic font-normal">Advisors</span>
          </h1>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Whether inquiring about an off-market estate or scheduling a private viewing, our acquisition partners are available with absolute discretion.
          </p>
        </div>

        {/* Grid Layout: Contact Info & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start mb-20">
          
          {/* Left Column: Contact Details & Offices */}
          <div className="lg:col-span-1 space-y-8">
            
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
              <h3 className="text-xl font-bold mb-6 text-blue-950">Global Acquisitions</h3>
              
              <div className="space-y-6 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0 border border-blue-100">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Beverly Hills Flagship Desk</p>
                    <p className="text-slate-500 text-xs mt-1">Wilshire Boulevard, Suite 1200, Beverly Hills, CA</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0 border border-blue-100">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Private Line</p>
                    <p className="text-slate-500 text-xs mt-1">+1 (800) 932-Real Estate (7864)</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center shrink-0 border border-blue-100">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Confidential Inquiry</p>
                    <p className="text-slate-500 text-xs mt-1">concierge@Real Estate-luxury.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 p-6 rounded-3xl flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0 border border-emerald-100">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-1">Strict Non-Disclosure</h4>
                <p className="text-xs text-slate-500">All client communications and financial disclosures are protected under strict NDA compliance.</p>
              </div>
            </div>

          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-2 bg-white border border-slate-200 p-8 md:p-10 rounded-3xl shadow-sm relative overflow-hidden">
            <h3 className="text-2xl font-extrabold text-blue-950 mb-2">Private Consultation Request</h3>
            <p className="text-slate-500 text-sm mb-8">Fill out the brief form below and an acquisitions director will connect within 2 hours.</p>

            {submitted ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-8 rounded-2xl text-center space-y-3">
                <h4 className="text-xl font-bold">Inquiry Received Successfully</h4>
                <p className="text-sm text-slate-600">Thank you, {formData.name}. Our principal advisory desk has received your request and will contact you shortly.</p>
                <button 
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', interest: 'Prime Villa Acquisition', message: '' });
                  }}
                  className="mt-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition cursor-pointer shadow-sm"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs text-blue-900 font-bold uppercase tracking-wider mb-2">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      placeholder="Alexander Wright"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full bg-slate-50 border ${errors.name ? 'border-red-500' : 'border-slate-200'} rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition font-medium`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1.5 font-semibold">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-blue-900 font-bold uppercase tracking-wider mb-2">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="alexander@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full bg-slate-50 border ${errors.email ? 'border-red-500' : 'border-slate-200'} rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition font-medium`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1.5 font-semibold">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs text-blue-900 font-bold uppercase tracking-wider mb-2">Phone Number (10 Digits)</label>
                    <input 
                      type="text" 
                      name="phone"
                      placeholder="9876543210"
                      maxLength="10"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full bg-slate-50 border ${errors.phone ? 'border-red-500' : 'border-slate-200'} rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition font-medium`}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1.5 font-semibold">{errors.phone}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-blue-900 font-bold uppercase tracking-wider mb-2">Area of Interest</label>
                    <select 
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-blue-600 transition font-medium cursor-pointer"
                    >
                      <option value="Prime Villa Acquisition">Prime Villa Acquisition</option>
                      <option value="Off-Market Estates">Off-Market Estates</option>
                      <option value="Architectural Curation">Architectural Curation</option>
                      <option value="Legal & Title Advisory">Legal & Title Advisory</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-blue-900 font-bold uppercase tracking-wider mb-2">Message / Specific Criteria</label>
                  <textarea 
                    name="message"
                    rows="4"
                    placeholder="Mention specific locations, budget range, or property specifications..."
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full bg-slate-50 border ${errors.message ? 'border-red-500' : 'border-slate-200'} rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition resize-none font-medium`}
                  ></textarea>
                  {errors.message && <p className="text-red-500 text-xs mt-1.5 font-semibold">{errors.message}</p>}
                </div>

                <button 
                  type="submit" 
                  className="user-submit-btn w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-xl transition duration-300 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  Submit Confidential Inquiry <Send size={16} />
                </button>
              </form>
            )}

          </div>

        </div>

      </main>

      

    </div>
  );
}