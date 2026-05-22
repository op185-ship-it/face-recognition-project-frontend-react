import { Plus } from "lucide-react";
import React, { useRef, useState } from "react";
import { useLoaderData } from "react-router-dom";

function AdminSchedule() {
  const data = useLoaderData();

  const scheduleFormRef = useRef(null);

  // data from management API (subjects, teachers, classrooms)
  const [managementData, setManagementData] = useState(null);
  const [teachersData,setTeachersData] = useState(null)

  const fetchManagementData = async () => {
    const res = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/admins/managements`,
    );
    const json = await res.json();
    setManagementData(json);
  };
  const fetchTeacherData = async () => {
    const res = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/teachers`,
    );
    const json = await res.json();
    setTeachersData(json);
  };

  const openScheduleModal = async () => {
    await fetchManagementData();
    await fetchTeacherData();
    document.getElementById("my_schedule_modal").showModal();
  };

  const handleAddSchedule = async () => {
    const form = scheduleFormRef.current;

    const payload = {
      subjectName: form.subjectName.value.split("(")[0].trim(),
      teacherName: form.teacherName.value,
      classRoomName: form.classRoomName.value,
      dayOfWeek: form.dayOfWeek.value,
      startTime: form.startTime.value,
      endTime: form.endTime.value,
    };

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/v2/schedules`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        },
      );

      if (!res.ok) {
        throw new Error("Failed to create schedule");
      }

      form.reset();
      document.getElementById("my_schedule_modal").close();

      // refresh page data (simple approach)
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("Error creating schedule");
    }
  };

  return (
    <>
      {/* for adding new schedules */}
      <div className="px-2 py-4 font-mono flex justify-between">
        <h1 className="text-2xl">Schedules</h1>
        <button
          className=" btn-soft btn-warning btn"
          // onClick={() => document.getElementById("my_schedule_modal").showModal()}
          onClick={openScheduleModal}
        >
          <Plus />
          New
        </button>
        <dialog id="my_schedule_modal" className="modal">
          <div className="modal-box border border-warning">
            <h3 className="font-bold text-lg">Create Schedule</h3>

            <form ref={scheduleFormRef} className="space-y-3 mt-4">
              {/* SUBJECT */}
              <label className="label">Subject</label>
              <select
                className="select select-bordered w-full"
                name="subjectName"
              >
                <option disabled selected>
                  Select subject
                </option>
                {managementData?.subjects?.map((s, i) => (
                  <option key={i} value={s.subjectNameAndCode}>
                    {s.subjectNameAndCode}
                  </option>
                ))}
              </select>

              {/* TEACHER */}
              <label className="label">Teacher</label>
              <select
                className="select select-bordered w-full"
                name="teacherName"
              >
                <option disabled selected>
                  Select teacher
                </option>
                {teachersData?.map((t, i) => (
                  <option key={i} value={t.name}>
                    {t.name}
                  </option>
                ))}
              </select>

              {/* CLASSROOM */}
              <label className="label">Classroom</label>
              <select
                className="select select-bordered w-full"
                name="classRoomName"
              >
                <option disabled selected>
                  Select classroom
                </option>
                {managementData?.classRooms?.map((c, i) => (
                  <option key={i} value={c.classRoomName}>
                    {c.classRoomName}
                  </option>
                ))}
              </select>

              {/* DAY */}
              <label className="label">Day</label>
              <select
                className="select select-bordered w-full"
                name="dayOfWeek"
              >
                <option disabled selected>
                  Select day
                </option>
                <option value="MONDAY">Monday</option>
                <option value="TUESDAY">Tuesday</option>
                <option value="WEDNESDAY">Wednesday</option>
                <option value="THURSDAY">Thursday</option>
                <option value="FRIDAY">Friday</option>
                <option value="SATURDAY">Saturday</option>
              </select>

              {/* TIME */}
              <label className="label">Start Time</label>
              <input
                type="time"
                name="startTime"
                className="input input-bordered w-full"
              />

              <label className="label">End Time</label>
              <input
                type="time"
                name="endTime"
                className="input input-bordered w-full"
              />

              {/* ACTIONS */}
              <div className="flex gap-2 mt-4">
                <button
                  type="button"
                  className="btn btn-warning w-full"
                  onClick={handleAddSchedule}
                >
                  Create
                </button>
              </div>
            </form>

            <div className="modal-action">
              <form method="dialog">
                <button className="btn">Close</button>
              </form>
            </div>
          </div>
        </dialog>
      </div>

      {/* department boxes iterate this div using loop*/}
      {data.map((item, index) => (
        <React.Fragment key={index}>
          <div className="bg-slate-800 rounded-xl flex justify-between p-4 m-2">
            <div>
              <p className="font-bold">{item.subjectName}</p>
              <p className="text-xs text-slate-500 font-bold">
                {item.subjectCode} · {item.classRoomName}
              </p>
              <p className="text-xs text-slate-400">
                {item.dayOfWeek} · {item.startTime} – {item.endTime}
              </p>
              <p className="text-xs text-slate-500">{item.teacherName}</p>
            </div>
            {/* <div className="badge badge-soft badge-success text-xs font-bold">PRESENT</div> */}
            {/* <button className="btn btn-soft btn-error">Remove</button> */}
          </div>
        </React.Fragment>
      ))}

      {/* upto this loop this mal */}
    </>
  );
}

export default AdminSchedule;
