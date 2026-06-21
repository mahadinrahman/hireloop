'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { authClient } from '@/lib/auth-client';
import { Button } from '@heroui/react';
import { toast } from 'react-toastify';
import { redirect } from 'next/navigation';
import { router } from 'better-auth/api';

const Navbar = () => {

  const {
    data: session,
    isPending,
  } = authClient.useSession()

  const user = session?.user;
  // console.log(user);

  const handleSignOut = async () => {
    try {
      await authClient.signOut();

      toast.success('Sign out successful');
    } catch (error) {
      toast.error('Something went wrong');
    }

  }

  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#18181b] text-white px-4 md:px-8 py-4 border-b border-gray-800 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Left side: Brand Logo */}
        <div className="flex items-center">
          <Link href="/" className="text-2xl font-bold tracking-tight flex items-center">
            <span className="text-[#38bdf8]">hire</span>
            <span className="text-[#f97316]">loop</span>
          </Link>
        </div>


        <div className="hidden md:flex items-center space-x-8">
          <div className="flex items-center space-x-8 text-sm font-medium text-gray-300">
            <Link href="/jobs" className="hover:text-white transition-colors">Browse Jobs</Link>
            <Link href="#" className="hover:text-white transition-colors">Company</Link>
            <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
            {
              user?.role === "seeker" ? (
                <Link href="/Dashboard/seeker" className="hover:text-white transition-colors">Dashboard</Link>
              ) : user?.role === "admin" ? (
                <Link href="/Dashboard/admin" className="hover:text-white transition-colors">Dashboard</Link>
              ) : (
                <Link href="/Dashboard/recruiter" className="hover:text-white transition-colors">Dashboard</Link>
              )
            }
          </div>


          {/* Divider line from image */}
          <div className="h-4 w-[1px] bg-gray-600"></div>

          {
            user ?
              <>
                <Button onClick={handleSignOut} variant="danger">Sign Out</Button>
              </>
              :
              <>
                <div className="flex items-center space-x-6">
                  <Link href="/signin" className="text-sm font-medium text-[#7c3aed] hover:text-[#9333ea] transition-colors">
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    className="bg-gradient-to-r from-[#6366f1] via-[#4f46e5] to-[#06b6d4] text-white px-5 py-2 rounded-xl text-sm font-semibold hover:opacity-90 transition-all shadow-md"
                  >
                    Get Started
                  </Link>
                </div>
              </>
          }

        </div>

        {/* Mobile Menu Button (ছোট স্ক্রিনে Hamburger বাটন) */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-300 hover:text-white focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              // Close Icon
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Hamburger Icon
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu (মোবাইল স্ক্রিনে ক্লিক করলে নিচে নামবে) */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#18181b] border-b border-gray-800 px-4 py-6 space-y-4 shadow-xl transition-all duration-300 ease-in-out">
          <div className="flex flex-col space-y-4 font-medium text-gray-300">
            <Link href="/jobs" onClick={() => setIsOpen(false)} className="hover:text-white transition-colors py-1">Browse Jobs</Link>
            <Link href="#" onClick={() => setIsOpen(false)} className="hover:text-white transition-colors py-1">Company</Link>
            <Link href="/pricing" onClick={() => setIsOpen(false)} className="hover:text-white transition-colors py-1">Pricing</Link>
            {
              user?.role === "seeker" ? (
                <Link href="/Dashboard/seeker" className="hover:text-white transition-colors">Dashboard</Link>
              ) : user?.role === "admin" ? (
                <Link href="/Dashboard/admin" className="hover:text-white transition-colors">Dashboard</Link>
              ) : (
                <Link href="/Dashboard/recruiter" className="hover:text-white transition-colors">Dashboard</Link>
              )
            }
          </div>


          {
            user ?
              <>
                <Button className={' '} onClick={handleSignOut} variant="danger">Sign Out</Button>
              </>
              :
              <>
                <div className="border-t border-gray-800 pt-4 flex flex-col space-y-4">
                  <Link href="/signin" onClick={() => setIsOpen(false)} className="text-center font-medium text-[#7c3aed] hover:text-[#9333ea] py-2">
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setIsOpen(false)}
                    className="bg-gradient-to-r from-[#6366f1] via-[#4f46e5] to-[#06b6d4] text-white text-center py-3 rounded-xl font-semibold shadow-md"
                  >
                    Get Started
                  </Link>
                </div>
              </>
          }

        </div>
      )}
    </nav>
  );
};

export default Navbar;