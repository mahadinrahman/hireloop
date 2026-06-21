'use client';

import React, { useState, useMemo, useEffect } from 'react';
import JobsCard from '@/components/JobsCard';
import { useRouter } from 'next/navigation';
import { Pagination } from '@heroui/react';

const fixedJobTypes = ['All', 'Remote', 'On-site', 'Hybrid', 'Full-time', 'Part-time'];

const FilteredJobs = ({ jobs = [], company = [],filters }) => {
  const [searchQuery, setSearchQuery] = useState(filters?.search || '');
  const [selectedJobType, setSelectedJobType] = useState(filters?.jobType || 'All');
   

   const [page, setPage] = useState(filters?.page ||1 );
  
  const totalItems = jobs.length;
   const itemsPerPage = 6;
    const totalPages = Math.ceil(totalItems/itemsPerPage);

   

  //  const startItem=1;
  //  const endItem=totalItems;
     const getPageNumbers = () => {
    const pages = [];
    pages.push(1);
    if (page > 3) {
      pages.push("ellipsis");
    }
    const start = Math.max(2, page - 1);
    const end = Math.min(totalPages - 1, page + 1);
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    if (page < totalPages - 2) {
      pages.push("ellipsis");
    }
    pages.push(totalPages);
    return pages;
  };
  const startItem = (page - 1) * itemsPerPage + 1;
  const endItem = Math.min(page * itemsPerPage, totalItems);

  // ...................................
   const router=useRouter();

   useEffect(()=>{
    const sp = new URLSearchParams()
    
   if (page) {
  sp.set('page', page);
}
    if(searchQuery){
       sp.set('search',searchQuery)
    }

    if(selectedJobType!=='All'){
      sp.set('jobType',selectedJobType)
    } 
    console.log('search params',sp.toString());

    const path=`?${sp.toString()}`
    router.push(path);

   },[router,selectedJobType,searchQuery,page])


  const companyMap = useMemo(() => {
    const map = new Map();
    if (Array.isArray(company)) {
      company.forEach((comp) => {
        if (comp?._id) map.set(comp._id, comp);
      });
    }
    return map;
  }, [company]);

  // const filteredJobs = useMemo(() => {
  //   if (!Array.isArray(jobsList)) return [];

  //   return jobsList.filter((job) => {
  //     if (!job) return false;

  //     const companyObj = companyMap.get(job.companyName);
  //     const companyNameStr = companyObj?.name || '';

  //     const query = searchQuery.toLowerCase().trim();
  //     const matchesSearch =
  //       !query ||
  //       job.jobTitle?.toLowerCase().includes(query) ||
  //       job.responsibilities?.toLowerCase().includes(query) ||
  //       companyNameStr.toLowerCase().includes(query);

  //     const currentJobType = job.jobType?.toLowerCase() || '';
  //     const isRemoteJob = job.isRemote === true;

  //     let matchesJobType = selectedJobType === 'All';
  //     if (selectedJobType === 'Remote') {
  //       matchesJobType = isRemoteJob || currentJobType === 'remote';
  //     } else if (selectedJobType === 'On-site') {
  //       matchesJobType =
  //         !isRemoteJob &&
  //         (currentJobType === 'on-site' || currentJobType === 'onsite' || currentJobType === '');
  //     } else if (selectedJobType !== 'All') {
  //       matchesJobType = currentJobType === selectedJobType.toLowerCase();
  //     }

  //     return matchesSearch && matchesJobType;
  //   });
  // }, [jobsList, searchQuery, selectedJobType, companyMap]);

  const hasActiveFilters = searchQuery.trim() !== '' || selectedJobType !== 'All';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedJobType('All');
  };

  return (
    <div>
      {/* Search & Filter Row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        {/* Search Input */}
        <div className="relative flex-1">
          {/* Search icon */}
          <svg
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>

          <input
            type="text"
            placeholder="Search by title, company or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#121212] border border-zinc-800 rounded-xl pl-10 pr-10 py-3 text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-purple-500 transition-colors text-sm"
          />

          {/* Clear search button */}
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
              aria-label="Clear search"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Job Type Dropdown */}
        <div className="relative w-full sm:w-44">
          <select
            value={selectedJobType}
            onChange={(e) => setSelectedJobType(e.target.value)}
            className="w-full appearance-none bg-[#121212] border border-zinc-800 rounded-xl px-4 py-3 text-zinc-200 focus:outline-none focus:border-purple-500 cursor-pointer text-sm transition-colors"
          >
            {fixedJobTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {/* Dropdown chevron */}
          <svg
            className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Results summary + clear filters */}
      <div className="flex items-center justify-between mb-5 min-h-[24px]">
        <p className="text-xs text-zinc-500">
          {jobs.length}{' '}
          {jobs.length === 1 ? 'job' : 'jobs'} found
          {hasActiveFilters && (
            <span className="text-zinc-600"> · filtered</span>
          )}
        </p>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-xs text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Clear filters
          </button>
        )}
      </div>

      {/* Jobs Grid */}
      {jobs.length > 0 ? (
        <>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {jobs.map((job) => {
            if (!job?._id) return null;
            const specificCompany = companyMap.get(job.companyName);
            return (
              <JobsCard key={job._id} job={job} company={specificCompany} />
            );
          })}
        </div>

         <Pagination className="w-full">
      <Pagination.Summary>
        Showing {startItem}-{endItem} of {totalItems} results
      </Pagination.Summary>
      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous isDisabled={page === 1} onPress={() => setPage((p) => p - 1)}>
            <Pagination.PreviousIcon />
            <span>Previous</span>
          </Pagination.Previous>
        </Pagination.Item>
        {getPageNumbers().map((p, i) =>
          p === "ellipsis" ? (
            <Pagination.Item key={`ellipsis-${i}`}>
              <Pagination.Ellipsis />
            </Pagination.Item>
          ) : (
            <Pagination.Item key={p}>
              <Pagination.Link isActive={p === page} onPress={() => setPage(p)}>
                {p}
              </Pagination.Link>
            </Pagination.Item>
          ),
        )}
        <Pagination.Item>
          <Pagination.Next isDisabled={page === totalPages} onPress={() => setPage((p) => p + 1)}>
            <span>Next</span>
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
        </>
      ) : (
        /* Empty State */
        <div className="text-center py-16 border border-dashed border-zinc-800 rounded-2xl bg-[#121212]/20">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-zinc-800/60 flex items-center justify-center">
              <svg className="w-5 h-5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
              </svg>
            </div>
            <div>
              <p className="text-zinc-300 text-sm font-medium">No jobs found</p>
              <p className="text-zinc-500 text-xs mt-1">Try adjusting your search or filters</p>
            </div>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="mt-1 text-xs text-purple-400 hover:text-purple-300 transition-colors underline underline-offset-2"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilteredJobs;