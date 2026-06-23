import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle } from 'lucide-react';

const TESTIMONIALS_DATA = [
  {
    id: 1,
    name: "Sarah & David K.",
    role: "Bel Air Villa Buyers",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    quote: "Working with Mercedes Vito was an absolute masterclass in real estate. Her absolute discretion, prompt data metrics, and effortless negotiation skills secured our family's architectural dream home below market valuation.",
    verified: true
  },
  {
    id: 2,
    name: "Marcus Vance",
    role: "Sky Penthouse Investor",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    rating: 5,
    quote: "The seamless transparency provided between Julian Vance's engineering team and the brokerage firm was incredibly elite. The smart systems and concrete finishes exceeded all architectural projections.",
    verified: true
  },
  {
    id: 3,
    name: "Elena Rostova",
    role: "Luxury Portfolio Client",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
    rating: 4.9,
    quote: "Unrivaled representation. From custom virtual static map overlays to offline portfolio access, every part of our residential procurement timeline was treated with extreme precision and security.",
    verified: true
  }
];

export default function Testimonials({ darkMode }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  const handlePaginate = (newDirection) => {
    setDirection(newDirection);
    setActiveIndex((prev) => {
      let next = prev + newDirection;
      if (next < 0) next = TESTIMONIALS_DATA.length - 1;
      if (next >= TESTIMONIALS_DATA.length) next = 0;
      return next;
    });
  };

  const currentItem = TESTIMONIALS_DATA[activeIndex];

  return (
    <section id="testimonials" className={`transition-colors font-oswald duration-300 py-20 px-4 md:px-6 lg:px-8 max-w-[1440px] mx-auto border-t overflow-hidden ${
      darkMode ? 'bg-slate-950 border-slate-900' : 'bg-slate-50 border-slate-100'
    }`}>
      <div className="max-w-4xl mx-auto space-y-12">
        
        <div className="text-center space-y-3">
          <h2 className={`text-3xl md:text-4xl font-black tracking-tight transition-colors duration-300 ${
            darkMode ? 'text-white' : 'text-slate-800'
          }`}>
            Trusted By Elite Portfolios
          </h2>
          <p className={`font-medium text-sm sm:text-base max-w-lg mx-auto transition-colors duration-300 ${
            darkMode ? 'text-slate-400' : 'text-slate-500'
          }`}>
            Read direct feedback regarding our high-end transactional representation across Southern California.
          </p>
        </div>

        <div className={`relative rounded-[32px] p-6 md:p-12 border transition-colors duration-300 min-h-[340px] flex flex-col justify-between ${
          darkMode ? 'bg-slate-900 border-slate-800 shadow-xl shadow-black/20' : 'bg-white border-slate-200/60 shadow-xl shadow-slate-100/50'
        }`}>
          
          <div className={`absolute top-6 right-8 pointer-events-none transition-colors duration-300 ${
            darkMode ? 'text-slate-800' : 'text-slate-100'
          }`}>
            <Quote className="w-24 h-24 stroke-[4px] opacity-60" />
          </div>

          <div className="relative flex-1 flex flex-col justify-center overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentItem.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="space-y-6"
              >
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                  <span className={`text-xs font-bold ml-2 transition-colors duration-300 ${
                    darkMode ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                    {currentItem.rating} Rating
                  </span>
                </div>

                <blockquote className={`flex text-start text-lg md:text-xl font-bold leading-relaxed tracking-tight max-w-3xl transition-colors duration-300 ${
                  darkMode ? 'text-slate-100' : 'text-slate-800'
                }`}>
                  "{currentItem.quote}"
                </blockquote>

                <div className="flex items-center gap-3 pt-2">
                  <div className={`w-11 h-11 rounded-full overflow-hidden border-2 flex-shrink-0 transition-colors duration-300 ${
                    darkMode ? 'bg-slate-800 border-slate-900' : 'bg-slate-100 border-slate-50'
                  }`}>
                    <img src={currentItem.avatar} alt={currentItem.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className={`text-start font-extrabold text-sm flex items-center gap-1.5 transition-colors duration-300 ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {currentItem.name}
                      {currentItem.verified && (
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500/10" title="Verified Transaction" />
                      )}
                    </h4>
                    <p className={`text-[11px] font-bold uppercase tracking-wider mt-0.5 transition-colors duration-300 ${
                      darkMode ? 'text-slate-500' : 'text-slate-400'
                    }`}>
                      {currentItem.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className={`flex items-center justify-between pt-8 border-t mt-8 relative z-10 transition-colors duration-300 ${
            darkMode ? 'border-slate-800' : 'border-slate-100'
          }`}>
            <div className="flex gap-2">
              {TESTIMONIALS_DATA.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > activeIndex ? 1 : -1);
                    setActiveIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === idx 
                      ? darkMode ? 'w-6 bg-indigo-500' : 'w-6 bg-slate-900' 
                      : darkMode ? 'w-2 bg-slate-700 hover:bg-slate-600' : 'w-2 bg-slate-200 hover:bg-slate-300'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handlePaginate(-1)}
                className={`p-2.5 rounded-xl border transition-colors shadow-sm ${
                  darkMode 
                    ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300' 
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                }`}
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => handlePaginate(1)}
                className={`p-2.5 rounded-xl border transition-colors shadow-sm ${
                  darkMode 
                    ? 'border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300' 
                    : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-600'
                }`}
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}