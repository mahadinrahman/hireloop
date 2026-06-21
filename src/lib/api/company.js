import { protectedGet, serverGet } from "../core/server"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL 

export const getCompany =async (recruiterId)=>{
   return serverGet(`/my/company?recruiterId=${recruiterId}`)
}

export const getAllCompany =async ()=>{
   return protectedGet(`/allCompany`)
}