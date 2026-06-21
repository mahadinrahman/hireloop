import { serverGet } from "../core/server";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL 

export const getPlans =async (planId)=>{
   return serverGet(`/plan?plan_id=${planId}`);
}
