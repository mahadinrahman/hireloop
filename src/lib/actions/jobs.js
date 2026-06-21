'use server'

import { redirect } from "next/navigation";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL 

export const createJob =async (newJobData)=>{
    const res=await fetch(`${baseUrl}/jobs`,{
        method:'POST',
        headers:{
            'content-type':'application/json'
        },
        body:JSON.stringify(newJobData)
    })

    // handle 401,403,404
        if(res.status===401){
            redirect('/unauthorized');
        }
        else if(res.status===403){
            redirect('/unauthorized');
        }

    return res.json()
}