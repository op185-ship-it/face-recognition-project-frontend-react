import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLoaderData } from "react-router-dom";

// dummy students data — replace with API call later
const STUDENTS = [
  { id: 1, roll: "8ECE001", name: "Aarav Sharma" },
  { id: 2, roll: "8ECE002", name: "Priya Mehta" },
  { id: 3, roll: "8ECE003", name: "Rohan Das" },
  { id: 4, roll: "8ECE004", name: "Sneha Patel" },
  { id: 5, roll: "8ECE005", name: "Karan Singh" },
];

// const data = useAuth()
//
// console.log(data);

function MyClasses() {
  const { user } = useAuth();
  const userId = user?.userId;

  const data = useLoaderData();

  console.log(data);

  const [activeClassId, setActiveClassId] = useState(null);
  const [time, setTime] = useState(null);

  // image mode state
  const [images, setImages] = useState([]); // list of { url, file } objects
  const [activeMode, setActiveMode] = useState(null); // "photo" | "manual" | null

  // manual mode state — all start as absent (false)
  const [attendance, setAttendance] = useState(
    Object.fromEntries(STUDENTS.map((s) => [s.id, false])),
  );

  // ── handlers ──

  function handleStartClass(scheduleId) {
    setActiveClassId(scheduleId);
    setTime(new Date().toLocaleTimeString("en-US"));
  }

  function handleEndClass() {
    // TODO: send to your Spring Boot API
    if (activeMode === "photo") {
      console.log(
        "Sending photos:",
        images.map((i) => i.file),
      );
    } else if (activeMode === "manual") {
      console.log("Sending attendance:", attendance);
    }
    // reset everything
    setActiveClassId(null);
    setImages([]);
    setAttendance(Object.fromEntries(STUDENTS.map((s) => [s.id, false])));
    setActiveMode(null);
    setTime(null);
  }

  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImages((prev) => [...prev, { url, file }]); // append, don't replace
    e.target.value = ""; // reset input so same file can be picked again
  }

  function removeImage(index) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  function toggleAttendance(studentId) {
    setAttendance((prev) => ({ ...prev, [studentId]: !prev[studentId] }));
  }

  function handleCancelMode() {
    setActiveMode(null);
    setImages([]);
    setAttendance(Object.fromEntries(STUDENTS.map((s) => [s.id, false])));
  }

  return (
    <>
      <div className="px-2 py-4 font-mono mb-6">
        <h1 className="text-xl pl-2">MY CLASSES</h1>
      </div>

      {/* ── LIVE SESSION CARD ── */}
      {activeClassId && (
        <div className="badge-soft badge-success border-success border rounded-xl mx-2 p-3 mb-3">
          {/* header */}
          <div className="flex">
            <div
              aria-label="success"
              className="status status-success mt-2 mr-1"
            ></div>
            <p>Live Session</p>
          </div>

          {/* class info + end button */}
          <div className="flex justify-around mt-2">
            <div>
              {data
                .filter((item) => item.scheduleId === activeClassId)
                .map((item) => (
                  <div key={item.scheduleId}>
                    <h1 className="text-slate-100">{item.subjectName}</h1>

                    <p className="text-slate-500 text-xs">
                      {item.classRoomName} · Started at {time}
                    </p>
                  </div>
                ))}
            </div>
            <button
              onClick={handleEndClass}
              className="btn btn-outline btn-error"
            >
              End Class
            </button>
          </div>

          {/* ── mode buttons — disabled if other mode is active ── */}
          <div className="flex gap-3 mt-4">
            <input
              id="classImageInput"
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              onChange={handleFileChange}
              disabled={activeMode === "manual"}
            />

            {/* photo button */}
            <label
              htmlFor={activeMode === "manual" ? "" : "classImageInput"}
              onClick={() => activeMode === null && setActiveMode("photo")}
              className={`h-12 w-1/2 rounded-xl cursor-pointer flex items-center justify-center
                ${
                  activeMode === "manual"
                    ? "bg-base-300 text-slate-500 cursor-not-allowed opacity-50"
                    : "bg-primary text-slate-900"
                }`}
            >
              Choose / Take Photo
            </label>

            {/* manual button */}
            <button
              onClick={() => activeMode === null && setActiveMode("manual")}
              disabled={activeMode === "photo"}
              className={`h-12 w-1/2 rounded-xl
                ${
                  activeMode === "photo"
                    ? "bg-base-300 text-slate-500 cursor-not-allowed opacity-50"
                    : "bg-secondary text-slate-900"
                }`}
            >
              Mark Manually
            </button>
          </div>

          {/* ── PHOTO MODE — image previews ── */}
          {activeMode === "photo" && (
            <div className="mt-4 flex flex-col gap-3">
              {/* all captured images stacked */}
              {images.map((img, index) => (
                <div key={item.scheduleId} className="relative">
                  <img
                    src={img.url}
                    alt={`capture ${index + 1}`}
                    className="rounded-xl w-full max-h-52 object-cover"
                  />
                  {/* remove button on top right of image */}
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 btn btn-xs btn-error btn-circle"
                  >
                    ✕
                  </button>
                  <p className="text-xs text-slate-500 mt-1 text-center">
                    Photo {index + 1}
                  </p>
                </div>
              ))}

              {/* action buttons */}
              <div className="flex gap-2 mt-2">
                <button
                  onClick={handleCancelMode}
                  className="btn btn-ghost btn-sm flex-1"
                >
                  Cancel
                </button>
                {images.length > 0 && (
                  <button
                    onClick={() =>
                      console.log(
                        "Sending all photos:",
                        images.map((i) => i.file),
                      )
                    }
                    className="btn btn-success btn-sm flex-1"
                  >
                    Send {images.length} Photo{images.length > 1 ? "s" : ""}
                  </button>
                )}
              </div>
            </div>
          )}

          {/* ── MANUAL MODE — students table ── */}
          {activeMode === "manual" && (
            <div className="mt-4">
              <div className="overflow-x-auto rounded-xl">
                <table className="table table-sm w-full">
                  <thead>
                    <tr>
                      <th>Roll</th>
                      <th>Name</th>
                      <th>Present</th>
                    </tr>
                  </thead>
                  <tbody>
                    {STUDENTS.map((student) => (
                      <tr key={student.id}>
                        <td className="text-xs text-slate-400">
                          {student.roll}
                        </td>
                        <td>{student.name}</td>
                        <td>
                          <input
                            type="checkbox"
                            className="checkbox checkbox-success checkbox-sm"
                            checked={attendance[student.id]}
                            onChange={() => toggleAttendance(student.id)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                onClick={handleCancelMode}
                className="btn btn-ghost btn-sm mt-3 w-full"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      )}

      {/* ── CLASS CARD — always visible ── */}
      {data.map((item, index) => (
        <React.Fragment key={data.scheduleId}>
          <div className="bg-base-100 rounded-xl mx-2 p-2">
            <div className="flex justify-between p-2">
              <div>
                <p className="font-bold">{item.subjectName}</p>
                <p className="text-xs text-slate-500 pt-4">
                  {item.subjectCode} · {item.classRoomName}
                </p>
                <p className="text-xs text-slate-500">
                  {item.dayOfWeek} · {item.startTime} – {item.endTime}
                </p>
              </div>
              {activeClassId === item.scheduleId ? (
                <span className="badge badge-outline badge-success mt-5">
                  Active
                </span>
              ) : (
                <button
                  onClick={() => handleStartClass(item.scheduleId)}
                  className="btn btn-soft btn-success mt-5"
                  disabled={activeClassId !== null}
                >
                  Start Class
                </button>
              )}
            </div>
            <div className="divider m-0 px-2"></div>
          </div>
        </React.Fragment>
      ))}
    </>
  );
}

export default MyClasses;
