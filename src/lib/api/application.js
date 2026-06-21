import { protectedGet, serverGet } from "../core/server"

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL 

export const getApplication =async(applicantId)=>{
   return protectedGet(`/application?applicantId=${applicantId}`)
}