'use client'
import { createJob } from '@/lib/actions/jobs';
import { redirect } from 'next/navigation';
import React, { useState } from 'react';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function PostJobForm({company}) {

  console.log(company);

  // Mock Recruiter / Company Data
  // const mockCompany = {
  //   name: "HireLoop_Tech",
  //   isApproved: true,
  //   plan: "Free", // Free, Growth, Enterprise
  //   activeJobsCount: 2, 
  // };

  // Form States
  const [formData, setFormData] = useState({
    jobTitle: '',
    jobCategory: 'Technology',
    jobType: 'Full-time',
    minSalary: '',
    maxSalary: '',
    currency: 'USD',
    isRemote: false,
    city: '',
    country: '',
    applicationDeadline: '',
    responsibilities: '',
    requirements: '',
    benefits: ''
  });

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const getPlanLimit = (plan) => {
    switch (plan) {
      case 'Enterprise': return 50;
      case 'Growth': return 10;
      case 'Free':
      default: return 3;
    }
  };

  // Form Submit Handler
  const handleSubmit = async(e) => {
    e.preventDefault();

    // ১. কোম্পানি অ্যাপ্রুভড কিনা চেক
    // if (!company.isApproved) {
    //   toast.error("Your company must be approved before you can post a job.", {
    //     theme: "dark"
    //   });
    //   return;
    // }

    // ২. প্ল্যান লিমিট চেক
    const maxLimit = getPlanLimit(company.plan);
    if (company.activeJobsCount >= maxLimit) {
      toast.error(`Posting limit reached! Your ${company.plan} plan allows a maximum of ${maxLimit} active jobs.`, {
        theme: "dark"
      });
      return;
    }

    // ৩. সাকসেস পেলোড সাবমিট
    const finalJobPost = {
      ...formData,
      companyName: company._id,
      status: 'active',
      isPubliclyVisible: true,
      createdAt: new Date().toISOString(),
    };

    console.log("Saving job to DB:", finalJobPost);

    const res =await createJob(finalJobPost)
    if(res.insertedId){
         toast.success("Job successfully posted and is now publicly live!", {
      theme: "dark",
      position: "top-right"
    });
    e.target.reset();
    redirect('/Dashboard/recruiter/jobs') 
    }

   
  };

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center p-4 text-[#e0e0e0] font-sans">
      {/* ToastContainer অবশ্যই এখানে রাখতে হবে টোস্ট শো করার জন্য */}
      <ToastContainer />

      <div className="w-full max-w-2xl bg-[#1a1a1a] border border-[#2d2d2d] rounded-xl shadow-2xl overflow-hidden">
        
        {/* Header - ডান পাশের Cross (X) বাটনটি সরিয়ে দেওয়া হয়েছে */}
        <div className="p-6 border-b border-[#2d2d2d] flex items-center space-x-4">
          <img src={company.logo} alt={company.name} className="w-16 h-16 object-cover" />
          <h1 className="text-xl font-semibold text-white tracking-wide">Create a company and wait for approving.</h1>
          <p className="text-xs text-[#888] mt-1">You can post job after approving your company.</p>
        </div>


         {
          company.status==='Approved' &&
           <form onSubmit={handleSubmit} className="p-6 space-y-8">

          {/* SECTION 1: Job Info */}
          <div>
            <h2 className="text-sm font-semibold tracking-wider uppercase text-blue-400 mb-4">1. Job Info</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Job Title */}
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-[#aaa] mb-1.5">Job Title</label>
                <input
                  type="text"
                  name="jobTitle"
                  required
                  placeholder="e.g. Senior Frontend Developer"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  className="w-full bg-[#222] border border-[#333] rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#444] transition"
                />
              </div>

              {/* Job Category */}
              <div>
                <label className="block text-xs font-medium text-[#aaa] mb-1.5">Job Category</label>
                <select
                  name="jobCategory"
                  value={formData.jobCategory}
                  onChange={handleChange}
                  className="w-full bg-[#222] border border-[#333] rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#444] transition appearance-none cursor-pointer"
                >
                  <option value="Technology">Technology</option>
                  <option value="Design">Design</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Management">Management</option>
                </select>
              </div>

              {/* Job Type */}
              <div>
                <label className="block text-xs font-medium text-[#aaa] mb-1.5">Job Type</label>
                <select
                  name="jobType"
                  value={formData.jobType}
                  onChange={handleChange}
                  className="w-full bg-[#222] border border-[#333] rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#444] transition appearance-none cursor-pointer"
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Remote">Remote</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              {/* Salary Range */}
              <div>
                <label className="block text-xs font-medium text-[#aaa] mb-1.5">Salary Range (Min - Max)</label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    name="minSalary"
                    placeholder="Min"
                    value={formData.minSalary}
                    onChange={handleChange}
                    className="w-1/2 bg-[#222] border border-[#333] rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#444] transition"
                  />
                  <input
                    type="number"
                    name="maxSalary"
                    placeholder="Max"
                    value={formData.maxSalary}
                    onChange={handleChange}
                    className="w-1/2 bg-[#222] border border-[#333] rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#444] transition"
                  />
                </div>
              </div>

              {/* Currency */}
              <div>
                <label className="block text-xs font-medium text-[#aaa] mb-1.5">Currency</label>
                <select
                  name="currency"
                  value={formData.currency}
                  onChange={handleChange}
                  className="w-full bg-[#222] border border-[#333] rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#444] transition"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="BDT">BDT (৳)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>

              {/* Location Toggle & Fields */}
              <div className="md:col-span-2 bg-[#222]/40 p-3.5 border border-[#2d2d2d] rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#aaa]">This is a fully remote position</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      name="isRemote"
                      checked={formData.isRemote}
                      onChange={handleChange}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-[#333] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-[#aaa] peer-checked:after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                {!formData.isRemote && (
                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#2d2d2d]">
                    <div>
                      <input
                        type="text"
                        name="city"
                        placeholder="City"
                        required={!formData.isRemote}
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full bg-[#222] border border-[#333] rounded-lg px-3 py-2 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#444]"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        name="country"
                        placeholder="Country"
                        required={!formData.isRemote}
                        value={formData.country}
                        onChange={handleChange}
                        className="w-full bg-[#222] border border-[#333] rounded-lg px-3 py-2 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#444]"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Application Deadline */}
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-[#aaa] mb-1.5">Application Deadline</label>
                <input
                  type="date"
                  name="applicationDeadline"
                  required
                  value={formData.applicationDeadline}
                  onChange={handleChange}
                  className="w-full bg-[#222] border border-[#333] rounded-lg px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#444] transition [color-scheme:dark]"
                />
              </div>

            </div>
          </div>

          {/* SECTION 2: Job Description */}
          <div>
            <h2 className="text-sm font-semibold tracking-wider uppercase text-blue-400 mb-4">2. Job Description</h2>
            <div className="space-y-4">
              
              {/* Responsibilities */}
              <div>
                <label className="block text-xs font-medium text-[#aaa] mb-1.5">Responsibilities</label>
                <textarea
                  name="responsibilities"
                  required
                  rows="4"
                  placeholder="Outline core responsibilities and daily tasks..."
                  value={formData.responsibilities}
                  onChange={handleChange}
                  className="w-full bg-[#222] border border-[#333] rounded-lg p-3 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#444] transition resize-none"
                />
              </div>

              {/* Requirements */}
              <div>
                <label className="block text-xs font-medium text-[#aaa] mb-1.5">Requirements</label>
                <textarea
                  name="requirements"
                  required
                  rows="4"
                  placeholder="List skills, experience levels, and qualifications needed..."
                  value={formData.requirements}
                  onChange={handleChange}
                  className="w-full bg-[#222] border border-[#333] rounded-lg p-3 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#444] transition resize-none"
                />
              </div>

              {/* Benefits */}
              <div>
                <label className="block text-xs font-medium text-[#aaa] mb-1.5">Benefits <span className="text-[#666]">(Optional)</span></label>
                <textarea
                  name="benefits"
                  rows="3"
                  placeholder="Perks, healthcare, remote setups, bonuses..."
                  value={formData.benefits}
                  onChange={handleChange}
                  className="w-full bg-[#222] border border-[#333] rounded-lg p-3 text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#444] transition resize-none"
                />
              </div>

            </div>
          </div>

          {/* Auto-filled Company Info Footer Banner */}
          <div className="p-3.5 bg-[#222]/30 border border-[#2d2d2d] rounded-lg flex justify-between items-center text-xs">
            <div>
              <span className="text-[#777]">Posting as:</span>{' '}
              <span className="text-white font-medium">{company.name}</span>
            </div>
            <div>
              <span className="text-[#777]">Employees:</span>{' '}
              <span className="text-blue-400 font-medium">{company.employees}</span>{' '}
              
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-4 border-t border-[#2d2d2d] flex justify-end gap-3">
            <button
              type="button"
              className="px-5 py-2.5 bg-transparent border border-[#333] rounded-lg text-sm text-white font-medium hover:bg-[#222] transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-white text-black rounded-lg text-sm font-semibold hover:bg-[#e0e0e0] transition"
            >
              Publish Job
            </button>
          </div>

        </form>
         }
       
      </div>
    </div>
  );
}