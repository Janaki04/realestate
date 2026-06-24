import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, Award, ShieldCheck, Star, ArrowUpRight, MessageSquare, CheckCircle2, User } from 'lucide-react';
import { toast } from "react-toastify";


const PROFILES = [
  {
    id: "broker",
    role: "Managing Broker",
    name: "Mercedes Vito",
    tagline: "Expertise. Discretion. Precision.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    bio: "With over 12 years of executive experience in the high-end residential markets of Bel Air and Beverly Hills, Mercedes has closed over $1.2B in volume. She specializes in secure, direct representation for discerning buyers and corporate portfolios.",
    metrics: [
      { label: "Years Active", value: "12+" },
      { label: "Deals Closed", value: "180+" },
      { label: "Rating", value: "4.95", isStar: true }
    ],
    phone: "+1 (800) 657-8976",
    email: "m.vito@boutiqueagency.com"
  },
  {
    id: "owner",
    role: "Property Owner & Developer",
    name: "Julian Vance",
    tagline: "Architectural Legacy Developer",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
    bio: "Julian is the visionary builder behind the Obsidian Modern Architectural collection. Known for emphasizing sustainable engineering, bespoke premium concrete facings, and ultra-smart home automation systems across Southern California.",
    metrics: [
      { label: "Estates Built", value: "24" },
      { label: "Design Awards", value: "7" },
      { label: "Avg Build Time", value: "14mo" }
    ],
    phone: "+1 (800) 432-1098",
    email: "vance@vancedevelopments.com"
  }
];

