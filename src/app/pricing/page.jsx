"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { toast } from 'react-toastify';
import { redirect } from 'next/navigation';

export default function PricingPage() {
    const [activeTab, setActiveTab] = useState('seekers'); // 'seekers' or 'recruiters'
    const [openFaq, setOpenFaq] = useState(null);

    const toggleFaq = (index) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    // ফ্রি প্ল্যানের বাটন ক্লিক হ্যান্ডলার
    const handleFreePlan = (e, planId) => {
        e.preventDefault();
        // এখানে ফ্রি ইউজারদের জন্য আপনি যে অ্যাকশন চান তা লিখতে পারেন (যেমন রিডাইরেক্ট বা অ্যালার্ট)
        toast.info(`You selected the Free version! Processing registration for: ${planId}`);
        
    if (planId === 'seeker_free') {
        redirect('/jobs');
    } else if (planId === 'recruiter_free') {
        redirect('/register/recruiter');
    }
    };

    const data = {
        seekers: [
            {
                name: 'Free',
                id:'seeker_free',
                price: '$0',
                period: '/forever',
                desc: 'Perfect for exploring the platform and starting your job hunt.',
                features: ['Browse & save up to 10 jobs', 'Apply to up to 3 jobs per month', 'Basic profile setup', 'Email alerts for new openings'],
                cta: 'Get Started',
                popular: false,
            },
            {
                name: 'Pro',
                id:'seeker_pro',
                price: '$19',
                period: '/month',
                desc: 'Accelerate your career search with expanded reach.',
                features: ['Apply to up to 30 jobs per month', 'Unlimited saved jobs', 'Advanced application tracking', 'Detailed salary insights'],
                cta: 'Upgrade to Pro',
                popular: true,
            },
            {
                name: 'Premium',
                id:'seeker_premium',
                price: '$39',
                period: '/month',
                desc: 'Ultimate exposure and resources for top professionals.',
                features: ['Everything in Pro', 'Unlimited job applications', 'Profile boost to top recruiters', 'Early access to fresh jobs', '24/7 Priority support'],
                cta: 'Go Premium',
                popular: false,
            },
        ],
        recruiters: [
            {
                name: 'Free',
                id:'recruiter_free',
                price: '$0',
                period: '/forever',
                desc: 'Great for small companies or your first year of hiring.',
                features: ['Up to 3 active job posts', 'Basic applicant management', 'Standard listing visibility'],
                cta: 'Post a Job Free',
                popular: false,
            },
            {
                name: 'Growth',
                id:'recruiter_growth',
                price: '$49',
                period: '/month',
                desc: 'Designed for scaling teams with frequent hiring needs.',
                features: ['Up to 10 active job posts', 'Full applicant tracking system (ATS)', 'Basic dashboard analytics', 'Standard email support'],
                cta: 'Start Growth',
                popular: true,
            },
            {
                name: 'Enterprise',
                id:'recruiter_enterprise',
                price: '$149',
                period: '/month',
                desc: 'Custom workflows and maximizing candidate reach.',
                features: ['Up to 50 active job posts', 'Advanced analytics dashboard', 'Featured top-of-page job listings', 'Team collaboration handles', 'Custom employer branding', 'Dedicated priority support'],
                cta: 'Contact Enterprise',
                popular: false,
            },
        ]
    };

    const faqs = [
        { q: "Can I switch plans later?", a: "Yes, you can upgrade, downgrade, or change your plan at any time right from your account settings panel. Changes apply instantly." },
        { q: "How do cancellations work?", a: "You can cancel your premium subscription whenever you like. You will retain full access to your plan features until the end of your current billing cycle." },
        { q: "What payment methods do you accept?", a: "We accept all major credit/debit cards (Visa, MasterCard, American Express) via secure payments. Local payment methods are also available depending on your region." },
        { q: "Do you offer refunds?", a: "Subscriptions are generally non-refundable. However, if you face any technical issues or made a mistaken purchase, reach out to our priority support team within 48 hours." }
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-zinc-100 transition-colors duration-300 py-16 px-4 sm:px-6 lg:px-8">

            {/* Header Section */}
            <div className="max-w-4xl mx-auto text-center mb-12">
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-500 dark:from-blue-400 dark:to-indigo-300 bg-clip-text text-transparent">
                    Simple, transparent pricing
                </h1>
                <p className="mt-4 text-lg text-gray-600 dark:text-zinc-400">
                    Choose the plan that perfectly matches your career goals or hiring workflow.
                </p>
            </div>

            {/* Segment Tab / Toggle Controls */}
            <div className="flex justify-center mb-16">
                <div className="p-1 bg-gray-200 dark:bg-zinc-800 rounded-xl inline-flex shadow-inner">
                    <button
                        onClick={() => setActiveTab('seekers')}
                        className={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${activeTab === 'seekers'
                                ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-white shadow-sm'
                                : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
                            }`}
                    >
                        For Job Seekers
                    </button>
                    <button
                        onClick={() => setActiveTab('recruiters')}
                        className={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${activeTab === 'recruiters'
                                ? 'bg-white dark:bg-zinc-700 text-blue-600 dark:text-white shadow-sm'
                                : 'text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200'
                            }`}
                    >
                        For Recruiters
                    </button>
                </div>
            </div>

            {/* Pricing Tiers Grid Layout */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-24">
                {data[activeTab].map((plan, i) => {
                    const isFreePlan = plan.id === 'seeker_free' || plan.id === 'recruiter_free';

                    return (
                        <div
                            key={i}
                            className={`relative flex flex-col justify-between bg-white dark:bg-zinc-900 border rounded-2xl p-6 transition-all duration-300 ${plan.popular
                                    ? 'border-blue-500 dark:border-blue-400 shadow-md md:-translate-y-2'
                                    : 'border-gray-200 dark:border-zinc-800 shadow-sm'
                                }`}
                        >
                            {plan.popular && (
                                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold rounded-full tracking-wide uppercase">
                                    Most Popular
                                </span>
                            )}

                            <div>
                                {/* Card Top Title & Price */}
                                <div className="mb-5">
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-zinc-100">{plan.name}</h3>
                                    <p className="mt-2 text-sm text-gray-500 dark:text-zinc-400 min-h-[40px]">{plan.desc}</p>
                                    <div className="mt-4 flex items-baseline">
                                        <span className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-zinc-50">{plan.price}</span>
                                        <span className="ml-1 text-sm text-gray-500 dark:text-zinc-400">{plan.period}</span>
                                    </div>
                                </div>

                                {/* Features Checkbox List */}
                                <ul className="space-y-3.5 border-t border-gray-100 dark:border-zinc-800 pt-5 mb-8">
                                    {plan.features.map((feat, idx) => (
                                        <li key={idx} className="flex items-start text-sm text-gray-600 dark:text-zinc-300">
                                            <svg className="h-5 w-5 text-emerald-500 shrink-0 mr-2.5 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span>{feat}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Card CTA Action Button */}
                            {isFreePlan ? (
                                // Free Plan এর জন্য আলাদা কাস্টম বাটন অ্যাকশন
                                <section>
                                    <button 
                                        type="button"
                                        onClick={(e) => handleFreePlan(e, plan.id)} 
                                        className="w-full py-3 px-4 rounded-xl font-medium text-sm transition-all duration-200 bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-gray-900 dark:text-zinc-200"
                                    >
                                        {plan.cta}
                                    </button>
                                </section>
                            ) : (
                                // Paid Plans এর জন্য আগের API সাবমিট ফর্ম
                                <form action="/api/checkout_sessions" method="POST">
                                    <input type="hidden" name="plan_id" value={plan.id}/>
                                    <section>
                                        <button type="submit" role="link" className={`w-full py-3 px-4 rounded-xl font-medium text-sm transition-all duration-200 ${plan.popular
                                            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                                            : 'bg-gray-100 hover:bg-gray-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-gray-900 dark:text-zinc-200'
                                        }`}>
                                            {plan.cta}
                                        </button>
                                    </section>
                                </form>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* FAQ Section (Accordion Component Layout) */}
            <div className="max-w-3xl mx-auto border-t border-gray-200 dark:border-zinc-800 pt-16">
                <div className="text-center mb-10">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Frequently Asked Questions</h2>
                    <p className="text-sm text-gray-500 dark:text-zinc-400 mt-2">Everything you need to know about billing and management.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl overflow-hidden transition-all"
                        >
                            <button
                                onClick={() => toggleFaq(index)}
                                className="w-full flex items-center justify-between p-5 text-left font-medium text-gray-800 dark:text-zinc-200 hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors"
                            >
                                <span>{faq.q}</span>
                                <svg
                                    className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${openFaq === index ? 'rotate-180' : ''}`}
                                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {/* Animated collapse content wrapper */}
                            <div className={`transition-all duration-200 overflow-hidden ${openFaq === index ? 'max-h-[200px] border-t border-gray-100 dark:border-zinc-800' : 'max-h-0'
                                }`}>
                                <p className="p-5 text-sm text-gray-600 dark:text-zinc-400 leading-relaxed">
                                    {faq.a}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}