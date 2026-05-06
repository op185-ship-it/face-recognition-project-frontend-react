import { Plus } from 'lucide-react'
import React from 'react'

function AdminSchedule() {
  return (
    <>
    {/* for adding new schedules */}
    <div className="px-2 py-4 font-mono flex justify-between">
        <h1 className="text-2xl">Schedules</h1>
        <button
            className=" btn-soft btn-warning btn"
            onClick={() => document.getElementById("my_department_modal").showModal()}
          >
            <Plus />
            New
          </button>
          <dialog id="my_department_modal" className="modal">
            <div className="modal-box border border-warning">
              <h3 className="font-bold text-lg">Hello!</h3>
              <p className="py-4">
                Press ESC key or click the button below to close
              </p>
              <div className="modal-action">
                <form method="dialog">
                  {/* if there is a button in form, it will close the modal */}
                  <button className="btn">Close</button>
                </form>
              </div>
            </div>
          </dialog>
      </div>

    {/* department boxes iterate this div using loop*/}
        <div className="bg-slate-800 rounded-xl flex justify-between p-4 m-2">
          <div>
          <p className="font-bold">Organisational Behaviour</p>
          <p className="text-xs text-slate-500">OE-EC804C · 8ECE1</p>
          <p className="text-xs text-slate-400">Monday · 09:00 – 10:00</p>
          <p className="text-xs text-slate-500">Prof. Sharma</p>
          </div>
          {/* <div className="badge badge-soft badge-success text-xs font-bold">PRESENT</div> */}
          <button className="btn btn-soft btn-error">Remove</button>
        </div>
        
        {/* upto this loop this mal */}  
    </>
  )
}

export default AdminSchedule