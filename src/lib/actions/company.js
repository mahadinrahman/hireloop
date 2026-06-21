'use server'
import { serverMutation, updateMutation } from "../core/server"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL 

export const createCompany =async (newComapanyData)=>{
   return serverMutation('/company',newComapanyData)
}


export const updateCompany =async (id,data)=>{
   return updateMutation(`/allCompany/${id}`,data)
}