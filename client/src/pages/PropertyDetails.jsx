import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Bed, Bath, Square, ArrowLeft, Calendar, Clock, User, Phone, Mail, ShieldCheck, X, Maximize2 } from 'lucide-react';

export default function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState('');
  const [modalImage, setModalImage] = useState(null);
  
  const [agentInfo, setAgentInfo] = useState({
    name: localStorage.getItem('name') || 'Kishan Patoriya',
    phone: localStorage.getItem('phone') || '+91 98765 43210',
    email: localStorage.getItem('email') || 'agent@rumh.com',
    designation: localStorage.getItem('designation') || 'Senior Luxury Specialist'
  });

  const [bookingData, setBookingData] = useState({
    userName: '',
    userEmail: '',
    phone: '',
    date: '',
    time: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchPropertyDetails();
  }, [id]);

  const fetchPropertyDetails = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/properties`);
      const found = res.data.find(p => p._id === id);
      setProperty(found);
      if (found) {
        const primaryImg = found.image 
          ? (found.image.startsWith('http') ? found.image : `http://localhost:5000${found.image}`)
          : (found.images && found.images.length > 0 ? (found.images[0].startsWith('http') ? found.images[0] : `http://localhost:5000${found.images[0]}`) : '');
        setActiveImage(primaryImg);
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching property details:", err);
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'phone') {
      const numericValue = value.replace(/\D/g, '');
      if (numericValue.length <= 10) {
        setBookingData({ ...bookingData, [name]: numericValue });
      }
    } else {
      setBookingData({ ...bookingData, [name]: value });
    }

    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateBooking = () => {
    let tempErrors = {};

    if (!bookingData.userName.trim()) {
      tempErrors.userName = 'Name is required.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!bookingData.userEmail.trim()) {
      tempErrors.userEmail = 'Email is required.';
    } else if (!emailRegex.test(bookingData.userEmail)) {
      tempErrors.userEmail = 'Please enter a valid email address.';
    }

    if (!bookingData.phone.trim()) {
      tempErrors.phone = 'Phone number is required.';
    } else if (bookingData.phone.length !== 10) {
      tempErrors.phone = 'Phone number must be exactly 10 digits.';
    }

    if (!bookingData.date) {
      tempErrors.date = 'Date is required.';
    }

    if (!bookingData.time) {
      tempErrors.time = 'Time is required.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    
    if (validateBooking()) {
      try {
        await axios.post('http://localhost:5000/api/bookings', {
          ...bookingData,
          propertyId: id,
          propertyTitle: property.title
        });
        alert('Viewing request submitted successfully! Our executive will contact you shortly.');
        setBookingData({ userName: '', userEmail: '', phone: '', date: '', time: '' });
      } catch (err) {
        alert('Failed to submit viewing request.');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 text-blue-950 flex items-center justify-center font-sans">
        <p className="text-blue-600 font-bold tracking-widest text-xs uppercase animate-pulse">Loading Luxury Estate...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center font-sans">
        <p className="text-slate-500 text-xs font-semibold">Property not found.</p>
      </div>
    );
  }

  const propertyImages = property.images && property.images.length > 0 
    ? property.images.map(img => img.startsWith('http') ? img : `http://localhost:5000${img}`)
    : [activeImage, activeImage, activeImage];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 px-6 lg:px-16 pt-32 pb-20 font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Full-Screen Image Lightbox Modal */}
      {modalImage && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xl flex items-center justify-center p-4">
          <button 
            onClick={() => setModalImage(null)}
            className="absolute top-6 right-6 bg-white hover:bg-slate-100 text-slate-900 p-3 rounded-full border border-slate-200 transition shadow-2xl z-50 cursor-pointer"
          >
            <X size={20} />
          </button>
          <div className="max-w-6xl max-h-[95vh] overflow-hidden rounded-3xl border border-slate-200 shadow-2xl p-2 bg-white">
            <img src={modalImage} alt="Fullscreen View" className="w-full h-full object-contain max-h-[85vh] rounded-2xl" />
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto">
        <Link to="/properties" className="inline-flex items-center gap-2 text-xs font-bold text-blue-600 mb-8 hover:text-blue-500 transition">
          <ArrowLeft size={16} /> Back to Portfolio
        </Link>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Images & Features */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Main Image Viewer */}
            <div className="space-y-4">
              <div 
                onClick={() => setModalImage(activeImage)}
                className="rounded-3xl overflow-hidden border border-slate-200 h-[450px] shadow-sm relative group cursor-pointer bg-white"
              >
                <img 
                  src={activeImage} 
                  alt={property.title} 
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-105" 
                />
                <div className="absolute inset-0 bg-blue-950/20 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <span className="bg-white/90 backdrop-blur-md text-blue-900 text-xs font-bold px-4 py-2 rounded-xl border border-slate-200 flex items-center gap-2 shadow-lg">
                    <Maximize2 size={14} /> Click to view full image
                  </span>
                </div>
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl border border-slate-200 text-[10px] font-black uppercase tracking-widest text-blue-600 shadow-sm">
                  Exclusive Listing
                </div>
              </div>

              {/* Thumbnail Row */}
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                {propertyImages.map((img, index) => (
                  <div 
                    key={index} 
                    onClick={() => setActiveImage(img)}
                    className={`rounded-2xl overflow-hidden border h-24 cursor-pointer transition-all duration-300 relative group bg-white ${
                      activeImage === img ? 'border-blue-600 ring-2 ring-blue-600/20 shadow-md' : 'border-slate-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                    <div 
                      onClick={(e) => { e.stopPropagation(); setModalImage(img); }}
                      className="absolute inset-0 bg-blue-950/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center"
                    >
                      <Maximize2 size={16} className="text-white" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Property Overview Card */}
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                  <p className="text-blue-600 text-xs font-bold mb-1.5 flex items-center gap-1.5"><MapPin size={14} /> {property.location}</p>
                  <h1 className="text-3xl font-black tracking-tight text-blue-950">{property.title}</h1>
                </div>
                <span className="text-2xl font-black bg-blue-50 text-blue-700 border border-blue-200 px-6 py-3 rounded-2xl shadow-sm">
                  ${property.price}M
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 py-6 border-y border-slate-100 text-center text-xs font-bold text-slate-700 mb-8">
                <div className="flex items-center justify-center gap-2"><Bed size={16} className="text-blue-600" /> {property.beds} Bedrooms</div>
                <div className="flex items-center justify-center gap-2 border-x border-slate-100"><Bath size={16} className="text-blue-600" /> {property.baths} Bathrooms</div>
                <div className="flex items-center justify-center gap-2"><Square size={16} className="text-blue-600" /> {property.sqft} sqft</div>
              </div>

              <h3 className="text-sm font-black text-blue-950 mb-3 tracking-wider uppercase">About This Masterpiece</h3>
              <p className="text-slate-600 text-xs leading-relaxed mb-8">
                {property.description || "An architectural masterpiece designed with premium high-end finishes, panoramic views, ultimate privacy, and world-class luxury living spaces crafted for elite homeowners."}
              </p>

              {/* LISTING AGENT CONTACT INFO BOX */}
              <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 font-black text-lg">
                    {agentInfo.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{agentInfo.name}</h4>
                    <p className="text-[11px] text-blue-600 font-bold">{agentInfo.designation}</p>
                    <p className="text-xs text-slate-600 mt-1 flex items-center gap-1.5"><Phone size={12} className="text-blue-600" /> {agentInfo.phone}</p>
                  </div>
                </div>
                <a href={`tel:${agentInfo.phone}`} className="bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-sm">
                  <Phone size={14} /> Call Agent
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Booking Form */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm sticky top-28">
              <h3 className="text-sm font-black text-blue-950 mb-2 flex items-center gap-2 uppercase tracking-wider">
                <Calendar size={16} className="text-blue-600" /> Schedule Private Viewing
              </h3>
              <p className="text-slate-500 text-xs mb-6 leading-relaxed">Select your preferred date and time for an exclusive guided executive tour.</p>
              
              <form onSubmit={handleBookingSubmit} className="space-y-4" noValidate>
                <div>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 text-slate-400" size={14} />
                    <input 
                      type="text" 
                      name="userName"
                      placeholder="Your Name" 
                      value={bookingData.userName} 
                      onChange={handleChange} 
                      className={`w-full bg-slate-50 border ${errors.userName ? 'border-red-500' : 'border-slate-200'} rounded-2xl pl-11 pr-4 py-3 text-xs text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none transition font-medium`} 
                    />
                  </div>
                  {errors.userName && <p className="text-red-600 text-[11px] mt-1 ml-2 font-semibold">{errors.userName}</p>}
                </div>

                <div>
                  <div className="relative">
                    <Mail className="absolute left-4 top-3.5 text-slate-400" size={14} />
                    <input 
                      type="email" 
                      name="userEmail"
                      placeholder="Email Address" 
                      value={bookingData.userEmail} 
                      onChange={handleChange} 
                      className={`w-full bg-slate-50 border ${errors.userEmail ? 'border-red-500' : 'border-slate-200'} rounded-2xl pl-11 pr-4 py-3 text-xs text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none transition font-medium`} 
                    />
                  </div>
                  {errors.userEmail && <p className="text-red-600 text-[11px] mt-1 ml-2 font-semibold">{errors.userEmail}</p>}
                </div>

                <div>
                  <div className="relative">
                    <Phone className="absolute left-4 top-3.5 text-slate-400" size={14} />
                    <input 
                      type="tel" 
                      name="phone"
                      placeholder="Phone Number (10 Digits)" 
                      maxLength="10"
                      value={bookingData.phone} 
                      onChange={handleChange} 
                      className={`w-full bg-slate-50 border ${errors.phone ? 'border-red-500' : 'border-slate-200'} rounded-2xl pl-11 pr-4 py-3 text-xs text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none transition font-medium`} 
                    />
                  </div>
                  {errors.phone && <p className="text-red-600 text-[11px] mt-1 ml-2 font-semibold">{errors.phone}</p>}
                </div>

                {/* Date & Time Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-3.5 text-blue-600 pointer-events-none" size={16} />
                    <input 
                      type="date" 
                      name="date"
                      value={bookingData.date} 
                      onChange={handleChange} 
                      className={`w-full bg-slate-50 border ${errors.date ? 'border-red-500' : 'border-slate-200'} rounded-2xl pl-10 pr-3 py-3 text-xs text-slate-800 focus:border-blue-600 focus:outline-none transition font-medium`} 
                    />
                  </div>
                  
                  <div className="relative">
                    <Clock className="absolute left-3.5 top-3.5 text-blue-600 pointer-events-none" size={16} />
                    <input 
                      type="time" 
                      name="time"
                      value={bookingData.time} 
                      onChange={handleChange} 
                      className={`w-full bg-slate-50 border ${errors.time ? 'border-red-500' : 'border-slate-200'} rounded-2xl pl-10 pr-3 py-3 text-xs text-slate-800 focus:border-blue-600 focus:outline-none transition font-medium`} 
                    />
                  </div>
                </div>

                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-2xl text-xs transition-all duration-300 shadow-md mt-3 flex items-center justify-center gap-2 cursor-pointer">
                  <ShieldCheck size={16} /> Confirm Private Tour
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}