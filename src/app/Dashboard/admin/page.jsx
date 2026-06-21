"use client";

import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  AreaChart, Area 
} from 'recharts';
import { Users, Briefcase, Building2, FileText, DollarSign, Calendar, Download } from 'lucide-react';

// ১. বার চার্টের জন্য ডামি ডাটা (Job Posts by Category)
const categoryData = [
  { name: 'Engineering', count: 120 },
  { name: 'Design', count: 80 },
  { name: 'Marketing', count: 50 },
  { name: 'Sales', count: 100 },
  { name: 'Operations', count: 40 },
];

// ২. এরিয়া চার্টের জন্য ডামি ডাটা (New Users 30d)
const userData = [
  { day: 'Day 1', users: 400 },
  { day: 'Day 5', users: 700 },
  { day: 'Day 10', users: 1200 },
  { day: 'Day 15', users: 900 },
  { day: 'Day 20', users: 1500 },
  { day: 'Day 25', users: 2410 },
  { day: 'Day 30', users: 2200 },
];

const AdminDashboardHomePage = () => {
  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 p-6 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* === HEADER SECTION === */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-800">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Dashboard Overview</h1>
            <p className="text-sm text-slate-400 mt-0.5">Real-time platform performance and growth metrics.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-[#161f30] hover:bg-slate-800 border border-slate-700 text-slate-300 px-3 py-2 rounded-lg text-sm font-medium transition">
              <Calendar className="w-4 h-4" />
              Last 30 Days
            </button>
            <button className="flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-900 px-4 py-2 rounded-lg text-sm font-semibold transition shadow-sm">
              <Download className="w-4 h-4" />
              Export Report
            </button>
          </div>
        </div>

        {/* === METRICS CARDS GRID (5 Columns) === */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          
          {/* Card 1: Total Users */}
          <div className="bg-[#111827] border border-slate-800/80 rounded-xl p-5 shadow-lg">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-slate-800/60 rounded-lg text-slate-400">
                <Users className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-900/30">↑12%</span>
            </div>
            <div className="mt-4">
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Users</p>
              <h3 className="text-2xl font-bold text-white mt-1">124,892</h3>
            </div>
          </div>

          {/* Card 2: Total Recruiters */}
          <div className="bg-[#111827] border border-slate-800/80 rounded-xl p-5 shadow-lg">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-slate-800/60 rounded-lg text-slate-400">
                <Briefcase className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-900/30">↑8%</span>
            </div>
            <div className="mt-4">
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Recruiters</p>
              <h3 className="text-2xl font-bold text-white mt-1">12,405</h3>
            </div>
          </div>

          {/* Card 3: Total Companies */}
          <div className="bg-[#111827] border border-slate-800/80 rounded-xl p-5 shadow-lg">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-slate-800/60 rounded-lg text-slate-400">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-slate-500 bg-slate-900 px-2 py-0.5 rounded-full border border-slate-800">~0%</span>
            </div>
            <div className="mt-4">
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Total Companies</p>
              <h3 className="text-2xl font-bold text-white mt-1">4,281</h3>
            </div>
          </div>

          {/* Card 4: Jobs Posted */}
          <div className="bg-[#111827] border border-slate-800/80 rounded-xl p-5 shadow-lg">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-slate-800/60 rounded-lg text-slate-400">
                <FileText className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-900/30">↑24%</span>
            </div>
            <div className="mt-4">
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Jobs Posted</p>
              <h3 className="text-2xl font-bold text-white mt-1">8,920</h3>
            </div>
          </div>

          {/* Card 5: Platform Revenue */}
          <div className="bg-[#111827] border border-slate-800/80 rounded-xl p-5 shadow-lg">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-slate-800/60 rounded-lg text-slate-400">
                <DollarSign className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded-full border border-emerald-900/30">↑18.5%</span>
            </div>
            <div className="mt-4">
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">Platform Revenue</p>
              <h3 className="text-2xl font-bold text-white mt-1">$245,800</h3>
            </div>
          </div>

        </div>

        {/* === CHARTS SECTION === */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Left Chart: Job Posts by Category */}
          <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 shadow-xl flex flex-col justify-between">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-slate-200">Job Posts by Category</h3>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="w-2 py-2 rounded-full bg-slate-600 inline-block"></span>
                Active Listings
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} barSize={45}>
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                    contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                  />
                  <Bar dataKey="count" fill="#4b5563" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Chart: New Users (30d) */}
          <div className="bg-[#111827] border border-slate-800 rounded-xl p-6 shadow-xl flex flex-col justify-between relative">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-slate-200">New Users (30d)</h3>
              <span className="text-sm font-bold text-emerald-400">+2,410</span>
            </div>
            
            {/* Peak Growth Tag overlaying */}
            <div className="absolute right-[18%] top-[38%] z-10 bg-white text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-md pointer-events-none">
              Peak Growth
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={userData}>
                  <defs>
                    <linearGradient id="userGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f8fafc" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#f8fafc" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#475569" fontSize={11} tickLine={false} axisLine={false} ticks={['Day 1', 'Day 15', 'Day 30']} />
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }} />
                  <Area type="monotone" dataKey="users" stroke="#f8fafc" strokeWidth={2} fillOpacity={1} fill="url(#userGradient)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AdminDashboardHomePage;