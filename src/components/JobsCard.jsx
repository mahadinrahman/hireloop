import React from 'react';
import { MapPin, Briefcase, DollarSign, ArrowRight } from 'lucide-react'; // আইকনের জন্য lucide-react ব্যবহার করতে পারেন
import Link from 'next/link';

const JobsCard = ({ job, company }) => {
 
  const locationText = job.isRemote 
    ? 'Remote' 
    : `${job.city || ''}${job.city && job.country ? ', ' : ''}${job.country || 'On-site'}`;

  return (
    <div className="max-w-md w-full bg-[#121212] border border-zinc-800 rounded-3xl p-8 text-white shadow-xl hover:border-zinc-700 transition-all duration-300 flex flex-col justify-between min-h-[380px]">
      
      {/* Top Section: Company Logo & Info */}
      <div>
        <div className="flex items-center gap-3 mb-6">
          {company?.logo && (
            <img 
              src={company.logo} 
              alt={`${company.name} logo`} 
              className="w-10 h-10 rounded-xl object-contain bg-zinc-900 p-1 border border-zinc-800"
            />
          )}
          <div>
            <h4 className="text-sm font-medium text-zinc-400">{company?.name || 'Unknown Company'}</h4>
            <p className="text-xs text-zinc-500">{company?.location || 'Location N/A'}</p>
          </div>
        </div>

        {/* Job Title & Description */}
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-100 mb-3">
          {job.jobTitle}
        </h2>
        <p className="text-zinc-400 text-sm leading-relaxed mb-6 line-clamp-2">
          {/* যদি ডেসক্রিপশন খালি বা এলোমেলো থাকে, তবে একটি ডিফল্ট টেক্সট দেখাবে */}
          {job.responsibilities && job.responsibilities.length > 10 
            ? job.responsibilities 
            : "Explore this exciting opportunity to grow your career and work with an amazing team."}
        </p>

        {/* Badges / Tags */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {/* Location Badge */}
          <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full text-xs font-medium text-zinc-300">
            <MapPin size={14} className="text-purple-400" />
            <span>{locationText}</span>
          </div>

          {/* Job Type Badge */}
          <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full text-xs font-medium text-zinc-300">
            <Briefcase size={14} className="text-purple-400" />
            <span>{job.jobType}</span>
          </div>

          {/* Salary Badge */}
          <div className="flex items-center gap-1.5 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full text-xs font-medium text-zinc-300">
            <DollarSign size={14} className="text-purple-400" />
            <span>
              {job.currency === 'USD' ? '$' : job.currency}
              {job.minSalary}–{job.maxSalary}/hour
            </span>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-2">
        <Link href={`/jobs/${job._id}`}><button className="flex items-center gap-2 text-sm font-medium text-zinc-200 hover:text-white transition-colors group">
          Apply Now 
          <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
        </button></Link>
      </div>

    </div>
  );
};

export default JobsCard;

