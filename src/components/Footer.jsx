import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Mail, Phone, MapPin, ArrowUpRight, CheckCircle2, 
   Sparkles, Send 
} from 'lucide-react';
import { toast } from "react-toastify";

export default function Footer() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setFormSubmitted(true);
     toast.success("Data Submitted Successfully! Our team will respond shortly.")
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 font-oswald antialiased pt-20 border-t border-white/5 relative overflow-hidden">
      
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 md:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10 items-start">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="text-startspace-y-3">
              <span className="w-fit text-start text-xs font-bold text-amber-400 uppercase tracking-widest bg-white/5 border border-white/10 px-3 py-1.5 rounded-full flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" /> Connect With Us
              </span>
              <h2 className="text-start text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                Ready to Secure Your <br />
                <span className="text-slate-200">Next Destination?</span>
              </h2>
            </div>
            
            <p className="text-start text-slate-400 text-sm md:text-base font-medium max-w-md leading-relaxed">
              Whether you are listing an architectural asset, our dedicated team routes your message to the perfect match instantly.
            </p>

            <div className="space-y-4 pt-4 text-xs font-bold text-slate-300">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-amber-400">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">Direct Line</p>
                  <a href="tel:+18006578976" className="hover:text-white transition-colors">+1 (800) 657-8976</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-indigo-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">General Press & Inquiries</p>
                  <a href="mailto:concierge@luxuryagency.com" className="hover:text-white transition-colors">concierge@luxuryagency.com</a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl text-slate-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">HQ Showroom</p>
                  <p className="text-slate-400 font-medium">Hitech City, Hyderabad</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white/[0.02] border border-white/10 rounded-[32px] p-6 md:p-8 backdrop-blur-md relative">
            <AnimatePresence mode="wait">
              {!formSubmitted ? (
                <motion.form 
                  key="footer-contact"
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubmit} 
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="flex text-[11px] font-bold uppercase tracking-wider text-slate-400 pl-1">Full Name</label>
                      <input 
                        type="text" required placeholder="John Doe"
                        value={formData.name} onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 text-xs p-3.5 rounded-xl outline-none transition-all font-medium placeholder-slate-600"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="flex text-[11px] font-bold uppercase tracking-wider text-slate-400 pl-1">Email Address</label>
                      <input 
                        type="email" required placeholder="john@example.com"
                        value={formData.email} onChange={(e) => setFormData(p => ({ ...p, email: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 text-xs p-3.5 rounded-xl outline-none transition-all font-medium placeholder-slate-600"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="flex text-[11px] font-bold uppercase tracking-wider text-slate-400 pl-1">Message</label>
                    <textarea 
                      rows="3" required placeholder="Tell us about the property or portfolio layout you are pursuing..."
                      value={formData.message} onChange={(e) => setFormData(p => ({ ...p, message: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 text-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10 text-xs p-3.5 rounded-xl outline-none transition-all font-medium placeholder-slate-600 resize-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button 
                      type="submit"
                      className="w-full sm:w-auto bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black pl-6 pr-5 py-3.5 rounded-xl shadow-lg shadow-amber-500/10 flex items-center justify-center gap-2 transition-colors group"
                    >
                      Submit
                      <Send className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="p-4 bg-emerald-500/10 rounded-full text-emerald-400 border border-emerald-500/20 mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-black text-white text-lg">Inquiry Routed Safely</h4>
                  <p className="text-slate-400 font-medium text-xs max-w-xs mt-2 leading-relaxed">
                    Thank you {formData.name}. Our premium concierge division has logged your brief and will respond within 1 business day.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </footer>
  );
}