import React from 'react';
import { Link } from 'react-router-dom';

import { 
  Building2, 
  Users, 
  Award, 
  ShieldCheck, 
  Globe, 
  Compass, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2 
} from 'lucide-react';

export default function About() {
  const stats = [
    { label: "Total Transactions", value: "$1.2B+" },
    { label: "Curated Estates", value: "350+" },
    { label: "Global Presence", value: "12 Cities" },
    { label: "Client Retention", value: "99.4%" },
  ];

  const team = [
    {
      name: "Marcus Vance",
      role: "Founder & Chief Executive",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
      bio: "Former luxury architectural consultant with 18+ years navigating prime global estate markets."
    },
    {
      name: "Elena Rostova",
      role: "Head of Global Acquisitions",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
      bio: "Specializes in high-net-worth portfolio diversification and waterfront residential acquisitions."
    },
    {
      name: "Devon Sinclair",
      role: "Principal Architectural Director",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      bio: "Award-winning modernist designer reviewing structural uniqueness and craftsmanship for Real Estate."
    }
  ];

  const pillars = [
    {
      icon: <Sparkles className="text-blue-600" size={24} />,
      title: "Unrivaled Architectural Taste",
      desc: "We do not list inventory in bulk. Every residence is hand-selected based on design distinction, privacy, and long-term prestige."
    },
    {
      icon: <ShieldCheck className="text-blue-600" size={24} />,
      title: "Absolute Discretion & Privacy",
      desc: "We serve global figures, entrepreneurs, and discerning families with private off-market deals and strict non-disclosure compliance."
    },
    {
      icon: <Globe className="text-blue-600" size={24} />,
      title: "Global Reach & Local Mastery",
      desc: "Our advisors possess deep on-the-ground intelligence across high-demand coastal regions, metropolitan centers, and private retreats."
    },
    {
      icon: <Award className="text-blue-600" size={24} />,
      title: "End-to-End Concierge Advisory",
      desc: "From initial private viewings and structural audits to legal conveyance, our team manages every nuance seamlessly."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white flex flex-col justify-between">
      
    

      {/* 2. Hero Header */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden bg-white border-b border-slate-200">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-blue-600 text-xs font-bold uppercase tracking-widest bg-blue-50 px-4 py-1.5 rounded-full border border-blue-200 inline-block mb-6 shadow-sm">
            The GharSetu Legacy
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-blue-950">
            Crafting the Standard of <br />
            <span className="text-blue-600 font-serif italic font-normal">Modern Luxury Living.</span>
          </h1>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            GharSetu was founded on a singular premise: extraordinary architecture should be matched with an equally refined buying and advisory experience.
          </p>
        </div>
      </section>

      {/* 3. Our Story Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          <div className="relative group">
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-700"></div>
            <div className="relative h-[450px] md:h-[520px] rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-white">
              <img 
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80" 
                alt="Luxury Estate Architecture" 
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 backdrop-blur-md rounded-xl border border-slate-200 shadow-md">
                <p className="text-xs text-blue-600 uppercase tracking-widest font-bold mb-1">Architectural Philosophy</p>
                <p className="text-sm text-slate-800 font-medium">"A home is not merely an asset; it is the ultimate sanctuary of your life's accomplishments."</p>
              </div>
            </div>
          </div>

          <div>
            <span className="text-blue-600 text-xs font-bold uppercase tracking-wider mb-2 block">Our Origin</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-6 tracking-tight text-blue-950">
              Bridging Visionary Architecture & Global Discretion
            </h2>
            <div className="space-y-4 text-slate-600 text-sm md:text-base leading-relaxed">
              <p>
                Founded in California with a global footprint, GharSetu emerged to serve individuals who view residential living as an art form. Traditional real estate brokerage models frequently prioritize volume over refinement. We reversed this equation.
              </p>
              <p>
                Every estate represented by GharSetu undergoes a detailed structural, environmental, and design audit. We curate exclusively for high-caliber aesthetics, superior build quality, and prime geographic positioning.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-blue-600 shrink-0" />
                <span className="text-sm font-semibold text-slate-700">Pre-Vetted Legal Titles</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-blue-600 shrink-0" />
                <span className="text-sm font-semibold text-slate-700">Private Off-Market Portfolios</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-blue-600 shrink-0" />
                <span className="text-sm font-semibold text-slate-700">Architectural Verification</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-blue-600 shrink-0" />
                <span className="text-sm font-semibold text-slate-700">VIP Private Aircraft Viewings</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Numbers & Stats Section */}
      <section className="bg-white py-16 px-6 border-y border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((item, idx) => (
            <div key={idx} className="p-4">
              <h3 className="text-3xl md:text-5xl font-extrabold text-blue-900 mb-2">{item.value}</h3>
              <p className="text-slate-500 text-xs md:text-sm uppercase tracking-wider font-semibold">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Our 4 Pillars of Excellence */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-blue-600 text-xs font-bold uppercase tracking-wider block mb-2">Core Principles</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4">The GharSetu Standard</h2>
          <p className="text-slate-500 text-sm md:text-base">How we elevate every facet of your luxury acquisition journey.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((pillar, index) => (
            <div 
              key={index}
              className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm hover:border-blue-400 transition duration-300 group"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300 border border-blue-100">
                {pillar.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-900 transition">{pillar.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Leadership & Advisory Section */}
      <section className="bg-blue-950 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-blue-300 text-xs font-bold uppercase tracking-wider block mb-2">Leadership</span>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Meet the Curators</h2>
            <p className="text-blue-200 text-sm md:text-base">Guided by veteran architectural analysts and private market brokers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div 
                key={index}
                className="bg-blue-900/40 rounded-3xl overflow-hidden border border-blue-800 hover:border-blue-500 transition duration-300"
              >
                <div className="h-72 overflow-hidden relative bg-blue-900">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-transparent to-transparent"></div>
                </div>
                <div className="p-6">
                  <h4 className="text-lg font-bold text-white mb-1">{member.name}</h4>
                  <p className="text-blue-300 text-xs font-bold uppercase tracking-wider mb-4">{member.role}</p>
                  <p className="text-blue-200/80 text-xs leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Call To Action (CTA) Banner */}
      <section className="py-20 px-6 max-w-5xl mx-auto w-full">
        <div className="bg-white border border-slate-200 shadow-xl p-10 md:p-14 rounded-3xl text-center relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4">Ready to Acquire Your Next Landmark?</h2>
            <p className="text-slate-600 text-sm md:text-base mb-8">
              Connect privately with our principal acquisitions desk to schedule confidential estate viewings.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/login"
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-3.5 rounded-full text-sm transition shadow-lg flex items-center justify-center gap-2"
              >
                Book Private Consultation <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

     

    </div>
  );
}