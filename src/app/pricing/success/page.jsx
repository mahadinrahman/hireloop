import { createSubscription } from '@/lib/actions/subscription'
import { stripe } from '@/lib/stripe'
import { redirect } from 'next/navigation'

export default async function Success({ searchParams }) {
  const { session_id } = await searchParams

  if (!session_id)
    throw new Error('Please provide a valid session_id (`cs_test_...`)')

  const {
    status,
    customer_details: { email: customerEmail },
    metadata
  } = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ['line_items', 'payment_intent']
  })

  if (status === 'open') {
    return redirect('/')
  }

  if (status === 'complete') {
    const subsInfo={
      email:customerEmail,
      planId :metadata.planId
    }
    const result =await createSubscription(subsInfo);
    
    return (
      <section id="success">
       <div className="max-w-xl mx-auto my-12 p-8 bg-white dark:bg-zinc-950 border border-gray-100 dark:border-zinc-900 rounded-3xl shadow-sm text-center">
  {/* Modern Success Checkmark Icon */}
  <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-6">
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  </div>

  {/* Main Header */}
  <h2 className="text-2xl font-extrabold text-gray-900 dark:text-zinc-50 mb-2">
    Thank you for your order!
  </h2>
  
  <p className="text-gray-500 dark:text-zinc-400 text-sm mb-6">
    We appreciate your business! A confirmation email will be sent to{' '}
    <span className="font-semibold text-gray-800 dark:text-zinc-200">{customerEmail}</span>.
  </p>

  {/* Contact Support Container */}
  <div className="border-t border-gray-100 dark:border-zinc-900 pt-6 mt-6 text-left">
    <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
      Need help or have questions?
    </h4>
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
      {/* Email Link */}
      <a 
        href="mailto:mahadinrahman333@gmail.com" 
        className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline font-medium"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5A2.25 2.25 0 012.25 17.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
        mahadinrahman333@gmail.com
      </a>

      <span className="hidden sm:inline text-gray-300 dark:text-zinc-700">|</span>

      {/* Portfolio Link Fixed */}
      <a 
        href="https://mahadin-rahman-portfolio.vercel.app/" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="flex items-center gap-2 text-gray-600 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-zinc-200 transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9s2.015-9 4.5-9m0 0a9.015 9.015 0 018.716 4.747M12 3a9.015 9.015 0 00-8.716 4.747M21.75 12h-19.5" />
        </svg>
        Visit Portfolio
      </a>
    </div>
  </div>
</div>
      </section>
    )
  }
}