import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { PlusCircle, Trash2, Building, LogOut, Upload, Sparkles, Users, Filter, MessageSquare, Mail, Eye, X } from 'lucide-react';

export default function AdminDashboard() {
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [subscribers, setSubscribers] = useState([]);
  const [selectedAgentCategory, setSelectedAgentCategory] = useState('All');
  
  // State for viewing a specific property
  const [viewingProperty, setViewingProperty] = useState(null);
  
  // Agents fetched from database
  const [agents, setAgents] = useState([]);
  
  const [activeTab, setActiveTab] = useState('inventory');
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    price: '',
    beds: '',
    baths: '',
    sqft: '',
    description: ''
  });

  const [imageFiles, setImageFiles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProperties();
    fetchBookings();
    fetchInquiries();
    fetchSubscribers();
    fetchAgents(); // Fetch agents from backend
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/properties');
      setProperties(response.data);
    } catch (err) {
      console.error("Error fetching properties:", err);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/bookings');
      setBookings(response.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  const fetchInquiries = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/contact');
      setInquiries(response.data);
    } catch (err) {
      console.error("Error fetching contact inquiries:", err);
    }
  };

  const fetchSubscribers = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/newsletter');
      setSubscribers(response.data);
    } catch (err) {
      console.error("Error fetching subscribers:", err);
    }
  };

  // Fetch agents from backend API
  const fetchAgents = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/agents');
      const formattedAgents = response.data.map(ag => ({
        id: ag._id,
        name: ag.name,
        email: ag.email,
        designation: ag.designation || 'Senior Luxury Specialist',
        phone: ag.phone || '+91 98765 43210',
        location: ag.location || 'Jamnagar, Gujarat'
      }));
      setAgents(formattedAgents);
    } catch (err) {
      console.error("Error fetching agents:", err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImageFiles(e.target.files);
  };

  const handleAddProperty = async (e) => {
    e.preventDefault();
    
    // Explicitly force Admin details for properties added from Admin Dashboard
    const currentAdminEmail = 'admin@gmail.com';
    const currentAdminName = 'Admin';

    const data = new FormData();
    data.append('title', formData.title);
    data.append('location', formData.location);
    data.append('price', formData.price);
    data.append('beds', formData.beds);
    data.append('baths', formData.baths);
    data.append('sqft', formData.sqft);
    data.append('description', formData.description || '');
    data.append('agentEmail', currentAdminEmail);
    data.append('agentName', currentAdminName);
    
    for (let i = 0; i < imageFiles.length; i++) {
      data.append('images', imageFiles[i]);
    }

    try {
      await axios.post('http://localhost:5000/api/properties', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Property published successfully!');
      setFormData({ title: '', location: '', price: '', beds: '', baths: '', sqft: '', description: '' });
      setImageFiles([]);
      fetchProperties();
      setActiveTab('inventory');
    } catch (err) {
      console.error("Error adding property:", err);
      alert('Failed to publish property');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to remove this property?")) {
      try {
        await axios.delete(`http://localhost:5000/api/properties/${id}`);
        fetchProperties();
      } catch (err) {
        console.error("Error deleting property:", err);
      }
    }
  };

  const handleDeleteAgent = async (id) => {
    if (window.confirm("Are you sure you want to remove this agent?")) {
      try {
        await axios.delete(`http://localhost:5000/api/agents/${id}`);
        fetchAgents();
      } catch (err) {
        console.error("Error deleting agent:", err);
      }
    }
  };

  const handleDeleteInquiry = async (id) => {
    if (window.confirm("Are you sure you want to delete this inquiry?")) {
      try {
        await axios.delete(`http://localhost:5000/api/contact/${id}`);
        fetchInquiries();
      } catch (err) {
        console.error("Error deleting inquiry:", err);
      }
    }
  };

  const handleDeleteSubscriber = async (id) => {
    if (window.confirm("Are you sure you want to remove this subscriber?")) {
      try {
        await axios.delete(`http://localhost:5000/api/newsletter/${id}`);
        fetchSubscribers();
      } catch (err) {
        console.error("Error deleting subscriber:", err);
      }
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/admin-login');
  };

  const filteredAgents = selectedAgentCategory === 'All' 
    ? agents 
    : agents.filter(ag => ag.designation === selectedAgentCategory);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex selection:bg-blue-600 selection:text-white">
      
      {/* Sidebar */}
      <aside className="w-72 bg-blue-950 text-white p-8 flex flex-col justify-between hidden md:flex fixed h-full z-20 shadow-lg">
        <div>
          <div className="mb-12">
            <span className="text-blue-300 text-[10px] font-extrabold uppercase tracking-widest bg-blue-900/80 px-3 py-1.5 rounded-full border border-blue-800 inline-flex items-center gap-1.5 mb-3">
              <Sparkles size={12} /> Executive Portal
            </span>
            <h2 className="text-xl font-black tracking-tight text-white">RUMH Suite</h2>
          </div>

          <nav className="space-y-2.5">
            <button 
              onClick={() => setActiveTab('inventory')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                activeTab === 'inventory' ? 'bg-blue-600 text-white shadow-md' : 'text-blue-200 hover:bg-blue-900 hover:text-white'
              }`}
            >
              <Building size={16} /> All Agents Properties ({properties.length})
            </button>

            <button 
              onClick={() => setActiveTab('add')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                activeTab === 'add' ? 'bg-blue-600 text-white shadow-md' : 'text-blue-200 hover:bg-blue-900 hover:text-white'
              }`}
            >
              <PlusCircle size={16} /> Add New Estate
            </button>

            <button 
              onClick={() => setActiveTab('agents')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                activeTab === 'agents' ? 'bg-blue-600 text-white shadow-md' : 'text-blue-200 hover:bg-blue-900 hover:text-white'
              }`}
            >
              <Users size={16} /> Agents Directory 
              <span className="ml-auto bg-blue-900 px-2 py-0.5 rounded-lg text-[10px]">{agents.length}</span>
            </button>

            <button 
              onClick={() => setActiveTab('inquiries')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                activeTab === 'inquiries' ? 'bg-blue-600 text-white shadow-md' : 'text-blue-200 hover:bg-blue-900 hover:text-white'
              }`}
            >
              <MessageSquare size={16} /> Contact Inquiries 
              <span className="ml-auto bg-blue-900 px-2 py-0.5 rounded-lg text-[10px]">{inquiries.length}</span>
            </button>

            <button 
              onClick={() => setActiveTab('subscribers')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                activeTab === 'subscribers' ? 'bg-blue-600 text-white shadow-md' : 'text-blue-200 hover:bg-blue-900 hover:text-white'
              }`}
            >
              <Mail size={16} /> Subscribers 
              <span className="ml-auto bg-blue-900 px-2 py-0.5 rounded-lg text-[10px]">{subscribers.length}</span>
            </button>
          </nav>
        </div>

        <div>
          <button onClick={handleLogout} className="w-full bg-red-600 hover:bg-red-500 text-white px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm">
            <LogOut size={16} /> Secure Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-72 p-6 lg:p-12 pt-28">
        <div className="max-w-5xl mx-auto">

          {/* Tab 1: Property Inventory */}
          {activeTab === 'inventory' && (
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
              <h2 className="text-xl font-black mb-8 flex items-center gap-2.5 text-blue-950">
                <Building size={20} className="text-blue-600" /> All Agents Property Inventory ({properties.length})
              </h2>
              {properties.length === 0 ? (
                <div className="text-center py-16 border border-dashed border-slate-300 rounded-2xl bg-slate-50">
                  <p className="text-slate-500 text-xs">No luxury properties listed in the inventory yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {properties.map((prop) => (
                    <div key={prop._id} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex items-center justify-between gap-4 shadow-sm">
                      <div className="flex items-center gap-4">
                        <img src={prop.image && prop.image.startsWith('http') ? prop.image : `http://localhost:5000${prop.image}`} alt={prop.title} className="w-16 h-16 object-cover rounded-xl border border-slate-200" />
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{prop.title}</h4>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {prop.location} • <span className="text-blue-600 font-semibold">Agent: {prop.agentName || 'Admin'}</span>
                          </p>
                          <p className="text-xs font-black text-emerald-600 mt-1">${prop.price}M</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={() => setViewingProperty(prop)} 
                          className="bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white p-3 rounded-xl transition border border-blue-200 cursor-pointer"
                          title="View Property Details"
                        >
                          <Eye size={16} />
                        </button>
                        
                        <button 
                          onClick={() => handleDelete(prop._id)} 
                          className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white p-3 rounded-xl transition border border-red-200 cursor-pointer"
                          title="Delete Property"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Add New Estate */}
          {activeTab === 'add' && (
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm max-w-2xl mx-auto">
              <h2 className="text-xl font-black mb-6 flex items-center gap-2.5 text-blue-950">
                <PlusCircle size={20} className="text-blue-600" /> Publish New Estate
              </h2>
              <form onSubmit={handleAddProperty} className="space-y-4 text-xs">
                <input type="text" name="title" required placeholder="Estate Title" value={formData.title} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium" />
                <input type="text" name="location" required placeholder="Prime Location" value={formData.location} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" name="price" required placeholder="Price ($M)" value={formData.price} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium" />
                  <input type="number" name="sqft" required placeholder="Square Feet" value={formData.sqft} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="number" name="beds" required placeholder="Bedrooms" value={formData.beds} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium" />
                  <input type="number" name="baths" required placeholder="Bathrooms" value={formData.baths} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium" />
                </div>
                <input type="file" name="images" accept="image/*" multiple required onChange={handleFileChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-slate-600 file:mr-4 file:py-1 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-600 file:text-white cursor-pointer" />
                <textarea name="description" placeholder="Description..." value={formData.description} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none h-28 resize-none font-medium"></textarea>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-2xl transition cursor-pointer flex items-center justify-center gap-2 shadow-md">
                  <Upload size={16} /> Publish Property
                </button>
              </form>
            </div>
          )}

          {/* Tab 3: Agents Directory */}
          {activeTab === 'agents' && (
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <h2 className="text-xl font-black flex items-center gap-2.5 text-blue-950">
                  <Users size={20} className="text-blue-600" /> Agents Directory ({filteredAgents.length})
                </h2>

                <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 text-xs">
                  <span className="text-slate-600 font-semibold flex items-center gap-1"><Filter size={14} className="text-blue-600" /> Filter:</span>
                  {['All', 'Senior Luxury Specialist', 'Commercial Advisor', 'Residential Consultant'].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedAgentCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-xl font-bold transition shrink-0 cursor-pointer ${
                        selectedAgentCategory === cat 
                          ? 'bg-blue-600 text-white shadow-sm' 
                          : 'bg-slate-50 border border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {filteredAgents.length === 0 ? (
                <div className="text-center py-16 border border-dashed border-slate-300 rounded-2xl bg-slate-50">
                  <p className="text-slate-500 text-xs">No registered agents found in this category.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredAgents.map((ag) => (
                    <div key={ag.id} className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex items-start justify-between gap-4 hover:border-blue-300 transition shadow-sm">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 font-black text-xl shrink-0">
                          {ag.name ? ag.name.charAt(0) : 'A'}
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{ag.name}</h4>
                          <p className="text-xs text-blue-600 font-bold mt-0.5">{ag.designation}</p>
                          <p className="text-xs text-slate-500 mt-1">✉ {ag.email}</p>
                          <p className="text-xs text-slate-500">📞 {ag.phone} • 📍 {ag.location}</p>
                        </div>
                      </div>
                      <button onClick={() => handleDeleteAgent(ag.id)} className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white p-2.5 rounded-xl transition border border-red-200 cursor-pointer shrink-0">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 4: Contact Inquiries */}
          {activeTab === 'inquiries' && (
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
              <h2 className="text-xl font-black mb-8 flex items-center gap-2.5 text-blue-950">
                <MessageSquare size={20} className="text-blue-600" /> Client Contact Inquiries ({inquiries.length})
              </h2>
              {inquiries.length === 0 ? (
                <div className="text-center py-16 border border-dashed border-slate-300 rounded-2xl bg-slate-50">
                  <p className="text-slate-500 text-xs">No contact inquiries received yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {inquiries.map((inq) => (
                    <div key={inq._id} className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <h4 className="font-extrabold text-slate-900 text-sm">{inq.name}</h4>
                          <span className="text-[10px] text-blue-700 font-semibold bg-blue-50 px-2 py-0.5 rounded-lg border border-blue-200">{inq.email}</span>
                        </div>
                        {inq.phone && <p className="text-xs text-slate-500">📞 {inq.phone}</p>}
                        <p className="text-xs text-slate-700 mt-2 bg-white p-3 rounded-xl border border-slate-200 font-medium">"{inq.message}"</p>
                      </div>

                      <button onClick={() => handleDeleteInquiry(inq._id)} className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white p-3 rounded-xl transition border border-red-200 cursor-pointer shrink-0">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 5: Subscribers */}
          {activeTab === 'subscribers' && (
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
              <h2 className="text-xl font-black mb-8 flex items-center gap-2.5 text-blue-950">
                <Mail size={20} className="text-blue-600" /> Newsletter Subscribers ({subscribers.length})
              </h2>
              {subscribers.length === 0 ? (
                <div className="text-center py-16 border border-dashed border-slate-300 rounded-2xl bg-slate-50">
                  <p className="text-slate-500 text-xs">No newsletter subscribers yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {subscribers.map((sub) => (
                    <div key={sub._id} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex items-center justify-between gap-4 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 font-bold shrink-0">
                          <Mail size={16} />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm">{sub.email}</h4>
                          <p className="text-[11px] text-slate-500 mt-0.5">Subscribed on: {new Date(sub.createdAt || Date.now()).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <button onClick={() => handleDeleteSubscriber(sub._id)} className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white p-3 rounded-xl transition border border-red-200 cursor-pointer">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </main>

      {/* Property View Modal */}
      {viewingProperty && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-xl w-full p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setViewingProperty(null)}
              className="absolute top-6 right-6 bg-slate-100 hover:bg-slate-200 text-slate-700 p-2.5 rounded-full transition cursor-pointer"
            >
              <X size={18} />
            </button>

            <h3 className="text-xl font-black text-blue-950 mb-4">{viewingProperty.title}</h3>
            
            <img 
              src={viewingProperty.image && viewingProperty.image.startsWith('http') ? viewingProperty.image : `http://localhost:5000${viewingProperty.image}`} 
              alt={viewingProperty.title} 
              className="w-full h-64 object-cover rounded-2xl mb-6 border border-slate-200 shadow-sm"
            />

            <div className="grid grid-cols-2 gap-4 text-xs font-bold mb-6">
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <span className="text-slate-400 block mb-1 font-semibold">Location</span>
                <span className="text-slate-800">{viewingProperty.location}</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <span className="text-slate-400 block mb-1 font-semibold">Price</span>
                <span className="text-emerald-600">${viewingProperty.price}M</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                <span className="text-slate-400 block mb-1 font-semibold">Bedrooms / Bathrooms</span>
                <span className="text-slate-800">{viewingProperty.beds} Beds • {viewingProperty.baths} Baths</span>
              </div>
              <div className="bg-string p-3.5 rounded-2xl border border-slate-200">
                <span className="text-slate-400 block mb-1 font-semibold">Square Feet</span>
                <span className="text-slate-800">{viewingProperty.sqft} sqft</span>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 mb-6 text-xs">
              <span className="text-slate-400 block mb-1 font-semibold">Listed By</span>
              <span className="text-blue-600 font-bold">{viewingProperty.agentName || 'Admin'}</span>
            </div>

            {viewingProperty.description && (
              <div className="text-xs">
                <span className="text-slate-400 block mb-1 font-semibold">Description</span>
                <p className="text-slate-700 bg-slate-50 p-4 rounded-2xl border border-slate-200 leading-relaxed font-medium">{viewingProperty.description}</p>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}