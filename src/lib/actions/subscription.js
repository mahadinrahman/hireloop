'use server'
import { serverMutation } from "../core/server"

export const createSubscription =async (infoData)=>{
   return serverMutation('/subscription',infoData)
}