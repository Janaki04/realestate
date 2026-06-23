import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, X, SlidersHorizontal, Star, Home, 
  Users, Bed, Bath, Plus, Minus 
} from 'lucide-react';

const INITIAL_PROPERTIES = [
  {
    id: 1,
    title: "Fully Furnished Smart Studio Apartment",
    rating: 4.8,
    host: "Mercedes Vito",
    guests: 2,
    bedrooms: 1,
    bathrooms: 2,
    type: "Entire Studio Apartment",
    price: 720000,
    formattedPrice: "$720,000",
    beds: 4,
    baths: 4,
    freeCancel: true,
    instantBook: true,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    title: "Furnished Apartment",
    rating: 3.8,
    host: "Mercedes Vito",
    guests: 4,
    bedrooms: 3,
    bathrooms: 2,
    type: "Entire home",
    price: 155000,
    formattedPrice: "$155,000",
    beds: 3,
    baths: 2,
    freeCancel: true,
    instantBook: false,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    title: "Classic Studio Apartment",
    rating: 4.0,
    host: "Mercedes Vito",
    guests: 2,
    bedrooms: 2,
    bathrooms: 2,
    type: "Share with Super Host",
    price: 357000,
    formattedPrice: "$357,000",
    beds: 2,
    baths: 2,
    freeCancel: false,
    instantBook: true,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=600&q=80",
  },
   {
    id: 4,
    title: "Furnished Apartment",
    rating: 3.8,
    host: "Mercedes Vito",
    guests: 4,
    bedrooms: 3,
    bathrooms: 2,
    type: "Entire home",
    price: 155000,
    formattedPrice: "$155,000",
    beds: 3,
    baths: 2,
    freeCancel: true,
    instantBook: false,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    title: "Classic Studio Apartment",
    rating: 4.0,
    host: "Mercedes Vito",
    guests: 2,
    bedrooms: 2,
    bathrooms: 2,
    type: "Share with Super Host",
    price: 357000,
    formattedPrice: "$357,000",
    beds: 2,
    baths: 2,
    freeCancel: false,
    instantBook: true,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=600&q=80",
  }
];

const MAP_MARKERS = [
  { id: 1, price: "720K", top: "33%", left: "58%" },
  { id: 2, price: "155K", top: "55%", left: "61%", isFeatured: true },
  { id: 3, price: "357K", top: "63%", left: "74%" },
  { id: 4, price: "98K", top: "40%", left: "71%" },
  { id: 5, price: "328K", top: "46%", left: "77%" },
  { id: 6, price: "108K", top: "50%", left: "70%" },
  { id: 7, price: "128K", top: "53%", left: "73%" },
  { id: 8, price: "407K", top: "57%", left: "66%" },
  { id: 9, price: "101K", top: "56%", left: "77%" },
  { id: 10, price: "121K", top: "63%", left: "62%" },
  { id: 11, price: "999K", top: "65%", left: "68%" },
  { id: 12, price: "383K", top: "69%", left: "59%" },
  { id: 13, price: "333K", top: "67%", left: "77%" },
];

