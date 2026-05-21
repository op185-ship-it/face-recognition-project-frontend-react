import { Plus } from "lucide-react";
import React, { useRef } from "react";
import { useLoaderData } from "react-router-dom";




function Manage() {
  // modals for quick actions

  // add departmentmodal
  const departmentFormRef = useRef(null);
  const classroomFormRef = useRef(null);
  const subjectFormRef = useRef(null);

  const data = useLoaderData()
  console.log(data);
  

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
              <div className="stat-value  text-center text-primary">{data.noOfDepartments}</div>
              <div className="stat-title text-center ">DEPARTMENTS</div>
            </div>
          </div>
          <div className=" shadow bg-base-100">
            <div className="stat">
              <div className="stat-value text-secondary text-center">{data.noOfClassrooms}</div>
              <div className="stat-title text-center">CLASSROOMS</div>
              {/* <div className="stat-desc text-center">51/62</div> */}
            </div>
          </div>
          <div className="  shadow bg-base-100">
            <div className="stat">
              <div className="stat-value text-warning text-center">{data.noOfStudents}</div>
              <div className="stat-title text-center">STUDENTS</div>
              {/* <div className="stat-desc text-center">51/62</div> */}
            </div>
          </div>
          <div className="  shadow bg-base-100">
            <div className="stat">
              <div className="stat-value text-success text-center">{data.noOfTeachers}</div>
              <div className="stat-title text-center">TEACHERS</div>
              {/* <div className="stat-desc text-center">51/62</div> */}
            </div>
          </div>
        </div>
      </div>

      {/* quick action buttons with modal*/}
      <div className=" bg-base-100 mt-6 mx-2 rounded-xl">
        <div className="flex justify-between p-2 ">
          <p className="text-slate-500 font-mono">QUICK ACTIONS</p>
          {/* <div className="badge badge-neutral text-slate-500">Tuesday</div> */}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 w-full justify-center px-2 pb-4 gap-4">
          <button
            className="col-span-1 btn-soft btn-primary btn"
            onClick={() =>
              document.getElementById("my_department_modal").showModal()
            }
          >
            <Plus />
            Department
          </button>
          <dialog
            id="my_department_modal"
            className="modal"
            onClose={() => departmentFormRef.current?.reset()}
          >
            <div className="grid justify-center modal-box border border-primary">
              <div>
                <form ref={departmentFormRef}>
                  <fieldset className="m-auto fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Add Department</legend>

                    <label className="label">Department</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Enter full department name"
                      name="department"
                      defaultValue=""
                    />

                    <label className="label">Department code</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Enter the department code"
                      name="departmentCode"
                      defaultValue=""
                    />

                    <button type="button" className="btn btn-neutral mt-4">
                      Add Department
                    </button>
                  </fieldset>
                </form>
              </div>
              <div className="modal-action">
                <form method="dialog">
                  {/* if there is a button in form, it will close the modal */}
                  <button className="btn">Close</button>
                </form>
              </div>
            </div>
          </dialog>

          <button
            className="col-span-1 btn-soft btn-secondary btn"
            onClick={() =>
              document.getElementById("my_classroom_modal").showModal()
            }
          >
            <Plus />
            Classroom
          </button>
          <dialog
            id="my_classroom_modal"
            className="modal"
            onClose={() => classroomFormRef.current?.reset()}
          >
            <div className="grid justify-center modal-box border border-primary">
              <div>
                <form ref={classroomFormRef}>
                  <fieldset className="m-auto fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Add Classroom</legend>

                    <label className="label">Department</label>
                    <select
                      defaultValue=""
                      className="select select-secondary"
                      name="department"
                    >
                      <option value="" disabled={true}>
                        Select department
                      </option>
                      {/* loop this part */}
                      <option value="Zig">Zig</option>
                      <option value="Go">Go</option>
                      <option value="Rust">Rust</option>
                    </select>
                    <label className="label">Semester</label>
                    <select
                      defaultValue=""
                      className="select select-secondary"
                      name="semester"
                    >
                      <option value="" disabled={true}>
                        Select semester
                      </option>
                      {/* loop this part */}
                      <option value="Zig">Zig</option>
                      <option value="Go">Go</option>
                      <option value="Rust">Rust</option>
                    </select>

                    <label className="label">Classroom</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Enter the classroom name"
                      name="classroom"
                      defaultValue=""
                    />

                    <button type="button" className="btn btn-neutral mt-4">
                      Add Classroom
                    </button>
                  </fieldset>
                </form>
              </div>
              <div className="modal-action">
                <form method="dialog">
                  {/* if there is a button in form, it will close the modal */}
                  <button className="btn">Close</button>
                </form>
              </div>
            </div>
          </dialog>
          <button
            className="md:col-span-1 col-span-2 btn-soft btn-accent btn"
            onClick={() =>
              document.getElementById("my_subject_modal").showModal()
            }
          >
            <Plus />
            Subject
          </button>
          <dialog
            id="my_subject_modal"
            className="modal"
            onClose={() => subjectFormRef.current?.reset()}
          >
            <div className="grid justify-center modal-box border border-primary">
              <div>
                <form ref={subjectFormRef}>
                  <fieldset className="m-auto fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                    <legend className="fieldset-legend">Add Subject</legend>

                    <label className="label">Semester</label>
                    <select
                      defaultValue=""
                      className="select select-secondary"
                      name="semester"
                    >
                      <option value="" disabled={true}>
                        Select semester
                      </option>
                      {/* loop this part */}
                      <option value="Zig">Zig</option>
                      <option value="Go">Go</option>
                      <option value="Rust">Rust</option>
                    </select>

                    <label className="label">Department Code</label>
                    <select
                      defaultValue=""
                      className="select select-secondary"
                      name="departmentCode"
                    >
                      <option value="" disabled={true}>
                        Select department
                      </option>
                      {/* loop this part */}
                      <option value="Zig">Zig</option>
                      <option value="Go">Go</option>
                      <option value="Rust">Rust</option>
                    </select>

                    <label className="label">Subject Name</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Enter the subject name"
                      name="subjectName"
                      defaultValue=""
                    />
                    <label className="label">Subject Code</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Enter the subject code"
                      name="subjectCode"
                      defaultValue=""
                    />

                    <button type="button" className="btn btn-neutral mt-4">
                      Add Subject
                    </button>
                  </fieldset>
                </form>
              </div>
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
        {data.departments.map((d,index) =>(
          <React.Fragment key={index}>
            <div className="flex justify-between p-2">
          <div>
            <p className="font-bold">{d.departmentName}</p>
            <p className="text-xs text-slate-500">
              {d.departmentCode} ,
              {d.noOfClasses} classes ,
              {d.noOfStudents} students ,
              {d.noOfTeachers} teachers
            </p>
          </div>
          {/* <div className="badge badge-soft badge-success text-xs font-bold">PRESENT</div> */}
          <button className="btn btn-soft btn-warning">Details</button>
        </div>
        <div className="divider m-0 px-2"></div>

          </React.Fragment>
        ))}

        
        {/* upto this loop this mal */}
      </div>

      {/* classrooms */}
      <div className="bg-base-100 mt-6 mx-2 rounded-xl">
        <div className="flex justify-between p-2 mb-4">
          <p className="text-slate-500 font-mono font-semibold">Classrooms</p>
        </div>

        {/* classrrom boxes iterate this div using loop*/}
        {data.classRooms.map((d,index) =>(
          <React.Fragment key={index}>
            <div className="flex justify-between p-2">
          <div>
            <p className="font-bold">{d.classRoomName}</p>
            <p className="text-xs text-slate-500">
              {d.departmentName} ,
              Semester {d.sem} ,
              {d.noOfStudents} students 
            </p>
          </div>
          {/* <div className="badge badge-soft badge-success text-xs font-bold">PRESENT</div> */}
          <button className="btn btn-soft btn-warning">Details</button>
        </div>
        <div className="divider m-0 px-2"></div>

          </React.Fragment>
        ))}
        {/* upto this loop this mal */}
      </div>
    </>
  );
}

export default Manage;
