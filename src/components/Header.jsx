import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Sun, Moon } from 'lucide-react';
import { useState } from 'react';

function Header({ darkMode, setDarkMode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    
  const navItems = [
    { name: 'Property Listing', href: '#listings' },
    { name: 'Featured Properties', href: '#featured' },
    { name: 'Agent/Owner', href: '#representation' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact/Inquiry', href: '#contact' },
  ];

  return (
    <header className={`sticky top-0 z-50 px-6 py-4 font-oswald transition-colors duration-300 backdrop-blur-md border-b ${
      darkMode ? 'bg-slate-950/90 border-slate-800 text-white' : 'bg-white/90 border-slate-100 text-slate-800'
    }`}>
      <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
        
        <div className={`flex items-center gap-2 p-2.5 rounded-xl cursor-pointer transition-colors ${
          darkMode ? 'text-indigo-400 bg-white/5 hover:bg-white/10' : 'text-indigo-600 bg-indigo-50 hover:bg-indigo-100'
        }`}>
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2z"/>
          </svg>
        </div>

        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`text-[14px] font-bold px-3 py-2 rounded-xl transition-all duration-200 ${
                darkMode 
                  ? 'text-slate-300 hover:text-white hover:bg-white/5' 
                  : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
              }`}
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-6 flex-shrink-0">
          <a href="tel:+18006578976" className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
            darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-indigo-600'
          }`}>
            <Phone className="w-4 h-4 text-slate-400" />
            <span>+1 (800) 657 8976</span>
          </a>
          
          <button 
            type="button"
            onClick={() => setDarkMode(!darkMode)}
            className={`relative w-14 h-8 rounded-full p-1 cursor-pointer flex items-center justify-between border overflow-hidden transition-colors duration-300 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
            }`}
            aria-label="Toggle Theme Mode"
          >
            <motion.div 
              layout
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              animate={{ x: darkMode ? 24 : 0 }}
              className={`absolute top-1 bottom-1 left-1 w-6 rounded-full z-0 pointer-events-none ${
                darkMode ? 'bg-indigo-500' : 'bg-slate-900'
              }`}
            />

            <span className={`z-10 pl-1 transition-colors duration-200 pointer-events-none ${!darkMode ? 'text-white' : 'text-slate-500'}`}>
              <Sun className="w-3.5 h-3.5" />
            </span>

            <span className={`z-10 pr-1 transition-colors duration-200 pointer-events-none ${darkMode ? 'text-white' : 'text-slate-400'}`}>
              <Moon className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>

        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`lg:hidden p-2 rounded-xl transition-colors ${
            darkMode ? 'text-slate-400 hover:bg-white/5' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen 
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/> 
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`lg:hidden mt-4 pt-4 border-t space-y-4 overflow-hidden rounded-2xl p-2 transition-colors duration-300 ${
              darkMode ? 'border-slate-800 bg-slate-950' : 'border-slate-100 bg-white'
            }`}
          >
            <div className="space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block text-sm font-bold p-2.5 rounded-xl transition-colors ${
                    darkMode 
                      ? 'text-slate-300 hover:text-white hover:bg-white/5' 
                      : 'text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>

            <div className={`pt-4 border-t flex items-center justify-between px-2.5 ${
              darkMode ? 'border-slate-800' : 'border-slate-100'
            }`}>
              <span className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                Appearance
              </span>
              <button 
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className={`w-12 h-7 rounded-full p-1 flex items-center relative border transition-colors duration-300 ${
                  darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
                }`}
              >
                <motion.div 
                  layout
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  animate={{ x: darkMode ? 18 : 0 }}
                  className={`w-5 h-5 rounded-full absolute left-1 ${darkMode ? 'bg-indigo-500' : 'bg-slate-900'}`}
                />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;