import React from 'react';
import { motion } from 'framer-motion';
import PropertySearch from './PropertySearch';
import FeaturedProperties from './FeaturedProperties';
import AgentProfile from './AgentProfile';
import Testimonials from './Testimonials';
import Footer from '../components/Footer';
import image1 from "../assets/image1.jpg";

export default function Hero({ darkMode }) {
  return (
    <div className={`w-full font-sans antialiased overflow-x-hidden transition-colors duration-300 ${
      darkMode ? 'bg-slate-950 text-white' : 'bg-[#f8fafc] text-slate-900'
    }`}>
      
      <div className={`relative min-h-screen flex flex-col justify-between text-white transition-colors duration-300 ${
        darkMode ? 'bg-slate-950' : 'bg-slate-900'
      }`}>
        
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.div 
            initial={{ scale: 1.05 }}
            animate={{ 
              scale: 1.12, 
              y: [-8, 8, -8],
              x: [-4, 4, -4]
            }}
            transition={{ 
              duration: 12, 
              repeat: Infinity, 
              repeatType: "mirror",
              ease: "easeInOut" 
            }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: `url(${image1})` 
            }}
          />
          <div className={`absolute inset-0 backdrop-blur-[0.5px] transition-colors duration-300 ${
            darkMode ? 'bg-slate-950/60' : 'bg-slate-900/50'
          }`} />
          <div className={`absolute inset-0 bg-gradient-to-b via-transparent transition-colors duration-300 ${
            darkMode ? 'from-slate-950/80 to-slate-950' : 'from-slate-900/70 to-slate-900'
          }`} />
        </div>

        <div className="w-full h-4 relative z-10" /> 

        <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto py-20">
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`inline-flex items-center gap-2 border text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full mb-6 backdrop-blur-md transition-colors ${
              darkMode 
                ? 'bg-white/5 border-white/10 text-amber-400' 
                : 'bg-white/10 border-white/20 text-amber-300'
            }`}
          >
            ✦ Luxury Real Estate Reimagined
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className={`text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.1] mb-6 drop-shadow-md uppercase transition-colors ${
              darkMode ? 'text-slate-100' : 'text-amber-50'
            }`}
          >
            Find Your Place <br />
            <span className="text-white">In The Sun</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={`text-base sm:text-xl font-medium max-w-2xl leading-relaxed mb-10 drop-shadow-sm transition-colors ${
              darkMode ? 'text-slate-400' : 'text-slate-200/90'
            }`}
          >
            A curated boutique collection of verified, luxury residences in the heart of metropolitan Los Angeles.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            <button className={`font-bold text-sm tracking-wide px-8 py-4 rounded-full shadow-xl transition-all uppercase ${
              darkMode 
                ? 'bg-indigo-600 text-white hover:bg-indigo-500' 
                : 'bg-white text-slate-900 hover:bg-slate-100'
            }`}>
              Explore More
            </button>
          </motion.div>
        </main>

        <footer className={`relative z-10 w-full border-t px-6 py-6 mt-auto transition-colors duration-300 ${
          darkMode ? 'border-white/5 bg-slate-950/40' : 'border-white/10 bg-slate-900/20'
        }`}>
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left items-center">
            <div className="flex flex-col md:items-center justify-center border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0">
              <span className="text-xl font-black text-white">$1.2B+</span>
              <span className="text-[11px] font-bold tracking-widest text-slate-300 uppercase mt-0.5">Closed Volume</span>
            </div>

            <div className="flex flex-col md:items-center justify-center border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0">
              <span className="text-xl font-black text-white">430+</span>
              <span className="text-[11px] font-bold tracking-widest text-slate-300 uppercase mt-0.5">Verified Stays</span>
            </div>

            <div className="flex flex-col md:items-center justify-center">
              <span className="text-xl font-black text-white">100%</span>
              <span className="text-[11px] font-bold tracking-widest text-slate-300 uppercase mt-0.5">Verified Local Experts</span>
            </div>
          </div>
        </footer>
      </div>

      {/* --- EXTERNAL SUB-SECTIONS COMPONENT BLOCK WITH EXPLICIT NAVIGATION IDS --- */}
      <div className="w-full relative z-20">
        <div id="listings">
          <PropertySearch darkMode={darkMode} />
        </div>
        
        <div id="featured">
          <FeaturedProperties darkMode={darkMode} />
        </div>
        
        <div id="representation">
          <AgentProfile darkMode={darkMode} />
        </div>
        
        <div id="testimonials">
          <Testimonials darkMode={darkMode} />
        </div>
        
        <div id="contact">
          <Footer darkMode={darkMode} />
        </div>
      </div>
    </div>
  );
}