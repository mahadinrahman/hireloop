"use client";

import React, { useState, useEffect } from 'react';
import { getUsersList } from '@/lib/api/users';
import { updateUserRole } from '@/lib/actions/users';

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [actionLoadingId, setActionLoadingId] = useState(null); // বাটন ডিজেবল রাখার জন্য

    // পেজ লোড হওয়ার সময় API থেকে ডাটা নিয়ে আসা
    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getUsersList();
                const formattedUsers = (data?.users || []).map(user => ({
                    ...user,
                    status: user.status || "active" 
                }));
                setUsers(formattedUsers);
            } catch (error) {
                console.error("Error fetching users:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // ১. রোল পরিবর্তনের ফাংশন (Make Admin / Revoke Admin)
    const handleToggleRole = async (userId, currentRole) => {
        const newRole = currentRole === 'admin' ? 'recruiter' : 'admin';
        
        setActionLoadingId(userId);
        try {
            // আপনার সার্ভার অ্যাকশন কল করা হলো
            await updateUserRole(userId, newRole);

            // সফল হলে UI আপডেট
            setUsers(prevUsers => 
                prevUsers.map(user => {
                    if (user._id === userId || user.id === userId) {
                        return { ...user, role: newRole };
                    }
                    return user;
                })
            );
        } catch (error) {
            console.error("Failed to update role:", error);
            alert("রোল পরিবর্তন করা যায়নি!");
        } finally {
            setActionLoadingId(null);
        }
    };

    // ২. সাসপেন্ড করার ফাংশন (আপাতত local state পরিবর্তন হচ্ছে)
    const handleToggleStatus = async (userId, currentStatus) => {
        const newStatus = currentStatus === 'suspended' ? 'active' : 'suspended';
        
        setActionLoadingId(userId);
        try {
            // নোট: আপনার কাছে স্ট্যাটাস/ব্যান করার জন্য আলাদা অ্যাকশন থাকলে এখানে `updateUserRole`-এর বদলে সেটি বসাবেন।
            // আপাতত UI-তে পরিবর্তন দেখার জন্য নিচে স্টেট আপডেট দেওয়া হলো।
            setUsers(prevUsers => 
                prevUsers.map(user => {
                    if (user._id === userId || user.id === userId) {
                        return { ...user, status: newStatus };
                    }
                    return user;
                })
            );
        } catch (error) {
            console.error("Failed to update status:", error);
        } finally {
            setActionLoadingId(null);
        }
    };

    // কার্ডের স্ট্যাটিস্টিকস
    const totalUsers = users.length;
    const recruitersCount = users.filter(u => u.role === 'recruiter').length;
    const adminsCount = users.filter(u => u.role === 'admin').length;

    if (loading) {
        return (
            <div className="min-h-screen bg-[#121212] flex items-center justify-center text-white">
                <p className="text-lg font-medium animate-pulse">Loading users list...</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#121212] text-gray-200 p-6 md:p-10">
            {/* হেডার সেকশন */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-semibold text-white tracking-tight">User Management</h1>
                    <p className="text-sm text-gray-400 mt-1">Review, filter, and manage platform access for all users.</p>
                </div>
                <div className="flex items-center gap-3">
                    <select className="bg-[#1e1e1e] border border-gray-800 text-sm rounded-lg px-4 py-2 text-gray-300 focus:outline-none focus:border-gray-700">
                        <option>All Roles</option>
                        <option>Admin</option>
                        <option>Recruiter</option>
                        <option>Seeker</option>
                    </select>
                    <button className="bg-white text-black font-medium text-sm px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors">
                        Export List
                    </button>
                </div>
            </div>

            {/* স্ট্যাটস কার্ড সেকশন */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <div className="bg-[#1a1a1a] p-5 rounded-xl border border-gray-800">
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Total Active Users</p>
                    <p className="text-2xl font-bold text-white mt-2">{totalUsers}</p>
                    <p className="text-xs text-emerald-500 mt-1 font-medium">+100% vs last month</p>
                </div>
                <div className="bg-[#1a1a1a] p-5 rounded-xl border border-gray-800">
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Recruiter Growth</p>
                    <p className="text-2xl font-bold text-white mt-2">{recruitersCount}</p>
                    <p className="text-xs text-emerald-500 mt-1 font-medium">High demand</p>
                </div>
                <div className="bg-[#1a1a1a] p-5 rounded-xl border border-gray-800">
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Admin Accounts</p>
                    <p className="text-2xl font-bold text-white mt-2">{adminsCount}</p>
                    <p className="text-xs text-gray-500 mt-1">Full control</p>
                </div>
                <div className="bg-[#1a1a1a] p-5 rounded-xl border border-gray-800">
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">New Signups (24h)</p>
                    <p className="text-2xl font-bold text-white mt-2">{totalUsers}</p>
                    <p className="text-xs text-amber-500 mt-1 font-medium">Steady activity</p>
                </div>
            </div>

            {/* ইউজার টেবিল কন্টেইনার */}
            <div className="bg-[#1a1a1a] rounded-xl border border-gray-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-gray-800 text-xs font-semibold text-gray-400 uppercase bg-[#151515]">
                                <th className="px-6 py-4">User Name</th>
                                <th className="px-6 py-4">Email Address</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Join Date</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800/60 text-sm">
                            {users.map((user, index) => {
                                const currentId = user._id || user.id || index;
                                const isSuspended = user.status === 'suspended';

                                return (
                                    <tr key={currentId} className="hover:bg-[#222] transition-colors group">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-xs font-bold text-gray-300 overflow-hidden">
                                                    {user.image && !user.image.includes(" ") ? (
                                                        <span className="text-[10px] text-gray-400">IMG</span>
                                                    ) : (
                                                        <span>{user.name ? user.name.charAt(0) : 'U'}</span>
                                                    )}
                                                </div>
                                                <div className="font-medium text-white">{user.name}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-400">
                                            {user.email}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border capitalize ${
                                                user.role === 'admin' 
                                                ? 'bg-purple-950/40 text-purple-400 border-purple-800' 
                                                : 'bg-gray-800/60 text-gray-300 border-gray-700'
                                            }`}>
                                                👤 {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-400">
                                            {user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', {
                                                month: 'short', day: '2-digit', year: 'numeric'
                                            }) : 'N/A'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`inline-flex items-center gap-1.5 text-xs px-2 py-0.5 rounded-full border ${
                                                isSuspended 
                                                ? 'text-red-400 bg-red-950/30 border-red-900' 
                                                : 'text-emerald-400 bg-emerald-950/30 border-emerald-900'
                                            }`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${isSuspended ? 'bg-red-400' : 'bg-emerald-400'}`}></span>
                                                {isSuspended ? 'Suspended' : 'Active'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-xs font-medium space-x-3">
                                            <button 
                                                disabled={actionLoadingId === currentId}
                                                onClick={() => handleToggleRole(user._id || user.id, user.role)}
                                                className="text-gray-400 hover:text-white transition-colors disabled:opacity-40"
                                            >
                                                {user.role === 'admin' ? 'Revoke Admin' : 'Make Admin'}
                                            </button>
                                            <button 
                                                disabled={actionLoadingId === currentId}
                                                onClick={() => handleToggleStatus(user._id || user.id, user.status)}
                                                className={`transition-colors disabled:opacity-40 ${isSuspended ? 'text-emerald-400 hover:text-emerald-300' : 'text-red-400 hover:text-red-300'}`}
                                            >
                                                {isSuspended ? 'Unsuspend' : 'Suspend'}
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UsersPage;