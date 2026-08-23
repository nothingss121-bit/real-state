import React, { useState, useEffect } from 'react';
import { Menu, X, User, LogIn, LogOut } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import logoImage from '../assets/logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [userRole, setUserRole] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const name = localStorage.getItem('name');
    const role = localStorage.getItem('role');

    if (token) {
      setIsLoggedIn(true);
      setUserName(name || 'User');
      setUserRole(role || 'user');
    }

    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setUserName('');
    setUserRole('');
    setIsOpen(false);
    navigate('/');
  };

  // High contrast dark text links for light background
  const activeLinkStyle = ({ isActive }) =>
    isActive ? "text-blue-700 font-extrabold transition drop-shadow-sm" : "text-slate-800 font-semibold hover:text-blue-600 transition";

  const mobileActiveLinkStyle = ({ isActive }) =>
    isActive ? "text-blue-700 py-2 border-b border-blue-200 font-extrabold" : "text-slate-800 py-2 border-b border-blue-200 font-semibold transition";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-blue-100/95 backdrop-blur-md border-b border-blue-200 shadow-md' 
        : 'bg-gradient-to-r from-blue-100 via-blue-50 to-sky-100 border-b border-blue-200/80'
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
        
        {/* Clean Logo & GharSetu Branding */}
        <Link to="/" className="flex items-center gap-3 group">
          <img 
            src={logoImage} 
            alt="GharSetu Logo" 
            className="h-10 w-15 object-contain" 
          />
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-slate-900 leading-none">
              Ghar<span className="text-blue-600">Setu</span>
            </span>
            <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-500 mt-1">
              Luxury Real Estate
            </span>
          </div>
        </Link>
        
        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center space-x-8 text-xs tracking-wider font-bold">
          <NavLink to="/" end className={activeLinkStyle}>HOME</NavLink>
          <NavLink to="/properties" className={activeLinkStyle}>PROPERTIES</NavLink>  
          <NavLink to="/about" className={activeLinkStyle}>ABOUT</NavLink>
          <NavLink to="/services" className={activeLinkStyle}>SERVICES</NavLink>
          <NavLink to="/contact" className={activeLinkStyle}>CONTACT</NavLink>
          {userRole === 'admin' && (
            <NavLink to="/admin" className={activeLinkStyle}>ADMIN DASHBOARD</NavLink>
          )}
        </nav>

        {/* Profile / Login Button */}
        <div className="hidden lg:flex items-center gap-4">
          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <Link 
                to="/agent-profile"
                className="bg-white/80 hover:bg-white border border-blue-200 text-slate-800 px-4 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-2 shadow-sm"
              >
                <User size={14} className="text-blue-600" /> {userName}
              </Link>
              <button 
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <LogOut size={14} /> Logout
              </button>
            </div>
          ) : (
            <Link 
              to="/login"
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-2xl text-xs font-bold transition shadow-md flex items-center gap-2"
            >
              <LogIn size={14} /> Sign In
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-slate-800 p-2">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-blue-50 border-b border-blue-200 px-6 py-6 flex flex-col space-y-4 lg:hidden shadow-xl">
          <NavLink to="/" end onClick={() => setIsOpen(false)} className={mobileActiveLinkStyle}>HOME</NavLink>
          <NavLink to="/properties" onClick={() => setIsOpen(false)} className={mobileActiveLinkStyle}>PROPERTIES</NavLink>
          <NavLink to="/about" onClick={() => setIsOpen(false)} className={mobileActiveLinkStyle}>ABOUT</NavLink>
          <NavLink to="/services" onClick={() => setIsOpen(false)} className={mobileActiveLinkStyle}>SERVICES</NavLink>
          <NavLink to="/contact" onClick={() => setIsOpen(false)} className={mobileActiveLinkStyle}>CONTACT</NavLink>
          {userRole === 'admin' && (
            <NavLink to="/admin" onClick={() => setIsOpen(false)} className={mobileActiveLinkStyle}>ADMIN DASHBOARD</NavLink>
          )}
          
          {isLoggedIn ? (
            <div className="space-y-3 pt-2">
              <Link 
                to="/agent-profile"
                onClick={() => setIsOpen(false)}
                className="w-full bg-white border border-blue-200 text-slate-800 text-center py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm"
              >
                <User size={14} className="text-blue-600" /> Profile ({userName})
              </Link>
              <button 
                onClick={handleLogout}
                className="w-full bg-red-600 hover:bg-red-500 text-white text-center py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                <LogOut size={14} /> Logout
              </button>
            </div>
          ) : (
            <Link 
              to="/login"
              onClick={() => setIsOpen(false)}
              className="w-full bg-blue-600 text-white text-center py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-md"
            >
              <LogIn size={14} /> Sign In
            </Link>
          )}
        </div>
      )}
    </header>
  );
}