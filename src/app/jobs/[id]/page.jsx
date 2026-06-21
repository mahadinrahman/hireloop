import { getJobId } from '@/lib/api/jobs';
import Link from 'next/link';
import React from 'react';

const ApplyNowPage = async ({ params }) => {
    const { id } = await params;
    const job = await getJobId(id);

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    if (!job) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0b0f19]">
                <div className="text-center">
                    <h2 className="text-xl font-semibold text-slate-200">Job Not Found</h2>
                    <p className="text-slate-500 mt-2">The job listing you are looking for doesn't exist or has expired.</p>
                </div>
            </div>
        );
    }

    // Clean up title typo dynamically
    const cleanTitle = job.jobTitle === "Data Sceintist" ? "Data Scientist" : job.jobTitle;

    return (
        <div className="min-h-screen bg-[#0b0f19] text-slate-300 antialiased selection:bg-indigo-950 selection:text-indigo-200">
            {/* Minimalist Top Nav/Breadcrumb placeholder */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
                <div className="flex items-center space-x-2 text-sm text-slate-500">
                    <span className="hover:text-slate-300 cursor-pointer transition">Careers</span>
                    <span>/</span>
                    <span className="hover:text-slate-300 cursor-pointer transition">{job.jobCategory}</span>
                    <span>/</span>
                    <span className="text-slate-200 font-medium truncate">{cleanTitle}</span>
                </div>
            </div>

            {/* Main Content Layout */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                    
                    {/* LEFT COLUMN: Main Job Info & Descriptions */}
                    <div className="lg:col-span-2 space-y-10">
                        {/* Hero Header */}
                        <div>
                            <div className="flex items-center space-x-3 mb-4">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-indigo-500/10 text-indigo-400 ring-1 ring-inset ring-indigo-500/20">
                                     {job.jobCategory}
                                </span>
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-emerald-500/10 text-emerald-400 ring-1 ring-inset ring-emerald-500/20">
                                    {job.isRemote ? '🏠 Remote' : `${job.city}, ${job.country}`}
                                </span>
                            </div>
                            <h1 className="text-4xl font-extrabold text-white tracking-tight sm:text-5xl">
                                {cleanTitle}
                            </h1>
                            <p className="mt-4 text-sm text-slate-500">
                                Published {formatDate(job.createdAt?.$date)} • ID: <span className="font-mono text-slate-400">{job.companyName?.substring(0, 8)}...</span>
                            </p>
                        </div>

                        <hr className="border-slate-800" />

                        {/* Description Sections with Clean Minimalist Styling */}
                        <div className="space-y-8 Framework-Content">
                            <section>
                                <h2 className="text-lg font-semibold text-white mb-3 tracking-tight">
                                    The Role & Responsibilities
                                </h2>
                                <div className="text-slate-400 leading-relaxed whitespace-pre-line text-[15px]">
                                    {job.responsibilities || 'No specific responsibilities listed.'}
                                </div>
                            </section>

                            <section>
                                <h2 className="text-lg font-semibold text-white mb-3 tracking-tight">
                                    Requirements & Experience
                                </h2>
                                <div className="text-slate-400 leading-relaxed whitespace-pre-line text-[15px] p-5 bg-[#151b2c] border border-slate-800/60 rounded-xl">
                                    {job.requirements || 'No clear requirements specified.'}
                                </div>
                            </section>

                            {job.benefits && (
                                <section>
                                    <h2 className="text-lg font-semibold text-white mb-3 tracking-tight">
                                        Perks & Benefits
                                    </h2>
                                    <div className="text-slate-400 leading-relaxed whitespace-pre-line text-[15px]">
                                        {job.benefits}
                                    </div>
                                </section>
                            )}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Sticky Sidebar CTA Card */}
                    <div className="lg:col-span-1 lg:sticky lg:top-8">
                        <div className="bg-[#151b2c] rounded-2xl border border-slate-800 p-6 shadow-[0_8px_30px_rgb(0,0,0,0.2)] space-y-6">
                            
                            {/* Salary Spec */}
                            <div>
                                <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider">Salary Range</label>
                                <div className="mt-1 flex items-baseline gap-x-1">
                                    <span className="text-3xl font-bold tracking-tight text-white">
                                        {job.currency === 'USD' ? '$' : ''}{job.minSalary}k
                                    </span>
                                    <span className="text-xl font-semibold text-slate-500">-{job.currency === 'USD' ? '$' : ''}{job.maxSalary}k</span>
                                    <span className="ml-1 text-sm font-semibold leading-6 text-slate-400 uppercase">{job.currency}</span>
                                </div>
                            </div>

                            <hr className="border-slate-800" />

                            {/* Info Quick List */}
                            <div className="space-y-4 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-slate-400">Workplace Type</span>
                                    <span className="font-medium text-white">{job.jobType}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-400">Status</span>
                                    <span className="inline-flex items-center gap-x-1.5 rounded-md px-2 py-1 text-xs font-medium text-emerald-400 bg-emerald-500/10 ring-1 ring-inset ring-emerald-500/20 capitalize">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                        {job.status}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-slate-400">Application Deadline</span>
                                    <span className="font-medium text-rose-400 font-mono bg-rose-500/10 px-2 py-0.5 rounded">
                                        {formatDate(job.applicationDeadline)}
                                    </span>
                                </div>
                            </div>

                            {/* Premium Apply Button */}
                            <div className="pt-2">
                                <Link href={`/jobs/${id}/apply`}><button
                                    type="button"
                                    className="w-full flex items-center justify-center rounded-xl bg-white px-4 py-3.5 text-sm font-semibold text-slate-950 shadow-sm hover:bg-slate-200 transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                >
                                    Apply for this position
                                </button></Link>
                                <p className="text-center text-xs text-slate-500 mt-3">
                                    Takes less than 3 minutes to apply.
                                </p>
                            </div>

                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default ApplyNowPage;