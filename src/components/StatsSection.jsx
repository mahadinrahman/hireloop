import React from 'react';
import { motion } from "motion/react"

const StatsSection = () => {
  
  const statsData = [
    {
      id: 1,
      number: '50K',
      label: 'Active Jobs',
      icon: (
        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: 2,
      number: '12K',
      label: 'Companies',
      icon: (
        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    },
    {
      id: 3,
      number: '2M',
      label: 'Job Seekers',
      icon: (
        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
        </svg>
      )
    },
    {
      id: 4,
      number: '97%',
      label: 'Satisfication Rate',
      icon: (
        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      )
    }
  ];

  return (
    <section className="relative bg-black text-white py-28 px-6 overflow-hidden flex flex-col items-center justify-center min-h-[700px]">
      
      {/* গ্লোব ইমেজ ব্যাকগ্রাউন্ড - হালকা উপরে উঠানো হয়েছে (-top-12 থেকে -top-24 পর্যন্ত অ্যাডজাস্ট করতে পারেন) */}
      <div className="absolute -top-116  md:-top-46 inset-x-0 bottom-0 w-full h-full flex justify-center items-center pointer-events-none select-none z-0 overflow-hidden">
        <img 
          src="/globe.png" 
          alt="Globe Background" 
          className="w-full max-w-[1050px] h-auto object-contain opacity-70" 
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto text-center w-full">
        
        {/* Main Heading Description */}
        <h2 className="text-xl md:text-3xl font-normal text-zinc-300 max-w-2xl mx-auto leading-relaxed tracking-wide mb-6">
          Assisting over <span className="font-semibold text-white">15,000 job seekers</span> <br className="hidden md:inline" />
          find their dream positions.
        </h2>

        {/* Stats Grid Layout - mt-16 দিয়ে কার্ডগুলোকে হালকা নিচে নামানো হয়েছে */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left mt-17">
          {statsData.map((stat) => (
            <div 
              key={stat.id} 
              className="bg-[#0c1013]/1 border border-zinc-500/80 rounded-2xl p-6 flex flex-col justify-between min-h-[180px] shadow-2xl backdrop-blur-md hover:border-zinc-700 transition-all duration-300 group"
            >
              {/* Icon Holder */}
              <div className="mb-4 bg-zinc-900/50 w-9 h-9 flex items-center justify-center rounded-lg border border-zinc-800 mx-auto group-hover:border-zinc-700 transition-colors">
                {stat.icon}
              </div>

              {/* Number and Label */}
              <div>
                <h3 className="text-3xl text-center md:text-4xl font-bold tracking-tight text-white mb-2">
                  {stat.number}
                </h3>
                <p className="text-xs text-center md:text-sm text-zinc-500 font-medium tracking-wide">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default StatsSection;