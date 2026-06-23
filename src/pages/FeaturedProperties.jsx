import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bed, Bath, Maximize, Star, ArrowUpRight, Heart } from 'lucide-react';

const FEATURED_DATA = [
  {
    id: 1,
    category: "Villa",
    title: "The Obsidian Modern Architectural Villa",
    location: "Bel Air, Los Angeles",
    price: "$4,850,000",
    rating: 4.95,
    beds: 5,
    baths: 6,
    sqft: "6,200 sq ft",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    isPopular: true
  },
  {
    id: 2,
    category: "Penthouse",
    title: "Glass Pavilion Sky Penthouse",
    location: "Downtown Los Angeles",
    price: "$2,950,000",
    rating: 4.88,
    beds: 3,
    baths: 3.5,
    sqft: "3,800 sq ft",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    isPopular: false
  },
  {
    id: 3,
    category: "Apartment",
    title: "Minimalist Smart Studio Unit",
    location: "Westwood, Los Angeles",
    price: "$890,000",
    rating: 4.76,
    beds: 1,
    baths: 1,
    sqft: "950 sq ft",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80",
    isPopular: true
  },
  {
    id: 4,
    category: "Villa",
    title: "Serene Laurel Canyon Retreat",
    location: "Hollywood Hills, LA",
    price: "$3,150,000",
    rating: 4.91,
    beds: 4,
    baths: 4,
    sqft: "4,100 sq ft",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    isPopular: false
  },
  {
    id: 5,
    category: "Penthouse",
    title: "Pacific Horizon Coastal Highrise",
    location: "Santa Monica, LA",
    price: "$5,400,000",
    rating: 4.98,
    beds: 4,
    baths: 5,
    sqft: "5,500 sq ft",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    isPopular: true
  },
  {
    id: 6,
    category: "Apartment",
    title: "Industrial Loft Concept Space",
    location: "Arts District, Los Angeles",
    price: "$1,250,000",
    rating: 4.82,
    beds: 2,
    baths: 2,
    sqft: "1,850 sq ft",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80",
    isPopular: false
  }
];

export default function FeaturedProperties({ darkMode }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [favorites, setFavorites] = useState([]);

  const categories = ['All', 'Villa', 'Penthouse', 'Apartment'];

  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const filteredListings = useMemo(() => {
    if (selectedCategory === 'All') return FEATURED_DATA;
    return FEATURED_DATA.filter(item => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="featured" className={`transition-colors duration-300 py-20 px-4 pt-8 font-oswald md:px-6 lg:px-8 max-w-[1440px] mx-auto border-t ${
      darkMode ? 'bg-slate-950 border-slate-900' : 'bg-[#f8fafc] border-slate-100'
    }`}>
      
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className={`text-start text-3xl md:text-4xl font-black tracking-tight mt-3 transition-colors duration-300 ${
            darkMode ? 'text-white' : 'text-slate-800'
          }`}>
            Featured Properties
          </h2>
          <p className={`text-start font-medium text-sm sm:text-base max-w-xl mt-2 leading-relaxed transition-colors duration-300 ${
            darkMode ? 'text-slate-400' : 'text-slate-500'
          }`}>
            Explore the most exclusive architectural designs, luxury estates, and curated penthouses currently active on the market.
          </p>
        </div>

        <div className={`flex flex-wrap gap-2 p-1.5 rounded-2xl border shadow-sm self-start md:self-auto transition-colors duration-300 ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200/60'
        }`}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs font-bold px-4 py-2.5 rounded-xl transition-all duration-300 relative ${
                selectedCategory === cat 
                  ? 'text-white' 
                  : darkMode 
                    ? 'text-slate-400 hover:text-white hover:bg-slate-800' 
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {selectedCategory === cat && (
                <motion.div 
                  layoutId="activeCategoryIndicator"
                  className={`absolute inset-0 rounded-xl z-0 shadow-md ${
                    darkMode ? 'bg-indigo-600 shadow-indigo-950/50' : 'bg-indigo-600 shadow-indigo-100'
                  }`}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredListings.map((property) => {
            const isFav = favorites.includes(property.id);
            return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={property.id}
                className={`group border rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full ${
                  darkMode 
                    ? 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900' 
                    : 'bg-white border-slate-100 hover:border-slate-200/80'
                }`}
              >
                <div className="relative h-64 overflow-hidden bg-slate-800 flex-shrink-0">
                  <motion.img 
                    src={property.image} 
                    alt={property.title} 
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="w-full h-full object-cover"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />

                  <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
                    <div className="flex gap-1.5">
                      <span className={`backdrop-blur-md text-[10px] font-extrabold px-2.5 py-1.5 rounded-lg shadow-sm tracking-wide uppercase ${
                        darkMode ? 'bg-slate-900/90 text-slate-200' : 'bg-white/90 text-slate-800'
                      }`}>
                        {property.category}
                      </span>
                      {property.isPopular && (
                        <span className="bg-amber-500 text-white text-[10px] font-extrabold px-2.5 py-1.5 rounded-lg shadow-sm tracking-wide uppercase">
                          ★ Popular
                        </span>
                      )}
                    </div>
                    
                    <button 
                      onClick={(e) => toggleFavorite(property.id, e)}
                      className={`p-2 rounded-full backdrop-blur-md transition-all shadow-sm ${
                        isFav 
                          ? 'bg-red-500 text-white' 
                          : darkMode
                            ? 'bg-slate-900/80 text-slate-400 hover:text-red-400 hover:bg-slate-800'
                            : 'bg-white/80 text-slate-600 hover:text-red-500 hover:bg-white'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                      <span>{property.location}</span>
                      <div className="flex items-center text-amber-500 gap-1">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{property.rating}</span>
                      </div>
                    </div>

                    <h3 className={`text-start text-lg font-bold tracking-tight group-hover:text-indigo-400 transition-colors line-clamp-1 ${
                      darkMode ? 'text-slate-100' : 'text-slate-800'
                    }`}>
                      {property.title}
                    </h3>
                  </div>

                  <div className={`grid grid-cols-3 gap-2 py-4 my-4 border-y text-xs font-semibold ${
                    darkMode ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-500'
                  }`}>
                    <div className={`flex items-center gap-1.5 justify-center p-2 rounded-xl ${darkMode ? 'bg-slate-950/40' : 'bg-slate-50'}`}>
                      <Bed className="w-3.5 h-3.5 text-slate-500" />
                      <span>{property.beds} Beds</span>
                    </div>
                    <div className={`flex items-center gap-1.5 justify-center p-2 rounded-xl ${darkMode ? 'bg-slate-950/40' : 'bg-slate-50'}`}>
                      <Bath className="w-3.5 h-3.5 text-slate-500" />
                      <span>{property.baths} Baths</span>
                    </div>
                    <div className={`flex items-center gap-1.5 justify-center p-2 rounded-xl ${darkMode ? 'bg-slate-950/40' : 'bg-slate-50'}`}>
                      <Maximize className="w-3.5 h-3.5 text-slate-500" />
                      <span className="truncate">{property.sqft}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Purchase Price</p>
                      <p className={`text-xl font-black tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'}`}>{property.price}</p>
                    </div>
                    
                    <button className={`flex items-center gap-1.5 text-xs font-bold pl-4 pr-3.5 py-3 rounded-xl transition-all duration-200 group/btn shadow-md ${
                      darkMode 
                        ? 'bg-indigo-600 hover:bg-indigo-500 text-white' 
                        : 'bg-slate-900 hover:bg-indigo-600 text-white'
                    }`}>
                      View Details
                      <ArrowUpRight className="w-4 h-4 transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}