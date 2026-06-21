import { getJobId } from '@/lib/api/jobs';
import { getUserSession } from '@/lib/core/session';
import { redirect } from 'next/navigation';
import React from 'react';
import ApplyJob from './ApplyJob';
import { getApplication } from '@/lib/api/application';
import Link from 'next/link';
import { getPlans } from '@/lib/api/plans';

const ApplyPage = async ({ params }) => {
    const { id } = await params;
    const job = await getJobId(id);
    const user = await getUserSession();
   

    if (!user) {
        redirect(`/signin?redirect=/jobs/${id}/apply`);
    }

    // Unauthorized / Role Restriction UI (Dark & Light Adaptive)
    if (user?.role !== 'seeker') {
        return (
            <div className="min-h-[60vh] flex items-center justify-center px-4 transition-colors duration-300">
                <div className="max-w-md w-full bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/50 rounded-2xl p-6 text-center shadow-sm">
                    <div className="w-12 h-12 bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.75c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.57-.598-3.75h-.152c-3.196 0-6.1-1.249-8.25-3.286zm0 13.036h.008v.008H12v-.008z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-bold text-red-800 dark:text-red-400 mb-2">Access Denied</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                        Only job seekers can apply for positions. Please sign in with a job seeker account to proceed.
                    </p>
                </div>
            </div>
        );
    }

    const applications = await getApplication(user?.id);

    const plan=await getPlans(user?.plan || 'seeker_free');
    console.log(plan);
    
    // const plan = {
    //     name: 'Free Plan',
    //     maxApplicationPerMonth: 3
    // };

    const hasReachedLimit = applications.length >= plan?.maxApplicationPerMonth;

    return (
        <div className="max-w-3xl mx-auto px-4 py-10 transition-colors duration-300">
            {/* Job Title Header */}
            {job && (
                <div className="mb-8 border-b border-gray-200 dark:border-zinc-800 pb-6">
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">Applying For</span>
                    <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-zinc-100 mt-1">{job.jobTitle || "Job Position"}</h1>
                   
                </div>
            )}

            {/* Application Tracker Card */}
            <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-2xl p-6 shadow-sm mb-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-zinc-100">
                            Monthly Application Status 
                            <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-zinc-800 text-gray-800 dark:text-zinc-300 border border-gray-200 dark:border-zinc-700">
                                {plan.name}
                            </span>
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-zinc-400 mt-1">
                            You have applied to <span className="font-bold text-gray-800 dark:text-zinc-200">{applications.length}</span> out of <span className="font-bold text-gray-800 dark:text-zinc-200">{plan?.maxApplicationPerMonth}</span> positions this month.
                        </p>
                    </div>

                    {/* Progress Indicator */}
                    <div className="flex items-center gap-2">
                        <div className="w-full sm:w-24 bg-gray-200 dark:bg-zinc-700 rounded-full h-2.5">
                            <div 
                                className={`h-2.5 rounded-full transition-all duration-500 ${hasReachedLimit ? 'bg-red-500 dark:bg-red-600' : 'bg-blue-600 dark:bg-blue-500'}`}
                                style={{ width: `${Math.min((applications.length / plan.maxApplicationPerMonth) * 100, 100)}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                {/* Plan Upgrade Alert */}
                {hasReachedLimit && (
                    <div className="mt-5 p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 rounded-xl flex items-start gap-3">
                        <span className="text-amber-600 dark:text-amber-400 mt-0.5">⚠️</span>
                        <div className="text-sm text-amber-800 dark:text-amber-400">
                            <span className="font-semibold text-amber-900 dark:text-amber-300">You have reached your monthly limit.</span> Purchase a premium plan to apply for unlimited positions and get noticed faster.
                            <div className="mt-2">
                                <Link href="/pricing" className="inline-flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline">
                                    View Premium Plans &rarr;
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Application Form Section */}
            {!hasReachedLimit ? (
                <div className="bg-gray-50 dark:bg-zinc-900/50 border border-gray-100 dark:border-zinc-800/60 rounded-2xl p-6">
                    <ApplyJob job={job} user={user} />
                </div>
            ) : (
                <div className="text-center py-8 bg-gray-50 dark:bg-zinc-900/40 border border-dashed border-gray-300 dark:border-zinc-700 rounded-2xl">
                    <p className="text-gray-500 dark:text-zinc-500 text-sm">Please upgrade your plan to unlock this application form.</p>
                </div>
            )}
        </div>
    );
};

export default ApplyPage;