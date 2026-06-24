import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './pages/Hero';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    // This parent class wrapper changes the text/background colors of the entire page
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#f8fafc] text-slate-800'
    }`}>
      
      {/* 1. Pass down the state variables directly into your Header */}
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      
      {/* 2. Pass down the state variables directly into your Hero layout block */}
      <Hero darkMode={darkMode} />

        <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
      />
      
    </div>
  );
}