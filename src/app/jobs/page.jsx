import React from 'react';
import JobsCard from '@/components/JobsCard';
import { getAllCompany, getCompany } from '@/lib/api/company';
import { getUserSession } from '@/lib/core/session';
import { getBrowseJobs } from '@/lib/api/jobs';
import FilteredJobs from '@/components/JobsFilter';

const JobListPage = async({searchParams}) => {
   const params=await searchParams;

   const filters = {
    search: params?.search || '',
    jobType: params?.jobType || 'All'
  };

  const apiParams = new URLSearchParams();
  if (filters.search) {
    apiParams.set('search', filters.search);
  }
  if (filters.jobType && filters.jobType !== 'All') {
    apiParams.set('jobType', filters.jobType);
  }

  const querySearch = apiParams.toString();


  
//   const user=await getUserSession();
//          console.log('user', user);
     const company=await getAllCompany();

  const jobs = await getBrowseJobs(querySearch);
  
  return (
    <div className="min-h-screen bg-[#09090b] p-8 md:p-16">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-zinc-100 mb-8">Available Jobs</h1>
        <FilteredJobs filters={filters}  company={ company} jobs={jobs} ></FilteredJobs>

        {/* Grid Layout */}
        {/* <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobsList.map((job) => (
            <JobsCard 
              key={job._id} 
              job={job} 
              company={job.companyName ? company.find(c => c._id === job.companyName) : null} 
            />
          ))}
        </div> */}

      </div>
    </div>
  );
};

export default JobListPage;