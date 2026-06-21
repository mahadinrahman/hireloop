"use client"; // Interactive features er jonno eti client component kora holo

import { updateCompany } from '@/lib/actions/company';
import { getAllCompany } from '@/lib/api/company';
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';

const CompaniesPage = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAllCompany();
        setCompanies(data);
      } catch (error) {
        console.error("Error fetching companies:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Handle Approve Action (Database and Local UI State Change)
  const handleApprove = async (id) => {
    try {
      // 1. UI state age instantaneous update hobe user response fast rakhar jonno (Optimistic UI Update)
      setCompanies(prev =>
        prev.map(company =>
          company._id === id ? { ...company, status: 'Approved' } : company
        )
      );

      // 2. Eibar asynchroneously Database text update hobe server function diye
      await updateCompany(id, { status: 'Approved' });
    } catch (error) {
      console.error("Failed to approve company in database:", error);
      alert("Something went wrong! Database could not be updated.");
      
      // Fallback: server failure hole UI ager 'Pending' state e back korbe
      setCompanies(prev =>
        prev.map(company =>
          company._id === id ? { ...company, status: 'Pending' } : company
        )
      );
    }
  };

  // Handle Reject Action (Database and Local UI State Change)
  const handleReject = async (id) => {
    try {
      // 1. Instant local UI state update
      setCompanies(prev =>
        prev.map(company =>
          company._id === id ? { ...company, status: 'Rejected' } : company
        )
      );

      // 2. Server Action call to update Database
      await updateCompany(id, { status: 'Rejected' });
      
    } catch (error) {
      console.error("Failed to reject company in database:", error);
      toast.error("Something went wrong! Database could not be updated.");
      
      // Fallback on error
      setCompanies(prev =>
        prev.map(company =>
          company._id === id ? { ...company, status: 'Pending' } : company
        )
      );
    }
  };

  // Helper function to format date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#121214] text-gray-400 flex items-center justify-center">
        <p className="animate-pulse">Loading companies data...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#121214] text-gray-200 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section from image_6631a6.png */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Company Registrations</h1>
            <p className="text-gray-400 text-sm mt-1">
              Review and manage corporate entity access requests ({companies.length} Total).
            </p>
          </div>
        </div>

        {/* Main Table Card Layout */}
        <div className="bg-[#1a1a1e] rounded-xl border border-gray-800/60 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-800/80 text-gray-400 text-xs font-medium uppercase tracking-wider bg-[#202024]/40">
                  <th className="py-4 px-6">Company Name</th>
                  <th className="py-4 px-6">Website</th>
                  <th className="py-4 px-6">jobs</th>
                  <th className="py-4 px-6">Industry</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6">Date Submitted</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/40 text-sm">
                {companies.map((comp) => (
                  <tr key={comp._id} className="hover:bg-[#202024]/30 transition-colors">
                    
                    {/* Company Name & Logo */}
                    <td className="py-4 px-6 flex items-center gap-3">
                      <img 
                        src={comp.logo || "https://placehold.co/32"} 
                        alt={comp.name} 
                        className="w-8 h-8 rounded-lg object-contain bg-[#242427] p-1 border border-gray-700/50"
                        onError={(e) => { e.target.src = "https://placehold.co/32"; }}
                      />
                      <span className="font-medium text-white">{comp.name}</span>
                    </td>

                    {/* Website Link instead of Email */}
                    <td className="py-4 px-6">
                      <a 
                        href={comp.website} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="text-gray-400 hover:text-blue-400 underline transition truncate max-w-[220px] inline-block"
                      >
                        {comp.website ? comp.website.replace('https://', '').replace('http://', '') : 'No Website'}
                      </a>
                    </td>

                    {/* JobsCount */}
                    <td className="py-4 px-6">
                      <span className="bg-[#242427] text-gray-300 text-xs px-2.5 py-1 rounded-full border border-gray-700/40">
                        {comp.jobs || '0'}
                      </span>
                    </td>

                    {/* Industry */}
                    <td className="py-4 px-6">
                      <span className="bg-[#242427] text-gray-300 text-xs px-2.5 py-1 rounded-full border border-gray-700/40">
                        {comp.industry || "Tech"}
                      </span>
                    </td>

                    {/* Dynamic Status Badge */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${
                          comp.status === 'Approved' ? 'bg-emerald-500' :
                          comp.status === 'Rejected' ? 'bg-rose-500' : 'bg-amber-500'
                        }`} />
                        <span className={`font-medium ${
                          comp.status === 'Approved' ? 'text-emerald-400' :
                          comp.status === 'Rejected' ? 'text-rose-400' : 'text-amber-400'
                        }`}>
                          {comp.status || 'Pending'}
                        </span>
                      </div>
                    </td>

                    {/* Date Submitted */}
                    <td className="py-4 px-6 text-gray-400">
                      {formatDate(comp.createdAt)}
                    </td>

                    {/* Actions Buttons */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex justify-end gap-3">
                        {comp.status !== 'Approved' && (
                          <button 
                            onClick={() => handleApprove(comp._id)}
                            className="text-xs font-semibold text-emerald-500 hover:bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-md transition"
                          >
                            Approve
                          </button>
                        )}
                        {comp.status !== 'Rejected' && (
                          <button 
                            onClick={() => handleReject(comp._id)}
                            className="text-xs font-semibold text-rose-500 hover:bg-rose-500/10 border border-rose-500/30 px-3 py-1.5 rounded-md transition"
                          >
                            Reject
                          </button>
                        )}
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CompaniesPage;