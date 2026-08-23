import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Register from './pages/Register';
import AdminLogin from './pages/AdminLogin';
import AdminProtectedRoute from './pages/AdminProtectedRoute';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';
import AgentProfile from './pages/AgentProfile';
import AgentDashboard from './pages/AgentDashboard';
import AgentLogin from './pages/AgentLogin';
import ProtectedRoute from './components/ProtectedRoute';
import Footer from './components/Footer';
import './App.css';

function App() {
  const location = useLocation();
  const isAdminSection = location.pathname.startsWith('/admin');
  const isAgentSection = location.pathname === '/agent-dashboard';
  const isLoginSection = location.pathname === '/login' || location.pathname === '/register' || location.pathname === '/agent-login' || location.pathname === '/admin-login';
  
  const hideHeaderFooter = isAdminSection || isAgentSection || isLoginSection;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {!hideHeaderFooter && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/properties/:id" element={<PropertyDetails />} />
        <Route path="/agent-profile" element={<AgentProfile />} />
        
        {/* Agent Login Route */}
        <Route path="/agent-login" element={<AgentLogin />} />

        {/* Protected Agent Dashboard Route */}
        <Route 
          path="/agent-dashboard" 
          element={
            <ProtectedRoute>
              <AgentDashboard />
            </ProtectedRoute>
          } 
        />

        {/* Admin Routes */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route element={<AdminProtectedRoute />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {!hideHeaderFooter && <Footer />}
    </div>
  );
}

export default App;