export default function AgentProfile({ darkMode }) {
  const [activeTab, setActiveTab] = useState('broker');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const currentProfile = PROFILES.find(p => p.id === activeTab);

  const handleInquiry = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setFormSubmitted(true);
      toast.success("Inquiry Submitted Successfully! Our team will respond shortly.");
    }
  };

  const resetForm = (profileId) => {
    setActiveTab(profileId);
    setFormSubmitted(false);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="representation" className={`transition-colors font-oswald duration-300 py-20 px-4 md:px-6 lg:px-8 max-w-[1440px] mx-auto border-t ${
      darkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-100'
    }`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <h2 className={`text-start text-3xl font-black tracking-tight transition-colors duration-300 ${
              darkMode ? 'text-white' : 'text-slate-800'
            }`}>
              Agent/Owner
            </h2>
          </div>

          <div className={`flex gap-2 p-1.5 rounded-2xl border transition-colors duration-300 ${
            darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200/40'
          }`}>
            {PROFILES.map((p) => (
              <button
                key={p.id}
                onClick={() => resetForm(p.id)}
                className={`flex-1 flex items-center justify-center gap-2 text-xs font-bold py-3 px-4 rounded-xl transition-all duration-200 ${
                  activeTab === p.id 
                    ? darkMode 
                      ? 'bg-indigo-600 text-white shadow-md' 
                      : 'bg-white text-slate-900 shadow-sm' 
                    : darkMode 
                      ? 'text-slate-400 hover:text-slate-200' 
                      : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                {p.role.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className={`relative overflow-hidden rounded-[32px] border-4 shadow-xl aspect-[4/5] transition-colors duration-300 ${
            darkMode ? 'border-slate-900 bg-slate-900' : 'border-slate-50 bg-slate-100'
          }`}>
            <AnimatePresence mode="wait">
              <motion.img
                key={currentProfile.id}
                src={currentProfile.image}
                alt={currentProfile.name}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full object-cover object-top absolute inset-0"
              />
            </AnimatePresence>

            <div className="absolute bottom-4 left-4 right-4 bg-slate-950/80 backdrop-blur-md text-white p-4 rounded-2xl border border-white/10 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-indigo-300 uppercase tracking-widest">{currentProfile.role}</p>
                <p className="text-base font-black tracking-tight">{currentProfile.name}</p>
              </div>
              <div className="p-2 bg-indigo-600 rounded-xl">
                <Award className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 lg:pt-20 space-y-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProfile.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <h3 className={`text-start text-2xl font-black tracking-tight flex items-center gap-2 transition-colors duration-300 ${
                darkMode ? 'text-white' : 'text-slate-800'
              }`}>
                {currentProfile.name} 
                <ShieldCheck className="w-5 h-5 text-indigo-400" />
              </h3>
              <p className={`text-start w-fit flex w-content text-xs font-bold tracking-wider uppercase px-2.5 py-1 rounded-md inline-block ${
                darkMode ? 'bg-indigo-950/60 text-indigo-300' : 'bg-indigo-50 text-indigo-600'
              }`}>
                {currentProfile.tagline}
              </p>
              <p className={`text-start text-base font-medium leading-relaxed max-w-xl transition-colors duration-300 ${
                darkMode ? 'text-slate-400' : 'text-slate-500'
              }`}>
                {currentProfile.bio}
              </p>

              <div className={`grid grid-cols-3 gap-4 p-4 rounded-2xl border max-w-xl transition-colors duration-300 ${
                darkMode ? 'bg-slate-900/40 border-slate-800/60' : 'bg-slate-50 border-slate-100'
              }`}>
                {currentProfile.metrics.map((m, idx) => (
                  <div key={idx} className="text-center">
                    <div className={`flex items-center justify-center font-black text-lg sm:text-xl gap-0.5 ${
                      darkMode ? 'text-white' : 'text-slate-800'
                    }`}>
                      {m.isStar && <Star className="w-4 h-4 fill-amber-500 text-amber-500" />}
                      <span>{m.value}</span>
                    </div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className={`border rounded-3xl p-6 md:p-8 shadow-sm transition-colors duration-300 ${
            darkMode ? 'bg-slate-900/30 border-slate-800' : 'bg-slate-50 border-slate-200/60'
          }`}>
            <h4 className={`text-sm font-bold tracking-wider uppercase mb-4 flex items-center gap-2 ${
              darkMode ? 'text-slate-300' : 'text-slate-800'
            }`}>
              <MessageSquare className="w-4 h-4 text-slate-500" /> Direct Inquiry Router
            </h4>

            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form 
                  key="contact-form"
                  exit={{ opacity: 0, y: -5 }}
                  onSubmit={handleInquiry} 
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input 
                      type="text" 
                      required
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                      className={`border focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/5 text-xs p-3.5 rounded-xl outline-none transition-all font-medium ${
                        darkMode 
                          ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-600' 
                          : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400'
                      }`}
                    />
                    <input 
                      type="email" 
                      required
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData(p => ({ ...p, email: e.target.value }))}
                      className={`border focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/5 text-xs p-3.5 rounded-xl outline-none transition-all font-medium ${
                        darkMode 
                          ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-600' 
                          : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  <textarea 
                    rows="2"
                    placeholder={`Inquire to ${currentProfile.name} directly concerning active luxury portfolios...`}
                    value={formData.message}
                    onChange={(e) => setFormData(p => ({ ...p, message: e.target.value }))}
                    className={`w-full border focus:border-indigo-400 focus:ring-2 focus:ring-indigo-400/5 text-xs p-3.5 rounded-xl outline-none transition-all font-medium resize-none ${
                      darkMode 
                        ? 'bg-slate-950 border-slate-800 text-white placeholder-slate-600' 
                        : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400'
                    }`}
                  />

                  <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t ${
                    darkMode ? 'border-slate-800' : 'border-slate-200/60'
                  }`}>
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] font-bold text-slate-400">
                      <a href={`tel:${currentProfile.phone}`} className="flex items-center gap-1.5 hover:text-indigo-400 transition-colors">
                        <Phone className="w-3.5 h-3.5 text-slate-500" /> {currentProfile.phone}
                      </a>
                      <a href={`mailto:${currentProfile.email}`} className="flex items-center gap-1.5 hover:text-indigo-400 transition-colors">
                        <Mail className="w-3.5 h-3.5 text-slate-500" /> {currentProfile.email}
                      </a>
                    </div>

                    <button 
                      type="submit"
                      className={`text-xs font-bold pl-4 pr-3.5 py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 group self-end sm:self-auto shadow-sm ${
                        darkMode 
                          ? 'bg-indigo-600 text-white hover:bg-indigo-500' 
                          : 'bg-slate-900 text-white hover:bg-indigo-600'
                      }`}
                    >
                      Connect
                      <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`flex flex-col items-center justify-center text-center py-6 rounded-2xl border p-4 shadow-inner ${
                    darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100'
                  }`}
                >
                  <CheckCircle2 className="w-7 h-7 text-emerald-500 mb-2" />
                  <h5 className={`font-extrabold text-sm ${darkMode ? 'text-white' : 'text-slate-800'}`}>Message Forwarded</h5>
                  <p className="text-slate-400 font-medium text-[11px] max-w-xs mt-1">
                    Your transmission has been securely routed to {currentProfile.name}. Expect feedback within 1 business day.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}