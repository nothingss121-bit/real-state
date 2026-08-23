import React, { useState, useEffect } from 'react';
import { MapPin, Bed, Bath, Square, Search, ArrowRight, ShieldCheck, Award, Users, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFeaturedProperties();
  }, []);

  const fetchFeaturedProperties = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/properties');
      setProperties(response.data.slice(0, 3));
      setLoading(false);
    } catch (err) {
      console.error("Error fetching properties for home page:", err);
      setLoading(false);
    }
  };

  const testimonials = [
    {
      id: 1,
      name: "Alexander Wright",
      role: "Tech Entrepreneur",
      comment: "Real Estate helped me find my dream Beverly Hills villa effortlessly. Exceptional service and absolute professionalism.",
      rating: 5
    },
    {
      id: 2,
      name: "Sophia Sterling",
      role: "Investment Banker",
      comment: "The level of luxury curation and attention to detail is unmatched. Truly a premium real estate experience.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      
      {/* 2. Hero Section with Search Bar */}
      <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center text-center px-6 pt-28 pb-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80" 
            alt="Luxury Villa" 
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950/70 via-blue-900/50 to-slate-50"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center mb-12">
          <span className="text-blue-600 bg-blue-100 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest mb-4 shadow-sm">
            Trusted Real Estate Portal
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 leading-tight text-white drop-shadow-sm">
            Your Dream Home, Your <br />
            <span className="text-blue-300 font-serif italic font-normal">Needs Met.</span>
          </h1>
          <p className="text-blue-100 text-sm md:text-base max-w-lg mb-8 tracking-wide">
            Explore exclusive luxury properties in prime locations with a seamless, secure experience.
          </p>
        </div>

        {/* Floating Search Bar */}
        <div className="relative z-10 w-full max-w-3xl bg-white/90 backdrop-blur-md border border-slate-200 p-4 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-4 items-center">
          <div className="flex-1 w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-left">
            <label className="block text-xs text-blue-900 font-bold uppercase tracking-wider mb-1">Location</label>
            <select className="w-full bg-transparent text-slate-800 text-sm focus:outline-none cursor-pointer font-medium">
              <option>Beverly Hills, California</option>
              <option>Malibu, California</option>
              <option>Jamnagar, Gujarat</option>
            </select>
          </div>

          <div className="flex-1 w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-left">
            <label className="block text-xs text-blue-900 font-bold uppercase tracking-wider mb-1">Property Type</label>
            <select className="w-full bg-transparent text-slate-800 text-sm focus:outline-none cursor-pointer font-medium">
              <option>Luxury Villa</option>
              <option>Beachfront Estate</option>
              <option>Modern Penthouse</option>
            </select>
          </div>

          <Link to="/properties" className="w-full md:w-auto bg-blue-900 hover:bg-blue-800 text-white font-bold px-8 py-4 rounded-xl transition duration-300 flex items-center justify-center gap-2 shadow-lg">
            <Search size={18} /> Search
          </Link>
        </div>
      </section>

      {/* 3. Stats Section */}
      <section className="border-y border-slate-200 bg-white py-12 px-6 shadow-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-1">$500M+</h3>
            <p className="text-slate-500 text-sm font-semibold">Properties Sold</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-1">1,200+</h3>
            <p className="text-slate-500 text-sm font-semibold">Luxury Homes</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-1">98%</h3>
            <p className="text-slate-500 text-sm font-semibold">Satisfied Clients</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-1">15+</h3>
            <p className="text-slate-500 text-sm font-semibold">Global Awards</p>
          </div>
        </div>
      </section>

      {/* 4. Featured Properties Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-blue-950 mb-3">Featured Properties</h2>
          <p className="text-slate-500 max-w-md mx-auto text-sm">Handpicked luxury listings uploaded by our executive agents.</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-blue-900 text-xs font-bold uppercase tracking-widest animate-pulse">Loading Featured Listings...</p>
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-slate-300 rounded-3xl bg-white shadow-sm">
            <p className="text-slate-500 text-xs">No properties published by agents yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {properties.map((item) => {
              const mainImg = item.images && item.images.length > 0 
                ? (item.images[0].startsWith('http') ? item.images[0] : `http://localhost:5000${item.images[0]}`)
                : (item.image && item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`);

              return (
                <div key={item._id} className="bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200 hover:border-blue-400 transition-all duration-300 group flex flex-col justify-between">
                  <div>
                    <div className="relative h-64 overflow-hidden bg-slate-100">
                      <img 
                        src={mainImg} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <span className="absolute bottom-3 right-3 bg-blue-900 text-white font-bold px-3 py-1 rounded-lg text-sm shadow-md">
                        ${item.price}M
                      </span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-blue-900 transition">{item.title}</h3>
                      <p className="text-slate-500 text-sm mb-5 flex items-center gap-1">
                        <MapPin size={14} className="text-blue-600" /> {item.location}
                      </p>
                      
                      <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-600 font-semibold">
                        <span className="flex items-center gap-1"><Bed size={14} className="text-blue-600" /> {item.beds} Beds</span>
                        <span className="flex items-center gap-1"><Bath size={14} className="text-blue-600" /> {item.baths} Baths</span>
                        <span className="flex items-center gap-1"><Square size={14} className="text-blue-600" /> {item.sqft} sqft</span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <Link to={`/properties/${item._id}`} className="w-full bg-slate-100 hover:bg-blue-900 text-blue-950 hover:text-white font-bold py-3 rounded-xl transition text-xs flex items-center justify-center gap-2 border border-slate-200">
                      View Details <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 5. Why Choose Us Section */}
      <section className="bg-blue-950 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">Why Choose GharSetu</h2>
            <p className="text-blue-200 text-sm">We redefine luxury real estate with transparency, trust, and exclusivity.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-blue-900/50 p-8 rounded-2xl border border-blue-800/80 hover:border-blue-400 transition">
              <div className="w-12 h-12 bg-blue-600/20 text-blue-300 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Verified Luxury Listings</h3>
              <p className="text-blue-200 text-sm">Every estate goes through rigorous legal and architectural verification before listing.</p>
            </div>

            <div className="bg-blue-900/50 p-8 rounded-2xl border border-blue-800/80 hover:border-blue-400 transition">
              <div className="w-12 h-12 bg-blue-600/20 text-blue-300 rounded-xl flex items-center justify-center mb-6">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Expert Advisory</h3>
              <p className="text-blue-200 text-sm">Work closely with top-tier real estate agents having years of elite market experience.</p>
            </div>

            <div className="bg-blue-900/50 p-8 rounded-2xl border border-blue-800/80 hover:border-blue-400 transition">
              <div className="w-12 h-12 bg-blue-600/20 text-blue-300 rounded-xl flex items-center justify-center mb-6">
                <Users size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Tailored Experience</h3>
              <p className="text-blue-200 text-sm">Personalized property viewings and private consultations tailored around your schedule.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Testimonials Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-3">What Our Clients Say</h2>
          <p className="text-slate-500 text-sm">Hear from individuals who found their dream sanctuaries with us.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((item) => (
            <div key={item.id} className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative">
              <div className="flex gap-1 text-amber-500 mb-4">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-slate-700 italic mb-6 text-sm md:text-base">"{item.comment}"</p>
              <div>
                <h4 className="font-bold text-blue-950">{item.name}</h4>
                <p className="text-xs text-blue-600 font-semibold">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}