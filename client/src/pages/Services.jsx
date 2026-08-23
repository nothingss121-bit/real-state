import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { 
  Building2, 
  ShieldCheck, 
  Compass, 
  Key, 
  Briefcase, 
  Plane, 
  ArrowRight, 
  CheckCircle2, 
  HelpCircle, 
  MapPin, 
  Phone, 
  Mail 
} from 'lucide-react';

export default function Services() {
  const serviceList = [
    {
      icon: <Building2 className="text-blue-600" size={28} />,
      title: "Prime Estate Acquisition",
      description: "Tailored brokerage services for purchasing landmark villas, penthouses, and historical estates across global prime locations with absolute confidentiality."
    },
    {
      icon: <ShieldCheck className="text-blue-600" size={28} />,
      title: "Legal & Title Verification",
      description: "Rigorous multi-jurisdictional legal audits, structural environmental checks, and secure title deeds conveyance managed by top-tier legal experts."
    },
    {
      icon: <Compass className="text-blue-600" size={28} />,
      title: "Architectural Curation",
      description: "Collaborate with world-renowned interior designers and modernist architects to customize or evaluate your newly acquired luxury space."
    },
    {
      icon: <Briefcase className="text-blue-600" size={28} />,
      title: "High-Net-Worth Portfolio Management",
      description: "Strategic real estate asset diversification, yielding optimal capital growth and tax-efficient portfolio structuring for global investors."
    },
    {
      icon: <Plane className="text-blue-600" size={28} />,
      title: "Private VIP Viewings & Transport",
      description: "Exclusive private chauffeur and helicopter arrangements for confidential, discrete site inspections of off-market luxury residences."
    },
    {
      icon: <Key className="text-blue-600" size={28} />,
      title: "Turnkey Concierge & Relocation",
      description: "Seamless white-glove relocation services, domestic staffing alignment, and immediate property handover administration for elite buyers."
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Private Consultation",
      desc: "An initial discrete meeting with our principal acquisitions desk to define your architectural preferences, financial framework, and location criteria."
    },
    {
      number: "02",
      title: "Curated Portfolio Review",
      desc: "We present a hand-selected catalog of public and confidential off-market estates matching your exact standard of living."
    },
    {
      number: "03",
      title: "VIP Inspections & Audits",
      desc: "Conduct private site visits via secure transport accompanied by structural and environmental engineering analysts."
    },
    {
      number: "04",
      title: "Seamless Conveyance",
      desc: "End-to-end legal title transfers, tax compliance structuring, and white-glove handover of your new landmark property."
    }
  ];

  const faqs = [
    {
      q: "Are all listings publicly visible on the platform?",
      a: "No. Due to strict privacy mandates for high-profile clients, approximately 40% of our ultra-luxury inventory is maintained off-market and shared only following verified private consultation."
    },
    {
      q: "How does the system ensure absolute legal security?",
      a: "Every estate undergoes a rigorous 40-point title check, environmental risk analysis, and international tax compliance review before being presented to clients."
    },
    {
      q: "Can international investors acquire properties seamlessly?",
      a: "Yes. Our legal conveyance team specializes in cross-border acquisitions, golden visas, and multi-jurisdictional asset holding structures."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white flex flex-col justify-between">

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-1 pt-36 pb-24 px-6 max-w-7xl mx-auto w-full">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-blue-600 text-xs font-bold uppercase tracking-widest bg-blue-50 px-4 py-1.5 rounded-full border border-blue-200 inline-block mb-6 shadow-sm">
            Our Elite Offerings & Advisory
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-blue-950">
            Comprehensive GharSetu <span className="text-blue-600 font-serif italic font-normal">Concierge Services</span>
          </h1>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            We provide an uncompromised suite of specialized GharSetu services tailored exclusively for high-net-worth investors, luxury homeowners, and authorized agents.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-28">
          {serviceList.map((service, index) => (
            <div 
              key={index}
              className="bg-white border border-slate-200 p-8 rounded-3xl hover:border-blue-400 transition duration-300 group flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300 border border-blue-100">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-900 transition">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{service.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-blue-600 uppercase tracking-wider">
                <CheckCircle2 size={16} /> Premium Standard
              </div>
            </div>
          ))}
        </div>

        {/* Acquisition Workflow / Timeline Section */}
        <div className="mb-28 bg-white border border-slate-200 p-10 md:p-14 rounded-3xl shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-wider block mb-2">Step-by-Step Process</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-950 mb-4">The Estate Acquisition Journey</h2>
            <p className="text-slate-500 text-sm">A transparent, rigorous, and discreet framework designed for absolute peace of mind.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="bg-slate-50 border border-slate-200 p-6 rounded-2xl relative shadow-sm">
                <span className="text-4xl font-extrabold text-blue-600/10 absolute top-4 right-6">{step.number}</span>
                <h3 className="text-lg font-bold text-slate-900 mb-3 relative z-10">{step.title}</h3>
                <p className="text-slate-600 text-xs leading-relaxed relative z-10">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        

        {/* Frequently Asked Questions Section */}
        <div className="mb-20 max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-wider block mb-2">Inquiries</span>
            <h2 className="text-3xl font-extrabold text-blue-950 mb-3">Frequently Asked Questions</h2>
            <p className="text-slate-500 text-sm">Everything you need to know about partnering with our platform.</p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
                <h4 className="text-base font-bold text-blue-950 mb-2 flex items-center gap-2">
                  <HelpCircle size={18} className="text-blue-600 shrink-0" /> {faq.q}
                </h4>
                <p className="text-slate-600 text-sm pl-7 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

      </main>

  

    </div>
  );
}