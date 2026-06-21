'use client';
import { createApplication } from '@/lib/actions/application';
import React, { useState } from 'react';
import { toast } from 'react-toastify';

const ApplyJob = ({ job, user }) => {
  const [formData, setFormData] = useState({
    resumeLink: '',
    portfolioLink: '',
    coverLetter: '',
    expectedSalary: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    
    const applicationData = {
      jobId: job?._id?.$oid || job?._id,
      jobTitle: job?.jobTitle,
      companyName: job?.companyName,
      applicantId:user?.id,
      applicantName:user?.name,
      applicantEmail: user?.email || 'Logged in user email',
      status:'applied',
      ...formData
    };
   
    console.log('Submitted Application Data:', applicationData);
    // alert('Application submitted successfully!');

     const res=await createApplication(applicationData);

     if(res.insertedId){
      toast.success('Appliocation submitted successfully');
     }
     else{
      toast.error('Application is not Submitted');
     }
  };

  return (
    <div className="max-w-xl mx-auto my-8 p-6 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl text-gray-100">
      
      {/* Job Header Info */}
      <div className="mb-6 border-b border-gray-800 pb-4">
        <h3 className="text-xl font-bold text-white tracking-wide">
          Apply for <span className="text-blue-400">{job?.jobTitle}</span>
        </h3>
        <div className="flex flex-wrap gap-2 mt-2 text-xs md:text-sm text-gray-400">
          <span className="bg-gray-800 text-gray-300 px-2.5 py-1 rounded-md font-medium">
            {job?.jobType}
          </span>
          {job?.isRemote && (
            <span className="bg-emerald-950 text-emerald-400 px-2.5 py-1 rounded-md font-semibold border border-emerald-800/50">
              Remote
            </span>
          )}
          <span className="text-gray-700 self-center">|</span>
          <span className="self-center">Deadline: {job?.applicationDeadline}</span>
        </div>
      </div>

      {/* Application Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Required: Resume Link */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Resume Link <span className="text-rose-500">*</span>
          </label>
          <input
            type="url"
            name="resumeLink"
            required
            value={formData.resumeLink}
            onChange={handleChange}
            placeholder="https://drive.google.com/your-resume-link"
            className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-gray-200 placeholder-gray-600 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition"
          />
          <p className="text-xs text-gray-500 mt-1">Please provide a shareable Drive or Notion link.</p>
        </div>

        {/* Optional: Portfolio Link */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Portfolio Link <span className="text-xs text-gray-500 font-normal">(Optional)</span>
          </label>
          <input
            type="url"
            name="portfolioLink"
            value={formData.portfolioLink}
            onChange={handleChange}
            placeholder="https://yourportfolio.com"
            className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-gray-200 placeholder-gray-600 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition"
          />
        </div>

        {/* Optional: Expected Salary */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Expected Salary ({job?.currency || 'USD'}) <span className="text-xs text-gray-500 font-normal">(Optional)</span>
          </label>
          <input
            type="number"
            name="expectedSalary"
            value={formData.expectedSalary}
            onChange={handleChange}
            placeholder={`e.g. ${job?.minSalary || '100'}`}
            className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-gray-200 placeholder-gray-600 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition"
          />
          <p className="text-xs text-gray-500 mt-1">
            Job Range: {job?.minSalary} - {job?.maxSalary} {job?.currency}
          </p>
        </div>

        {/* Optional: Cover Letter */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1.5">
            Cover Letter / Short Message <span className="text-xs text-gray-500 font-normal">(Optional)</span>
          </label>
          <textarea
            name="coverLetter"
            rows="4"
            value={formData.coverLetter}
            onChange={handleChange}
            placeholder="Tell the team why you're a great fit..."
            className="w-full px-3 py-2 bg-gray-950 border border-gray-800 rounded-lg text-gray-200 placeholder-gray-600 shadow-inner focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none transition"
          ></textarea>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full mt-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2.5 px-4 rounded-lg shadow-lg shadow-blue-950/20 transition duration-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
        >
          Submit Application
        </button>
      </form>
    </div>
  );
};

export default ApplyJob;