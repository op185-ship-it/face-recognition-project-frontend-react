import { Plus } from "lucide-react";
import React, { useRef, useState } from "react";
import { data, useLoaderData } from "react-router-dom";

function Manage() {
  // modals for quick actions

  // add departmentmodal
  const departmentFormRef = useRef(null);
  const classroomFormRef = useRef(null);
  const subjectFormRef = useRef(null);

  const loaderData = useLoaderData();
  const [data, setData] = useState(loaderData);
  const [mlStatus, setMlStatus] = useState(null); // null | "running" | "success" | "error"
  const [mlResult, setMlResult] = useState(null);

  console.log(data);
  

  const refreshData = async () => {
    const res = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/admins/managements`,
    );
    const json = await res.json();
    setData(json);
  };

  // handler function for quick actions
  const handleAddDepartment = async () => {
    const form = departmentFormRef.current;

    const payload = {
      departmentName: form.department.value,
      departmentCode: form.departmentCode.value,
    };

    await fetch(`${import.meta.env.VITE_API_BASE_URL}/departments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    document.getElementById("my_department_modal").close();

    form.reset();

    await refreshData(); // 🔥 THIS updates UI immediately
  };
  console.log(loaderData);

  const handleAddClassroom = async () => {
    const form = classroomFormRef.current;

    const payload = {
      departmentCode: form.department.value,
      semester: form.semester.value,
      classRoomName: form.classroom.value,
    };

    console.log(payload);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/classrooms`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      // if (!response.created) {
      //   throw new Error("Failed to add classroom");
      // }

      const result = await response.json();

      console.log(result);

      // close modal
      document.getElementById("my_classroom_modal").close();

      // reset form
      form.reset();

      // refresh UI
      // revalidator.revalidate();
      // OR refreshData()
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  const handleAddSubject = async () => {
    const form = subjectFormRef.current;

    const departmentCode = form.department.value;
    const semester = form.semester.value;

    const payload = {
      subjectName: form.subjectName.value,
      subjectCode: form.subjectCode.value,
    };

    console.log(payload);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/departments/${departmentCode}/${semester}/subjects`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      if (!response.ok) {
        // throw new Error("Failed to add subject");
      }

      const result = await response.json();

      console.log(result);

      // reset form
      form.reset();

      // close modal
      document.getElementById("my_subject_modal").close();

      // refresh UI
      await refreshData();
    } catch (error) {
      console.error(error);
      alert("Something went wrong while adding subject");
    }
  };

  const handleTrainMlModel = async () => {
    setMlStatus("running");
    setMlResult(null);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/admins/ml/train-model`,
        { method: "POST" },
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Failed to trigger training");
      setMlStatus("success");
      setMlResult(json);
    } catch (e) {
      setMlStatus("error");
      setMlResult({ error: e?.message || "Failed to trigger training" });
    }
  };

  return (
    <>
      {/* welcome message */}
      <div className="px-2 py-4 font-mono">
        <h1 className="text-2xl">Welcome,Admin</h1>
        <p className="text-xs">Institute-wide management</p>
      </div>

      {/* //ADMIN STATS */}
      <div className="mx-2">
        <div className="grid grid-cols-2 gap-1">
          <div className=" shadow bg-base-100">
            <div className="stat">
              <div className="stat-value  text-center text-primary">
                {data.noOfDepartments}
              </div>
              <div className="stat-title text-center ">DEPARTMENTS</div>
            </div>
          </div>
          <div className=" shadow bg-base-100">
            <div className="stat">
              <div className="stat-value text-secondary text-center">
                {data.noOfClassrooms}
              </div>
              <div className="stat-title text-center">CLASSROOMS</div>
              {/* <div className="stat-desc text-center">51/62</div> */}
            </div>
          </div>
          <div className="  shadow bg-base-100">
            <div className="stat">
              <div className="stat-value text-warning text-center">
                {data.noOfStudents}
              </div>
              <div className="stat-title text-center">STUDENTS</div>
              {/* <div className="stat-desc text-center">51/62</div> */}
            </div>
          </div>
          <div className="  shadow bg-base-100">
            <div className="stat">
              <div className="stat-value text-success text-center">
                {data.noOfTeachers}
              </div>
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
            className="col-span-1 btn-soft btn-accent btn"
            onClick={handleTrainMlModel}
            disabled={mlStatus === "running"}
          >
            {mlStatus === "running" ? "Training..." : "Train ML Model"}
          </button>

          <button
            className="col-span-1 btn-soft btn-primary btn"
            onClick={() => {
              document.getElementById("my_department_modal").showModal();
            }}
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

                    <button
                      type="button"
                      className="btn btn-neutral mt-4"
                      onClick={handleAddDepartment}
                    >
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

      {mlResult && (
        <div className="bg-base-100 mt-4 mx-2 rounded-xl p-3 text-xs">
          <p className="font-mono text-slate-500 mb-2">ML Training Result</p>
          <pre className="whitespace-pre-wrap break-words">
            {JSON.stringify(mlResult, null, 2)}
          </pre>
        </div>
      )}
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
                      {data?.departments?.map((department) => (
                        <option
                          key={department.departmentId}
                          value={department.departmentCode}
                        >
                          {department.departmentCode}
                        </option>
                      ))}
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
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5</option>
                      <option value="6">6</option>
                      <option value="7">7</option>
                      <option value="8">8</option>
                    </select>

                    <label className="label">Classroom</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Enter the classroom name"
                      name="classroom"
                      defaultValue=""
                    />

                    <button
                      type="button"
                      className="btn btn-neutral mt-4"
                      onClick={handleAddClassroom}
                    >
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
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5</option>
                      <option value="6">6</option>
                      <option value="7">7</option>
                      <option value="8">8</option>
                    </select>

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
                      {data?.departments?.map((department) => (
                        <option
                          key={department.departmentId}
                          value={department.departmentCode}
                        >
                          {department.departmentCode}
                        </option>
                      ))}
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

                    <button
                      type="button"
                      className="btn btn-neutral mt-4"
                      onClick={handleAddSubject}
                    >
                      Add Subject
                    </button>
                  </fieldset>
                </form>
              </div>
              <div className="modal-action">
                <form method="dialog">
                  {/* if there is a button in form, it will close the modal */}
                  <button
                    className="btn"
                    // onClick={subjectFormRef.current.reset()}
                  >
                    Close
                  </button>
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
        {data.departments.map((d, index) => (
          <React.Fragment key={index}>
            <div className="flex justify-between p-2">
              <div>
                <p className="font-bold">{d.departmentName}</p>
                <p className="text-xs text-slate-500">
                  {d.departmentCode} ,{d.noOfClasses} classes ,{d.noOfStudents}{" "}
                  students ,{d.noOfTeachers} teachers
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
        {data.classRooms.map((d, index) => (
          <React.Fragment key={index}>
            <div className="flex justify-between p-2">
              <div>
                <p className="font-bold">{d.classRoomName}</p>
                <p className="text-xs text-slate-500">
                  {d.departmentName} , Semester {d.sem} ,{d.noOfStudents}{" "}
                  students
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

      {/* Subjects */}
      <div className="bg-base-100 mt-6 mx-2 rounded-xl">
        <div className="flex justify-between p-2 mb-4">
          <p className="text-slate-500 font-mono font-semibold">Subjects</p>
        </div>

        {/* classrrom boxes iterate this div using loop*/}
        {data.subjects.map((d, index) => (
          <React.Fragment key={index}>
            <div className="flex justify-between p-2">
              <div>
                <p className="font-bold">{d.subjectNameAndCode}</p>
                <p className="text-xs text-slate-500">
                  {d.departmentNameAndCode} , Semester {d.semester} 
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
