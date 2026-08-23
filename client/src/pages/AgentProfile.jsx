import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, ShieldCheck, MapPin, Briefcase, Globe, CheckCircle2, Edit3, Save, X, Upload, Building, PlusCircle, Trash2 } from 'lucide-react';
import axios from 'axios';

export default function AgentProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' or 'properties'
  const [properties, setProperties] = useState([]);
  
  const [agent, setAgent] = useState({
    name: '',
    email: '',
    role: '',
    phone: '+91 98765 43210',
    designation: 'Senior Luxury Estate Specialist',
    experience: '8+ Years',
    location: 'Jamnagar & Ahmedabad, Gujarat',
    specialization: ['Penthouses', 'Sea-Facing Villas', 'Commercial Estates'],
    languages: ['English', 'Hindi', 'Gujarati'],
    bio: 'Dedicated luxury real estate advisor with a proven track record of closing high-end residential and commercial transactions with absolute transparency and discretion.',
    photo: '' 
  });

  const [propertyForm, setPropertyForm] = useState({
    title: '',
    location: '',
    price: '',
    beds: '',
    baths: '',
    sqft: '',
    description: ''
  });
  const [imageFiles, setImageFiles] = useState([]);

  useEffect(() => {
    const name = localStorage.getItem('name');
    const role = localStorage.getItem('role');
    const email = localStorage.getItem('email') || 'agent@rumh.com';
    const phone = localStorage.getItem('phone');
    const designation = localStorage.getItem('designation');
    const experience = localStorage.getItem('experience');
    const location = localStorage.getItem('location');
    const specialization = localStorage.getItem('specialization');
    const languages = localStorage.getItem('languages');
    const bio = localStorage.getItem('bio');
    const photo = localStorage.getItem('agentPhoto');

    setAgent(prev => ({
      ...prev,
      name: name || prev.name,
      role: role || 'Agent',
      email: email,
      phone: phone || prev.phone,
      designation: designation || prev.designation,
      experience: experience || prev.experience,
      location: location || prev.location,
      specialization: specialization ? specialization.split(',').map(s => s.trim()) : prev.specialization,
      languages: languages ? languages.split(',').map(l => l.trim()) : prev.languages,
      bio: bio || prev.bio,
      photo: photo || prev.photo
    }));

    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/properties');
      setProperties(response.data);
    } catch (err) {
      console.error("Error fetching properties:", err);
    }
  };

  const handleChange = (e) => {
    setAgent({ ...agent, [e.target.name]: e.target.value });
  };

  const handlePropertyFormChange = (e) => {
    setPropertyForm({ ...propertyForm, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImageFiles(e.target.files);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAgent(prev => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddProperty = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('title', propertyForm.title);
    data.append('location', propertyForm.location);
    data.append('price', propertyForm.price);
    data.append('beds', propertyForm.beds);
    data.append('baths', propertyForm.baths);
    data.append('sqft', propertyForm.sqft);
    data.append('description', propertyForm.description || '');
    
    for (let i = 0; i < imageFiles.length; i++) {
      data.append('images', imageFiles[i]);
    }

    try {
      await axios.post('http://localhost:5000/api/properties', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      alert('Property published successfully by Agent!');
      setPropertyForm({ title: '', location: '', price: '', beds: '', baths: '', sqft: '', description: '' });
      setImageFiles([]);
      fetchProperties();
      setActiveTab('properties');
    } catch (err) {
      console.error("Error adding property:", err);
      alert('Failed to publish property');
    }
  };

  const handleDeleteProperty = async (id) => {
    if (window.confirm("Are you sure you want to remove this property?")) {
      try {
        await axios.delete(`http://localhost:5000/api/properties/${id}`);
        fetchProperties();
      } catch (err) {
        console.error("Error deleting property:", err);
      }
    }
  };

  const handleSave = (e) => {
    e.preventDefault();

    const currentAgentData = {
      id: localStorage.getItem('agentId') || Date.now(),
      name: agent.name,
      email: agent.email,
      phone: agent.phone,
      designation: agent.designation,
      experience: agent.experience,
      location: agent.location,
      specialization: Array.isArray(agent.specialization) ? agent.specialization.join(', ') : agent.specialization,
      languages: Array.isArray(agent.languages) ? agent.languages.join(', ') : agent.languages,
      bio: agent.bio,
      photo: agent.photo
    };

    localStorage.setItem('phone', agent.phone);
    localStorage.setItem('designation', agent.designation);
    localStorage.setItem('experience', agent.experience);
    localStorage.setItem('location', agent.location);
    localStorage.setItem('specialization', currentAgentData.specialization);
    localStorage.setItem('languages', currentAgentData.languages);
    localStorage.setItem('bio', agent.bio);
    if (agent.photo) {
      localStorage.setItem('agentPhoto', agent.photo);
    }

    const existingAgents = JSON.parse(localStorage.getItem('rumh_agents')) || [];
    const agentIndex = existingAgents.findIndex(a => a.email === currentAgentData.email);
    
    if (agentIndex >= 0) {
      existingAgents[agentIndex] = currentAgentData;
    } else {
      existingAgents.push(currentAgentData);
    }
    
    localStorage.setItem('rumh_agents', JSON.stringify(existingAgents));

    setIsEditing(false);
    alert('Profile saved and updated successfully!');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 px-6 lg:px-16 pt-32 pb-20 font-sans selection:bg-blue-600 selection:text-white">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Navigation Tabs for Agent */}
        <div className="mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <span className="text-blue-600 text-xs font-bold uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100 inline-block mb-2 shadow-sm">
              Agent Dashboard
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-blue-950">Welcome, {agent.name || 'Agent'}</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveTab('profile')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer shadow-sm ${
                activeTab === 'profile' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              My Profile
            </button>
            <button 
              onClick={() => setActiveTab('properties')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer shadow-sm ${
                activeTab === 'properties' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              Properties Inventory
            </button>
            <button 
              onClick={() => setActiveTab('add-property')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 shadow-sm ${
                activeTab === 'add-property' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <PlusCircle size={14} /> Add Property
            </button>
          </div>
        </div>

        {/* TAB 1: PROFILE VIEW / EDIT */}
        {activeTab === 'profile' && (
          <div>
            <div className="mb-6 flex justify-end">
              {!isEditing && (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-5 py-2.5 rounded-2xl text-xs transition flex items-center gap-2 shadow-md cursor-pointer"
                >
                  <Edit3 size={16} /> Edit Profile
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={handleSave} className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xl space-y-6">
                <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                  <h3 className="text-lg font-black text-blue-950">Edit Your Agent Profile</h3>
                  <button type="button" onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                    <X size={20} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1.5 uppercase tracking-wider">Upload Profile Photo</label>
                    <label className="w-full bg-slate-50 border border-dashed border-slate-300 hover:border-blue-600 rounded-xl p-3 text-slate-600 flex items-center justify-center gap-2 cursor-pointer transition">
                      <Upload size={16} className="text-blue-600" />
                      <span>Choose Image File...</span>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1.5 uppercase tracking-wider">Phone Number</label>
                    <input type="text" name="phone" value={agent.phone} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:border-blue-600 focus:outline-none font-medium" required />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1.5 uppercase tracking-wider">Designation Category</label>
                    <select name="designation" value={agent.designation} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:border-blue-600 focus:outline-none font-medium">
                      <option value="Senior Luxury Specialist">Senior Luxury Specialist</option>
                      <option value="Commercial Advisor">Commercial Advisor</option>
                      <option value="Residential Consultant">Residential Consultant</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1.5 uppercase tracking-wider">Experience</label>
                    <select name="experience" value={agent.experience} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:border-blue-600 focus:outline-none font-medium">
                      <option value="1-3 Years">1-3 Years</option>
                      <option value="3-5 Years">3-5 Years</option>
                      <option value="5+ Years">5+ Years</option>
                      <option value="8+ Years">8+ Years</option>
                      <option value="10+ Years">10+ Years</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1.5 uppercase tracking-wider">Location</label>
                    <input type="text" name="location" value={agent.location} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:border-blue-600 focus:outline-none font-medium" required />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1.5 uppercase tracking-wider">Specialization (Comma separated)</label>
                    <input type="text" name="specialization" value={Array.isArray(agent.specialization) ? agent.specialization.join(', ') : agent.specialization} onChange={(e) => setAgent({...agent, specialization: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:border-blue-600 focus:outline-none font-medium" required />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1.5 uppercase tracking-wider text-xs">Languages Spoken (Comma separated)</label>
                  <input type="text" name="languages" value={Array.isArray(agent.languages) ? agent.languages.join(', ') : agent.languages} onChange={(e) => setAgent({...agent, languages: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:border-blue-600 focus:outline-none font-medium" required />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1.5 uppercase tracking-wider text-xs">Professional Bio</label>
                  <textarea name="bio" rows="3" value={agent.bio} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:border-blue-600 focus:outline-none resize-none font-medium" required></textarea>
                </div>

                <div className="flex gap-4">
                  <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-xl text-xs transition flex items-center justify-center gap-2 cursor-pointer shadow-md">
                    <Save size={16} /> Save Changes
                  </button>
                  <button type="button" onClick={() => setIsEditing(false)} className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-6 py-3 rounded-xl text-xs transition cursor-pointer">
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50 rounded-full blur-3xl pointer-events-none"></div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start relative z-10">
                  <div className="flex flex-col items-center text-center md:border-r border-slate-100 md:pr-8">
                    <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-blue-600 to-blue-700 p-1 mb-4 shadow-md overflow-hidden">
                      {agent.photo ? (
                        <img src={agent.photo} alt={agent.name} className="w-full h-full object-cover rounded-[22px]" />
                      ) : (
                        <div className="w-full h-full bg-slate-50 rounded-[22px] flex items-center justify-center text-blue-600 text-4xl font-black">
                          {agent.name ? agent.name.charAt(0).toUpperCase() : 'A'}
                        </div>
                      )}
                    </div>

                    <h2 className="text-2xl font-black tracking-tight mb-1 text-blue-950">{agent.name || 'Luxury Agent'}</h2>
                    <p className="text-xs font-bold text-blue-600 mb-3">{agent.designation}</p>
                    
                    <span className="bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-black uppercase tracking-wider px-3.5 py-1 rounded-xl mb-6 flex items-center gap-1.5 shadow-sm">
                      <ShieldCheck size={14} /> Verified {agent.role || 'Agent'}
                    </span>

                    <div className="w-full space-y-2 text-left text-xs text-slate-600 border-t border-slate-100 pt-4 font-semibold">
                      <div className="flex items-center gap-2"><MapPin size={14} className="text-blue-600 shrink-0" /> {agent.location}</div>
                      <div className="flex items-center gap-2"><Briefcase size={14} className="text-blue-600 shrink-0" /> {agent.experience} Experience</div>
                    </div>
                  </div>

                  <div className="md:col-span-2 space-y-6">
                    <div>
                      <h3 className="text-sm font-black text-blue-950 uppercase tracking-wider mb-2">Professional Summary</h3>
                      <p className="text-slate-600 text-xs leading-relaxed">{agent.bio}</p>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-blue-100 text-blue-600"><Mail size={16} /></div>
                        <div>
                          <span className="text-slate-500 block text-[10px] font-semibold">Email Address</span>
                          <span className="font-bold text-slate-800">{agent.email || 'Not Provided'}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-blue-100 text-blue-600"><Phone size={16} /></div>
                        <div>
                          <span className="text-slate-500 block text-[10px] font-semibold">Direct Helpline</span>
                          <span className="font-bold text-slate-800">{agent.phone}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                      <div>
                        <h4 className="text-xs font-bold text-blue-950 mb-2 uppercase tracking-wider">Expertise / Specialization</h4>
                        <div className="flex flex-wrap gap-2">
                          {(Array.isArray(agent.specialization) ? agent.specialization : [agent.specialization]).map((spec, i) => (
                            <span key={i} className="bg-slate-50 border border-slate-200 text-slate-700 text-[10px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm">
                              <CheckCircle2 size={12} className="text-blue-600" /> {spec}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-blue-950 mb-2 uppercase tracking-wider">Languages Spoken</h4>
                        <div className="flex flex-wrap gap-2">
                          {(Array.isArray(agent.languages) ? agent.languages : [agent.languages]).map((lang, i) => (
                            <span key={i} className="bg-slate-50 border border-slate-200 text-slate-700 text-[10px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm">
                              <Globe size={12} className="text-blue-600" /> {lang}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PROPERTIES INVENTORY */}
        {activeTab === 'properties' && (
          <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-xl">
            <h2 className="text-xl font-black mb-8 flex items-center gap-2.5 text-blue-950">
              <Building size={20} className="text-blue-600" /> Live Property Inventory ({properties.length})
            </h2>
            {properties.length === 0 ? (
              <div className="text-center py-16 border border-dashed border-slate-200 rounded-2xl bg-slate-50">
                <p className="text-slate-500 text-xs font-semibold">No luxury properties listed in the inventory yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {properties.map((prop) => (
                  <div key={prop._id} className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex items-center justify-between gap-4 shadow-sm">
                    <div className="flex items-center gap-4">
                      <img src={prop.image && prop.image.startsWith('http') ? prop.image : `http://localhost:5000${prop.image}`} alt={prop.title} className="w-16 h-16 object-cover rounded-xl border border-slate-200 shadow-sm" />
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{prop.title}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">{prop.location}</p>
                        <p className="text-xs font-black text-blue-600 mt-1">${prop.price}M</p>
                      </div>
                    </div>
                    <button onClick={() => handleDeleteProperty(prop._id)} className="bg-red-50 hover:bg-red-100 text-red-600 p-3 rounded-xl transition border border-red-200 cursor-pointer shadow-sm">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: ADD NEW PROPERTY FORM */}
        {activeTab === 'add-property' && (
          <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-xl max-w-2xl mx-auto">
            <h2 className="text-xl font-black mb-6 flex items-center gap-2.5 text-blue-950">
              <PlusCircle size={20} className="text-blue-600" /> Publish New Estate (Agent Portal)
            </h2>
            <form onSubmit={handleAddProperty} className="space-y-4 text-xs">
              <input type="text" name="title" required placeholder="Estate Title" value={propertyForm.title} onChange={handlePropertyFormChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium" />
              <input type="text" name="location" required placeholder="Prime Location" value={propertyForm.location} onChange={handlePropertyFormChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium" />
              <div className="grid grid-cols-2 gap-4">
                <input type="number" name="price" required placeholder="Price ($M)" value={propertyForm.price} onChange={handlePropertyFormChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium" />
                <input type="number" name="sqft" required placeholder="Square Feet" value={propertyForm.sqft} onChange={handlePropertyFormChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input type="number" name="beds" required placeholder="Bedrooms" value={propertyForm.beds} onChange={handlePropertyFormChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium" />
                <input type="number" name="baths" required placeholder="Bathrooms" value={propertyForm.baths} onChange={handlePropertyFormChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none font-medium" />
              </div>
              <input type="file" name="images" accept="image/*" multiple required onChange={handleFileChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2 text-slate-600 file:mr-4 file:py-1.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-600 file:text-white cursor-pointer" />
              <textarea name="description" placeholder="Description..." value={propertyForm.description} onChange={handlePropertyFormChange} className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-slate-800 placeholder-slate-400 focus:border-blue-600 focus:outline-none h-28 resize-none font-medium"></textarea>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 rounded-2xl transition cursor-pointer flex items-center justify-center gap-2 shadow-md">
                <Upload size={16} /> Publish Property
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}