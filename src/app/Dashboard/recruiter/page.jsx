'use client'

import DashboardStats from "@/components/Dashboard/DashboardStats";
import { authClient } from "@/lib/auth-client";
import { Spinner } from "@heroui/react";

const RecruiterHomePage = () => {
     const { 
            data: session,
             isPending,
        } = authClient.useSession() 
        
        if(isPending) return <div className="flex items-center mt-6 justify-center gap-4">
        <Spinner />
        </div>

        const user=session?.user;

    return (
        <div>
            <h3 className="text-3xl font-bold p-4">Welcome Back, {user?.name}</h3>
            <DashboardStats></DashboardStats>
        </div>

    );
};

export default RecruiterHomePage;