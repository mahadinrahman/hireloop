import { getCompanyJobs } from '@/lib/api/jobs';
import React from 'react';
import { Eye, Edit3, Trash2, Briefcase } from 'lucide-react';
import { getUserSession } from '@/lib/core/session';
import { getCompany } from '@/lib/api/company';

const JobsPage = async() => {
  // const companyName = "HireLoop_Tech";

    const user=await getUserSession();
      // console.log('user', user);
    
  const company=await getCompany(user?.id);
    const jobs =await getCompanyJobs(company._id);
    console.log('jobs for company:',jobs);
    
  
  return (
    <div className="min-h-screen bg-gray-950 p-6 text-gray-100">
      <div className="container mx-auto max-w-7xl">
        
       
        <div className="flex items-center space-x-3 mb-6">
          <Briefcase className="h-7 w-7 text-indigo-400" />
          <h2 className="text-2xl font-bold text-gray-100 tracking-tight">
            Job Management Dashboard
          </h2>
        </div>
        
        
        <div className="overflow-x-auto rounded-xl shadow-2xl border border-gray-800 bg-gray-900">
          <table className="min-w-full divide-y divide-gray-800 text-sm">
            
            
            <thead className="bg-gray-950 text-left font-semibold text-gray-400 uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Job Title</th>
                <th className="px-6 py-4">Company</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

           
            <tbody className="divide-y divide-gray-800 text-gray-300">
              {jobs.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-10 text-center text-gray-500">
                    No jobs found for this company.
                  </td>
                </tr>
              ) : (
                jobs.map((job) => (
                  <tr key={job._id} className="hover:bg-gray-850/50 transition-colors duration-200">
                    {/* Job Title */}
                    <td className="px-6 py-4 font-medium text-white whitespace-nowrap">
                      {job.jobTitle}
                    </td>
                    
                    {/* Company Name */}
                    <td className="px-6 py-4 whitespace-nowrap text-gray-400">
                      {company.name}
                    </td>
                    
                    {/* Category */}
                    <td className="px-6 py-4 whitespace-nowrap text-gray-400">
                      {job.jobCategory}
                    </td>
                    
                    {/* Job Type Badge */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        {job.jobType}
                      </span>
                    </td>
                    
                    {/* Status Badge */}
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-md border ${
                        job.status?.toLowerCase() === 'active' 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                          : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                      }`}>
                        {job.status}
                      </span>
                    </td>
                    
                   
                    <td className="px-6 py-4 whitespace-nowrap text-center space-x-2">
                      {/* View Details Button */}
                      <button
                        title="View Details"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-indigo-400 hover:text-indigo-300 text-xs font-medium rounded-lg border border-gray-700 transition duration-150"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View</span>
                      </button>
                      
                      {/* Edit Button */}
                      <button
                        title="Edit Job"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-gray-950 text-xs font-medium rounded-lg border border-amber-500/20 transition duration-150"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Edit</span>
                      </button>
                      
                      {/* Delete Button */}
                      <button
                        title="Delete Job"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-500/10 hover:bg-rose-600 text-rose-400 hover:text-white text-xs font-medium rounded-lg border border-rose-500/20 transition duration-150"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Delete</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default JobsPage;