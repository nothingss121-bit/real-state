import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Building, PlusCircle, Trash2, Edit, LogOut, Upload, Sparkles, Calendar } from 'lucide-react';

export default function AgentDashboard() {
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('inventory');
  const [loading, setLoading] = useState(true);

  const agentEmail = localStorage.getItem('email') || localStorage.getItem('agentEmail') || 'kishapatoriya2007@gmail.com';
  const agentName = localStorage.getItem('name') || 'Authorized Agent';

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
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProperties();
    fetchBookings();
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

  const fetchBookings = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/bookings');
      setBookings(response.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImageFiles(e.target.files);
  };

  const handleSubmitProperty = async (e) => {
    e.preventDefault();

    if (editingId) {
      // Update Property
      try {
        await axios.put(`http://localhost:5000/api/properties/${editingId}`, {
          ...formData,
          agentEmail: agentEmail,
          agentName: agentName
        });
        alert('Property updated successfully!');
        setEditingId(null);
        setFormData({ title: '', location: '', price: '', beds: '', baths: '', sqft: '', description: '' });
        fetchProperties();
        setActiveTab('inventory');
      } catch (err) {
        console.error("Error updating property:", err);
        alert('Failed to update property');
      }
    } else {
      // Add New Property
      const data = new FormData();
      data.append('title', formData.title);
      data.append('location', formData.location);
      data.append('price', formData.price);
      data.append('beds', formData.beds);
      data.append('baths', formData.baths);
      data.append('sqft', formData.sqft);
      data.append('description', formData.description || '');
      data.append('agentEmail', agentEmail);
      data.append('agentName', agentName);
      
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
    }
  };

  const handleEditClick = (prop) => {
    setEditingId(prop._id);
    setFormData({
      title: prop.title,
      location: prop.location,
      price: prop.price,
      beds: prop.beds,
      baths: prop.baths,
      sqft: prop.sqft,
      description: prop.description || ''
    });
    setActiveTab('add');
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

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/bookings/${id}`, { status: newStatus });
      fetchBookings();
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const isDatePassed = (dateString) => {
    const today = new Date().toISOString().split('T')[0];
    return dateString < today;
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const agentProperties = properties.filter(prop => 
    prop.agentEmail && prop.agentEmail.toLowerCase() === agentEmail.toLowerCase()
  );

  // Strict Filter: Match bookings only with current agent's property titles
  const agentBookings = bookings.filter(b => {
    if (!b.propertyTitle) return false;
    return agentProperties.some(prop => 
      prop.title.trim().toLowerCase() === b.propertyTitle.trim().toLowerCase()
    );
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex selection:bg-blue-600 selection:text-white">
      
      {/* Sidebar for Agent */}
      <aside className="w-72 bg-blue-950 text-white p-8 flex flex-col justify-between hidden md:flex fixed h-full z-20 shadow-lg">
        <div>
          <div className="mb-12">
            <span className="text-blue-300 text-[10px] font-extrabold uppercase tracking-widest bg-blue-900/80 px-3 py-1.5 rounded-full border border-blue-800 inline-flex items-center gap-1.5 mb-3">
              <Sparkles size={12} /> Agent Portal
            </span>
            <h2 className="text-xl font-black tracking-tight text-white">{agentName}</h2>
          </div>

          <nav className="space-y-2.5">
            <button 
              onClick={() => { setActiveTab('inventory'); setEditingId(null); setFormData({ title: '', location: '', price: '', beds: '', baths: '', sqft: '', description: '' }); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                activeTab === 'inventory' ? 'bg-blue-600 text-white shadow-md' : 'text-blue-200 hover:bg-blue-900 hover:text-white'
              }`}
            >
              <Building size={16} /> My Listings ({agentProperties.length})
            </button>

            <button 
              onClick={() => { setActiveTab('add'); setEditingId(null); setFormData({ title: '', location: '', price: '', beds: '', baths: '', sqft: '', description: '' }); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                activeTab === 'add' ? 'bg-blue-600 text-white shadow-md' : 'text-blue-200 hover:bg-blue-900 hover:text-white'
              }`}
            >
              <PlusCircle size={16} /> {editingId ? 'Edit Estate' : 'Publish New Estate'}
            </button>

            <button 
              onClick={() => { setActiveTab('bookings'); setEditingId(null); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-300 cursor-pointer ${
                activeTab === 'bookings' ? 'bg-blue-600 text-white shadow-md' : 'text-blue-200 hover:bg-blue-900 hover:text-white'
              }`}
            >
              <Calendar size={16} /> Viewing Requests 
              <span className="ml-auto bg-blue-900 px-2 py-0.5 rounded-lg text-[10px]">{agentBookings.length}</span>
            </button>
          </nav>
        </div>

        <div>
          <button onClick={handleLogout} className="w-full bg-red-600 hover:bg-red-500 text-white px-4 py-3 rounded-2xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm">
            <LogOut size={16} /> Secure Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-72 p-6 lg:p-12 pt-28">
        <div className="max-w-5xl mx-auto">

          {/* Tab 1: Inventory / Listings */}
          {activeTab === 'inventory' && (
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
              <h2 className="text-xl font-black mb-8 flex items-center gap-2.5 text-blue-950">
                <Building size={20} className="text-blue-600" /> Managed Property Inventory ({agentProperties.length})
              </h2>

              {agentProperties.length === 0 ? (
                <div className="text-center py-16 border border-dashed border-slate-300 rounded-2xl bg-slate-50">
                  <p className="text-slate-500 text-xs">You haven't published any properties yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {agentProperties.map((prop) => {
                    const mainImg = prop.image && prop.image.startsWith('http') ? prop.image : `http://localhost:5000${prop.image}`;
                    return (
                      <div key={prop._id} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex items-center justify-between gap-4 shadow-sm">
                        <div className="flex items-center gap-4">
                          <img src={mainImg} alt={prop.title} className="w-16 h-16 object-cover rounded-xl border border-slate-200" />
                          <div>
                            <h4 className="font-bold text-slate-900 text-sm">{prop.title}</h4>
                            <p className="text-xs text-slate-500 mt-0.5">{prop.location}</p>
                            <p className="text-xs font-black text-emerald-600 mt-1">${prop.price}M</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <button onClick={() => handleEditClick(prop)} className="bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white p-3 rounded-xl transition border border-blue-200 cursor-pointer" title="Edit Property">
                            <Edit size={16} />
                          </button>
                          <button onClick={() => handleDelete(prop._id)} className="bg-red-50 hover:bg-red-600 text-red-600 hover:text-white p-3 rounded-xl transition border border-red-200 cursor-pointer" title="Delete Property">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Add or Edit Property Form */}
          {activeTab === 'add' && (
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm max-w-2xl mx-auto">
              <h2 className="text-xl font-black mb-6 flex items-center gap-2.5 text-blue-950">
                <PlusCircle size={20} className="text-blue-600" /> {editingId ? 'Edit Property Details' : 'Publish New Estate'}
              </h2>
              <form onSubmit={handleSubmitProperty} className="space-y-4 text-xs">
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
                
                {!editingId && (
                  <input type="file" name="images" accept="image/*" multiple required onChange={handleFileChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-slate-600 file:mr-4 file:py-1 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-600 file:text-white cursor-pointer" />
                )}

                <textarea name="description" placeholder="Description..." value={formData.description} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none h-28 resize-none font-medium"></textarea>
                
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-2xl transition cursor-pointer flex items-center justify-center gap-2 shadow-md">
                  <Upload size={16} /> {editingId ? 'Update Property' : 'Publish Property'}
                </button>
              </form>
            </div>
          )}

          {/* Tab 3: Viewing Requests for Agent */}
          {activeTab === 'bookings' && (
            <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm">
              <h2 className="text-xl font-black mb-8 flex items-center gap-2.5 text-blue-950">
                <Calendar size={20} className="text-blue-600" /> Client Viewing Requests ({agentBookings.length})
              </h2>
              {agentBookings.length === 0 ? (
                <div className="text-center py-16 border border-dashed border-slate-300 rounded-2xl bg-slate-50">
                  <p className="text-slate-500 text-xs">No client viewing requests submitted for your listings yet.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {agentBookings.map((b) => {
                    const passed = isDatePassed(b.date);
                    const displayStatus = passed ? 'Completed' : b.status;

                    return (
                      <div key={b._id} className="bg-slate-50 border border-slate-200 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
                        <div>
                          <h4 className="font-extrabold text-slate-900 text-sm">{b.propertyTitle}</h4>
                          <p className="text-xs text-blue-600 font-bold mt-1">👤 {b.userName} • <span className="text-slate-600">{b.phone}</span></p>
                          <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">📅 {b.date} at ⏰ {b.time}</p>
                        </div>
                        
                        <div className="flex flex-col items-end gap-2.5">
                          <span className={`px-3.5 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider ${
                            displayStatus === 'Confirmed' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                            displayStatus === 'Completed' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                            displayStatus === 'Cancelled' ? 'bg-red-50 text-red-700 border border-red-200' :
                            'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}>
                            {displayStatus}
                          </span>

                          {!passed && (
                            <div className="flex items-center gap-2">
                              <button onClick={() => handleStatusUpdate(b._id, 'Confirmed')} className="bg-white hover:bg-emerald-600 hover:text-white text-slate-700 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer shadow-sm">Confirm</button>
                              <button onClick={() => handleStatusUpdate(b._id, 'Cancelled')} className="bg-white hover:bg-red-600 hover:text-white text-slate-700 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm">Cancel</button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

        </div>
      </main>
    </div>
  );
}