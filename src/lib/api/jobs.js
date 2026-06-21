import { serverGet } from "../core/server";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL 

export const getBrowseJobs =async (querySearch)=>{
   return serverGet(`/jobs?${querySearch}`);
}

export const getJobId =async(id)=>{
   return serverGet(`/jobs/${id}`);
}

export const getCompanyJobs = async(companyName,status='active')=>{
    const res=await fetch(`${baseUrl}/jobs?companyName=${companyName}&status=${status}`);
    return res.json();

}