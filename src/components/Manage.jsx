import { Plus } from "lucide-react";
import React from "react";

function Manage() {
  // modals for quick actions

  // add departmentmodal

  return (
    <>
      <div className="px-2 py-4 font-mono">
        <h1 className="text-2xl">Welcome,Admin</h1>
        <p className="text-xs">Institute-wide management</p>
      </div>

      {/* //ADMIN STATS */}
      <div className="mx-2">
        <div className="grid grid-cols-2 gap-1">
          <div className=" shadow bg-base-100">
            <div className="stat">
              <div className="stat-value  text-center text-primary">1</div>
              <div className="stat-title text-center ">DEPARTMENTS</div>
            </div>
          </div>
          <div className=" shadow bg-base-100">
            <div className="stat">
              <div className="stat-value text-secondary text-center">6</div>
              <div className="stat-title text-center">CLASSROOMS</div>
              {/* <div className="stat-desc text-center">51/62</div> */}
            </div>
          </div>
          <div className="  shadow bg-base-100">
            <div className="stat">
              <div className="stat-value text-warning text-center">51</div>
              <div className="stat-title text-center">STUDENTS</div>
              {/* <div className="stat-desc text-center">51/62</div> */}
            </div>
          </div>
          <div className="  shadow bg-base-100">
            <div className="stat">
              <div className="stat-value text-success text-center">5</div>
              <div className="stat-title text-center">TEACHERS</div>
              {/* <div className="stat-desc text-center">51/62</div> */}
            </div>
          </div>
        </div>
      </div>

        {/* quick action buttons with modal*/}
      <div className="bg-base-100 mt-6 mx-2 rounded-xl">
        <div className="flex justify-between p-2 ">
          <p className="text-slate-500 font-mono">QUICK ACTIONS</p>
          {/* <div className="badge badge-neutral text-slate-500">Tuesday</div> */}
        </div>

        <div className="flex w-full justify-center px-2 pb-4 gap-4">
          <button
            className=" btn-soft btn-primary btn"
            onClick={() => document.getElementById("my_department_modal").showModal()}
          >
            <Plus />
            Department
          </button>
          <dialog id="my_department_modal" className="modal">
            <div className="modal-box border border-primary">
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

          <button
            className=" btn-soft btn-secondary btn"
            onClick={() => document.getElementById("my_classroom_modal").showModal()}
          >
            <Plus />
            Classroom
          </button>
          <dialog id="my_classroom_modal" className="modal">
            <div className="border border-secondary modal-box">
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
        {/* upto this loop this mal */}
      </div>

      {/* departments */}
      <div className="bg-base-100 mt-6 mx-2 rounded-xl">
        <div className="flex justify-between p-2 mb-4">
          <p className="text-slate-500 font-mono font-semibold">Departments</p>
        </div>

        {/* department boxes iterate this div using loop*/}
        <div className="flex justify-between p-2">
          <div>
          <p className="font-bold">Electronics and Communication Engineering</p>
          <p className="text-xs text-slate-500">ECE</p>
          </div>
          {/* <div className="badge badge-soft badge-success text-xs font-bold">PRESENT</div> */}
          <button className="btn btn-soft btn-error">Remove</button>
        </div>
        <div className="divider m-0 px-2"></div>
        {/* upto this loop this mal */}
      </div>


      {/* classrooms */}
      <div className="bg-base-100 mt-6 mx-2 rounded-xl">
        <div className="flex justify-between p-2 mb-4">
          <p className="text-slate-500 font-mono font-semibold">Classrooms</p>
        </div>

        {/* classrrom boxes iterate this div using loop*/}
        <div className="flex justify-between p-2">
          <div>
          <p className="font-bold">8ECE1</p>
          <p className="text-xs text-slate-500">ECE, 8th Semester</p>
          </div>
          {/* <div className="badge badge-soft badge-success text-xs font-bold">PRESENT</div> */}
          <button className="btn btn-soft btn-error">Remove</button>
        </div>
        <div className="divider m-0 px-2"></div>
        {/* upto this loop this mal */}
      </div>
    </>
  );
}

export default Manage;
