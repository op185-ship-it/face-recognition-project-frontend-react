import React from 'react'

function Session() {
  return (
    <>
    <div className="px-2 py-4 font-mono">
        <h1 className="text-xl">PAST SESSIONS</h1>
      </div>
    
       {/* Recent Sessions */}
      <div className="bg-base-100 mt-6 mx-2 rounded-xl">
        <div className="flex justify-between p-2 mb-4">
          <p className="text-slate-500 font-mono">Recent Sessions</p>
        </div>

        {/* recent classes boxes iterate this div using loop*/}
        <div className="flex justify-between p-2">
          <div>
          <p className="font-bold">OE-EC804C · 8ECE1</p>
          <p className="text-xs text-slate-500">2026-03-16</p>
          </div>
          <div>
            <p className='text-xs'><span className='text-success '>28 present </span>·<span className='text-error'>4 absent</span></p>
          </div>
        </div>
        <div className='flex justify-end pr-2'>
          <button class="btn btn-outline btn-info">Details</button>
        </div>
        <div className="divider m-0 px-2"></div>
        {/* upto this loop this mal */}
      </div>      
    </>
  )
}

export default Session