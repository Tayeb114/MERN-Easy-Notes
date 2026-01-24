import React from 'react'
import { Zap } from 'lucide-react'

const RateLimitedUI = () => {
  return (
    /* Removed min-h-screen and items-center to keep it below navbar */
    <div className="w-full flex justify-center pt-10 pb-10 bg-base-100">
      
      {/* The Horizontal Box */}
      <div className="flex flex-row items-center gap-6 bg-primary text-primary-content p-6 rounded-lg shadow-lg max-w-2xl w-[90%] border border-white/10">
        
        {/* Icon Side */}
        <div className="flex-shrink-0 bg-white/10 p-3 rounded-full">
          <Zap size={32} className="fill-current" />
        </div>

        {/* Text Side */}
        <div className="flex flex-col">
          <h2 className="text-xl font-bold">
            Rate limit reached
          </h2>
          <p className="text-sm opacity-90">
            You've made too many requests in a short period. Please wait a moment.
          </p>
          <p className="text-xs opacity-70 mt-1 font-medium">
            Try again in a few minutes.
          </p>
        </div>

      </div>
    </div>
  )
}

export default RateLimitedUI