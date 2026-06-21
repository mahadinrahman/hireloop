import 'server-only'

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export const PLAN_PRICE_ID={
    'seeker_pro':'price_1TjO08HtncKVIm0JCklNHTyM',
    'seeker_premium':'price_1TjXW5HtncKVIm0JKgOLhWQI',
    'recruiter_growth':'price_1TjXXYHtncKVIm0JoOErBTLY',
    'recruiter_enterprise':'price_1TjXYpHtncKVIm0JlGeGLPvA'

}