export default function PropertySearch({ darkMode }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProperty, setSelectedProperty] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(13);
  
  const [filters, setFilters] = useState({
    freeCancel: false,
    under500k: false,
    instantBook: false,
  });

  const toggleFilter = (key) => {
    setFilters(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredProperties = useMemo(() => {
    return INITIAL_PROPERTIES.filter(property => {
      const matchesSearch = property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            property.type.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCancel = !filters.freeCancel || property.freeCancel;
      const matchesPrice = !filters.under500k || property.price < 500000;
      const matchesInstant = !filters.instantBook || property.instantBook;
      
      return matchesSearch && matchesCancel && matchesPrice && matchesInstant;
    });
  }, [searchQuery, filters]);

  const activePreviewData = useMemo(() => {
    return INITIAL_PROPERTIES.find(p => p.id === selectedProperty);
  }, [selectedProperty]);

  return (
    <div className={`transition-colors duration-300 font-oswald antialiased p-2 md:p-4 md:px-6 lg:p-6 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#f8fafc] text-[#2d3748]'
    }`}>
      <div>
        <h2 className={`text-start text-3xl md:text-4xl pb-3 font-black tracking-tight mt-3 transition-colors duration-300 ${
          darkMode ? 'text-white' : 'text-slate-800'
        }`}>
          Property Listing
        </h2>
        <p className={`text-start pb-5 font-medium text-sm sm:text-base max-w-xl mt-2 leading-relaxed transition-colors duration-300 ${
          darkMode ? 'text-slate-400' : 'text-slate-500'
        }`}>
          Search the most exclusive architectural designs, luxury estates, and curated penthouses currently active on the market.
        </p>
      </div>

      <div className={`max-w-[1440px] mx-auto rounded-3xl overflow-hidden border transition-all duration-300 ${
        darkMode ? 'bg-slate-900 border-slate-800 shadow-xl shadow-black/20' : 'bg-white border-slate-100 shadow-sm'
      }`}>
        
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          
          <section className="col-span-1 lg:col-span-5 p-4 md:p-6 lg:max-h-[calc(100vh-120px)] overflow-y-auto custom-scrollbar">
            
            <div className={`mb-5 relative flex items-center rounded-2xl border transition-all p-1.5 pl-4 focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-400/5 ${
              darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200/60'
            }`}>
              <Search className="w-4 h-4 text-slate-400 mr-2.5 flex-shrink-0" />
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by apartment type or title..." 
                className={`w-full bg-transparent border-none outline-none text-sm font-medium focus:ring-0 ${
                  darkMode ? 'text-slate-100 placeholder-slate-500' : 'text-slate-700 placeholder-slate-400'
                }`}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="p-1 text-slate-400 hover:text-slate-200 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="mb-6 flex items-baseline justify-between">
              <div>
                <span className="flex text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <span className="text-indigo-500 mr-1">{filteredProperties.length}</span> - Stays Available
                </span>
                <h2 className={`text-xl md:text-2xl font-extrabold tracking-tight mt-0.5 transition-colors duration-300 ${
                  darkMode ? 'text-slate-100' : 'text-slate-800'
                }`}>
                  Stays in Los Angeles
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-6">
              {[
                { id: 'freeCancel', label: 'Free cancellation' },
                { id: 'under500k', label: 'Under $500k' },
                { id: 'instantBook', label: 'Instant Book' }
              ].map((filter) => {
                const isActive = filters[filter.id];
                return (
                  <button 
                    key={filter.id}
                    onClick={() => toggleFilter(filter.id)}
                    className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all duration-200 ${
                      isActive 
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' 
                        : darkMode
                          ? 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-600'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {filteredProperties.length > 0 ? (
                  filteredProperties.map((item) => {
                    const isSelected = selectedProperty === item.id;
                    return (
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        key={item.id}
                        onClick={() => setSelectedProperty(item.id)}
                        whileHover={{ y: -2 }}
                        className={`flex flex-col sm:flex-row border rounded-2xl overflow-hidden cursor-pointer p-3 gap-4 transition-all duration-300 ${
                          isSelected 
                            ? 'border-indigo-500 ring-2 ring-indigo-500/10 shadow-md bg-indigo-500/5' 
                            : darkMode
                              ? 'bg-slate-800/40 border-slate-800/80 hover:border-slate-700 hover:bg-slate-800/80'
                              : 'bg-white border-slate-100 hover:border-slate-200 hover:shadow-sm'
                        }`}
                      >
                        <div className="w-full sm:w-44 h-40 rounded-xl overflow-hidden relative flex-shrink-0 bg-slate-800">
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        </div>

                        <div className="flex flex-col justify-between py-1 flex-1">
                          <div>
                            <h3 className={`font-bold text-[15px] leading-snug line-clamp-2 mb-1.5 transition-colors duration-300 ${
                              darkMode ? 'text-slate-100' : 'text-slate-800'
                            }`}>{item.title}</h3>
                            
                            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 mb-3">
                              <div className="flex items-center text-amber-500 gap-0.5">
                                <Star className="w-3.5 h-3.5 fill-current" />
                                <span className={darkMode ? 'text-amber-400' : 'text-amber-500'}>{item.rating}</span>
                              </div>
                              <span className="text-slate-600">•</span>
                              <span>{item.host}</span>
                            </div>
                            
                            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-400 font-medium">
                              <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-slate-500" /> {item.guests} guests</span>
                              <span className="flex items-center gap-1"><Bed className="w-3.5 h-3.5 text-slate-500" /> {item.bedrooms} bed</span>
                              <span className="flex items-center gap-1"><Bath className="w-3.5 h-3.5 text-slate-500" /> {item.bathrooms} bath</span>
                            </div>
                          </div>

                          <div className={`mt-4 sm:mt-0 pt-3 border-t flex items-center justify-between text-xs font-bold text-indigo-400 ${
                            darkMode ? 'border-slate-800' : 'border-slate-100'
                          }`}>
                            <div className="flex items-center gap-2">
                              <Home className="w-3.5 h-3.5" />
                              <span>{item.type}</span>
                            </div>
                            <span className={`font-black text-sm ${darkMode ? 'text-white' : 'text-slate-900'}`}>{item.formattedPrice}</span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`text-center py-12 px-4 border border-dashed rounded-2xl ${
                      darkMode ? 'border-slate-800' : 'border-slate-200'
                    }`}
                  >
                    <p className="text-sm font-semibold text-slate-500">No properties matches your filter combinations.</p>
                    <button 
                      onClick={() => {setFilters({ freeCancel: false, under500k: false, instantBook: false }); setSearchQuery('');}}
                      className="mt-3 text-xs font-bold text-indigo-400 underline hover:text-indigo-300"
                    >
                      Clear All Filters
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>

          <section className={`hidden lg:block lg:col-span-7 relative h-[calc(100vh-120px)] overflow-hidden transition-colors duration-300 ${
            darkMode ? 'bg-slate-950' : 'bg-[#cbd5e1]'
          }`}>
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500"
              style={{ 
                backgroundImage: `url('https://api.mapbox.com/styles/v1/mapbox/${darkMode ? 'dark-v10' : 'light-v10'}/static/-118.2437,34.0522,${zoomLevel - 2},0/800x800?access_token=mock')`,
              }}
            >
              <div className={`absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:16px_16px]`} />

              <div className="absolute top-[52%] left-[68%] -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border-2 border-indigo-500/30 bg-indigo-500/5 pointer-events-none animate-[pulse_4s_infinite]" />

              {MAP_MARKERS.map((marker) => {
                const isActiveListing = marker.id === selectedProperty;
                const matchesFilterState = !filteredProperties.length || filteredProperties.some(p => p.id === marker.id) || marker.id > 3;

                return (
                  <button
                    key={marker.id}
                    onClick={() => {
                      if (marker.id <= 3) setSelectedProperty(marker.id);
                    }}
                    style={{ top: marker.top, left: marker.left }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 text-xs font-bold px-2.5 py-1.5 rounded-lg shadow-md transition-all duration-300 transform hover:scale-110 ${
                      isActiveListing 
                        ? 'bg-indigo-600 text-white z-30 scale-110 ring-4 ring-indigo-600/20' 
                        : darkMode 
                          ? 'bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white border border-slate-700'
                          : 'bg-white text-slate-800 hover:bg-slate-50 z-10'
                    } ${!matchesFilterState ? 'opacity-20 scale-90 pointer-events-none' : 'opacity-100'}`}
                  >
                    ${marker.price}
                  </button>
                );
              })}

              <AnimatePresence>
                {activePreviewData && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ type: "spring", damping: 22 }}
                    className={`absolute top-[12%] left-[51%] rounded-2xl p-2 shadow-xl border max-w-[190px] z-40 transition-colors duration-300 ${
                      darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                    }`}
                  >
                    <div className="w-full h-24 rounded-xl overflow-hidden mb-2 bg-slate-800">
                      <img src={activePreviewData.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="px-1 pb-1">
                      <p className={`text-[13px] font-black ${darkMode ? 'text-white' : 'text-slate-900'}`}>{activePreviewData.formattedPrice}</p>
                      <p className="text-[10px] font-semibold text-slate-400 mt-0.5">
                        {activePreviewData.beds} Beds <span className="mx-0.5">•</span> {activePreviewData.baths} Baths
                      </p>
                    </div>
                    {/* Anchoring geometric pointer tag clip */}
                    <div className={`absolute bottom-0 left-1/3 -translate-x-1/2 translate-y-full w-0 h-0 border-x-8 border-x-transparent border-t-8 ${
                      darkMode ? 'border-t-slate-900' : 'border-t-white'
                    }`} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className={`absolute right-6 top-6 rounded-xl shadow-lg border flex flex-col overflow-hidden z-20 ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
            }`}>
              <button 
                onClick={() => setZoomLevel(p => Math.min(p + 1, 18))} 
                className={`p-2.5 text-slate-400 transition-colors ${darkMode ? 'hover:bg-slate-800 hover:text-white border-b border-slate-800' : 'hover:bg-slate-50 hover:text-slate-600 border-b border-slate-100'}`}
              >
                <Plus className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setZoomLevel(p => Math.max(p - 1, 10))} 
                className={`p-2.5 text-slate-400 transition-colors ${darkMode ? 'hover:bg-slate-800 hover:text-white' : 'hover:bg-slate-50 hover:text-slate-600'}`}
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}