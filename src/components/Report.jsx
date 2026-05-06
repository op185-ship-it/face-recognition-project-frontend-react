import React from 'react'

function Report() {
  return (
    <>
    <div className="px-2 py-4 font-mono">
        <h1 className="text-xl">CLASS WISE ATTENDANCE REPORT</h1>
      </div>

    {/* ITERATE THIS FOR PER CLASS */}
      <div className="bg-base-100 mt-6 mx-2 rounded-xl">
        <div className="flex justify-between p-2 mb-2">
          <p className="text-warning font-mono">8ECE1</p>
        </div>

        {/*  iterate this FOR subject wise attendance */}
        <div className="flex justify-between p-2">
          <div>
          <p className="font-bold">Organisational Behaviour</p>
          <p className="text-xs text-slate-500">OE-EC804C · 20 classes done</p>
          </div>
          {/* clickeing this will generate the table view of the particular class attendance report */}
          <button class="btn  btn-primary">Details</button>
        </div>
        <div className="divider m-0 px-2"></div>
        {/* upto this loop this mal */}

            {/* this btton helps to find full summery of that class */}
          <div className='flex justify-end pr-2 '>
          <button class="rounded-xl w-2/3 btn  btn-secondary">View Full Attendance</button>
          </div>
      </div>
      {/* UPTO THIS */}  
    </>
  )
}

export default Report