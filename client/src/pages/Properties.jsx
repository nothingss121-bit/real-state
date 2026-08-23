import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Building, MapPin, Bed, Bath, Square, ArrowRight, Search, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBeds, setSelectedBeds] = useState('All');

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/properties');
      setProperties(response.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching properties:", err);
      setLoading(false);
    }
  };

  const filteredProperties = properties.filter((prop) => {
    const title = prop.title ? String(prop.title).toLowerCase() : '';
    const location = prop.location ? String(prop.location).toLowerCase() : '';
    const query = searchTerm.toLowerCase();

    const matchesSearch = title.includes(query) || location.includes(query);
    const matchesBeds = selectedBeds === 'All' || String(prop.beds) === selectedBeds;

    return matchesSearch && matchesBeds;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 text-blue-950 flex items-center justify-center font-sans">
        <p className="text-blue-600 text-sm font-bold uppercase tracking-widest animate-pulse">Loading Luxury Estates...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between selection:bg-blue-600 selection:text-white">
      
      

      <div className="flex-grow px-6 lg:px-12 pt-32 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-widest bg-blue-50 px-4 py-1.5 rounded-full border border-blue-200 inline-block mb-3 shadow-sm">
              Exclusive Collection
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-blue-950">Curated Luxury Properties</h1>
          </div>

          <div className="bg-white border border-slate-200 p-4 rounded-2xl mb-10 flex flex-col md:flex-row gap-4 items-center justify-between shadow-sm">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3.5 top-3 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search by title or location..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 font-medium"
              />
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
              <span className="text-xs text-slate-600 font-semibold flex items-center gap-1 shrink-0"><SlidersHorizontal size={14} className="text-blue-600" /> Beds:</span>
              {['All', '1', '2', '3', '4', '5'].map((beds) => (
                <button
                  key={beds}
                  onClick={() => setSelectedBeds(beds)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition shrink-0 cursor-pointer ${
                    selectedBeds === beds ? 'bg-blue-600 text-white font-bold shadow-sm' : 'bg-slate-50 text-slate-700 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {beds === 'All' ? 'All' : `${beds} Beds`}
                </button>
              ))}
            </div>
          </div>

          {filteredProperties.length === 0 ? (
            <div className="text-center bg-white border border-slate-200 rounded-3xl p-12 max-w-md mx-auto shadow-sm">
              <Building size={40} className="mx-auto text-blue-600 mb-4 opacity-60" />
              <h3 className="text-lg font-bold text-slate-900">No Properties Found</h3>
              <p className="text-xs text-slate-500 mt-2">Try adjusting your search query or bed filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProperties.map((prop) => {
                const mainImg = prop.image 
                  ? (prop.image.startsWith('http') ? prop.image : `http://localhost:5000${prop.image}`)
                  : (prop.images && prop.images.length > 0 ? (prop.images[0].startsWith('http') ? prop.images[0] : `http://localhost:5000${prop.images[0]}`) : 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800');

                return (
                  <div key={prop._id} className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group">
                    <div>
                      <div className="relative h-64 overflow-hidden bg-slate-100">
                        <img 
                          src={mainImg} 
                          alt={prop.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <div className="absolute top-4 right-4 bg-blue-950/80 backdrop-blur-md text-white font-bold px-3.5 py-1.5 rounded-full text-xs border border-blue-800 shadow-md">
                          ${prop.price}M
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-1 text-slate-500 text-xs mb-2 font-medium">
                          <MapPin size={14} className="text-blue-600" /> {prop.location}
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-slate-900 group-hover:text-blue-900 transition">{prop.title}</h3>
                        <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 text-center text-xs text-slate-600 font-semibold">
                          <div className="flex items-center justify-center gap-1"><Bed size={13} className="text-blue-600" /> {prop.beds} Beds</div>
                          <div className="border-x border-slate-100 flex items-center justify-center gap-1"><Bath size={13} className="text-blue-600" /> {prop.baths} Baths</div>
                          <div className="flex items-center justify-center gap-1"><Square size={13} className="text-blue-600" /> {prop.sqft} sqft</div>
                        </div>
                      </div>
                    </div>
                    <div className="px-6 pb-6 pt-2">
                      <Link to={`/properties/${prop._id}`} className="w-full bg-slate-100 hover:bg-blue-600 text-blue-950 hover:text-white font-bold py-3 rounded-xl transition text-xs flex items-center justify-center gap-2 border border-slate-200 shadow-sm">
                        View Details <ArrowRight size={14} />
                      </Link> 
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      
    </div>
  );
}