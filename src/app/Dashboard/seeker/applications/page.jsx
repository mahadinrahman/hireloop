import { getApplication } from '@/lib/api/application';
import { getUserSession } from '@/lib/core/session';
import React from 'react';
import Link from 'next/link';

// createdAt টাইমস্ট্যাম্প থেকে "2 hours ago" বা "1 day ago" ফরম্যাট করার হেল্পার ফাংশন
const formatTimeAgo = (dateString) => {
  if (!dateString) return 'N/A';
  const now = new Date();
  const appliedDate = new Date(dateString);
  const diffInMs = now - appliedDate;
  
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  if (diffInHours < 24) {
    return diffInHours <= 0 ? 'Just now' : `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  }
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  }
  
  const diffInWeeks = Math.floor(diffInDays / 7);
  return `${diffInWeeks} week${diffInWeeks > 1 ? 's' : ''} ago`;
};

const ApplicationPage = async () => {
  const user = await getUserSession();
  const applications = await getApplication(user?.id);

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 p-6 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header section */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl font-semibold tracking-tight">My Applications</h1>
          <span className="text-xs font-medium bg-slate-800 text-slate-300 px-3 py-1.5 rounded-full border border-slate-700">
            Total Applications: {applications?.length || 0}
          </span>
        </div>

        {/* Responsive Table Wrapper */}
        <div className="w-full bg-[#111827] border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              
              {/* Table Head */}
              <thead>
                <tr className="border-b border-slate-800 bg-[#161f30]/40 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                  <th className="py-4 px-6">Job Title</th>
                  <th className="py-4 px-6">Company</th>
                  <th className="py-4 px-6">Applied</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6 text-right">Action</th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-slate-800/60 text-sm">
                {applications && applications.length > 0 ? (
                  applications.map((app) => {
                    // ডেটা সেফটি চেক
                    const id = app._id?.$oid || app._id || Math.random().toString();
                    const title = app.jobTitle || 'Job Title Not Found';
                    const appliedTime = app.createdAt?.$date || app.createdAt;

                    // এখানে কোম্পানির আইডি চেক করে রিয়েল নাম অ্যাসাইন করা হচ্ছে
                    let displayCompanyName = app.companyName;
                    if (app.companyName === '6a2c4099fa5b6368b04c8cc9') {
                      displayCompanyName = 'MeheMdin';
                    } else if (app.companyName === '6a2c46a479423ddec702420a') {
                      displayCompanyName = 'Mahad Man';
                    } else {
                      displayCompanyName = app.companyName || 'Unknown Company';
                    }

                    return (
                      <tr key={id} className="hover:bg-[#161f30]/30 transition-colors group">
                        
                        {/* Job Title Column with Icon */}
                        <td className="py-4 px-6 flex items-center gap-4">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-800 border border-slate-700 text-slate-300 group-hover:border-slate-600 transition-colors">
                            {/* Terminal / Code Icon */}
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                            </svg>
                          </div>
                          <div>
                            <div className="font-medium text-slate-200">{title}</div>
                            <div className="text-xs text-slate-500 mt-0.5">Full-time • Remote</div>
                          </div>
                        </td>

                        {/* Company Column */}
                        <td className="py-4 px-6 text-slate-300 vertical-middle">
                          {displayCompanyName}
                        </td>

                        {/* Applied Time Column */}
                        <td className="py-4 px-6 text-slate-400 vertical-middle">
                          {formatTimeAgo(appliedTime)}
                        </td>

                        {/* Status Column */}
                        <td className="py-4 px-6 vertical-middle">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-800/80 text-slate-300 border border-slate-700">
                            Applied
                          </span>
                        </td>

                        {/* Action Column */}
                        <td className="py-4 px-6 text-right vertical-middle">
                          <Link 
                            href={app.portfolioLink || '#'} 
                            className="text-xs font-semibold text-slate-400 bg-slate-800/40 border border-slate-700/60 px-3 py-1.5 rounded-md hover:bg-slate-700 hover:text-white transition-all"
                          >
                            Details
                          </Link>
                        </td>

                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="5" className="py-12 text-center text-slate-500 font-medium">
                      No applications found.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ApplicationPage;