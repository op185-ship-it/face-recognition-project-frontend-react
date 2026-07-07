import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useLoaderData } from "react-router-dom";

const ACTIVE_CLASS_STORAGE_PREFIX = "classtrack_teacher_active_class";

function loadActiveClassState(userId) {
  if (!userId) return {};

  try {
    const raw = localStorage.getItem(`${ACTIVE_CLASS_STORAGE_PREFIX}_${userId}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function MyClasses() {
  const { user } = useAuth();
  const data = useLoaderData(); // schedules
  const storedActiveClass = loadActiveClassState(user?.userId);

  const [activeClassId, setActiveClassId] = useState(
    storedActiveClass.activeClassId || null
  );
  const [activeSessionId, setActiveSessionId] = useState(
    storedActiveClass.activeSessionId || null
  );
  const [time, setTime] = useState(storedActiveClass.time || null);

  const [students, setStudents] = useState([]);

  const [activeMode, setActiveMode] = useState(
    storedActiveClass.activeMode || null
  ); // photo | manual | null
  const [images, setImages] = useState([]);
  const [attendance, setAttendance] = useState(
    storedActiveClass.attendance || {}
  );
  const [submitStatus, setSubmitStatus] = useState(null); // null | "submitting" | "success" | "error"
  const [submitResult, setSubmitResult] = useState(null);
  const [esp32Url, setEsp32Url] = useState(
    import.meta.env.VITE_ESP32_CAM_URL ||
      `${import.meta.env.VITE_API_BASE_URL}/esp32/capture`
  );

  const activeClass = data?.find(
    (item) => item.scheduleId === activeClassId
  );

  useEffect(() => {
    if (!user?.userId) return;

    const storageKey = `${ACTIVE_CLASS_STORAGE_PREFIX}_${user.userId}`;

    try {
      if (!activeClassId) {
        localStorage.removeItem(storageKey);
        return;
      }

      localStorage.setItem(
        storageKey,
        JSON.stringify({
          activeClassId,
          activeSessionId,
          time,
          activeMode,
          attendance,
        })
      );
    } catch {
      // ignore storage failures (private mode, quota, etc.)
    }
  }, [
    user?.userId,
    activeClassId,
    activeSessionId,
    time,
    activeMode,
    attendance,
  ]);

  // ---------------------------
  // FETCH STUDENTS WHEN CLASS STARTS
  // ---------------------------
  useEffect(() => {
    if (!activeClassId) return;

    const classRoomName = activeClass?.classRoomName;
    if (!classRoomName) return;

    fetch(
      `${import.meta.env.VITE_API_BASE_URL}/classrooms/${classRoomName}/students`
    )
      .then((res) => res.json())
      .then((studentsData) => {
        setStudents(studentsData);

        setAttendance((prev) => {
          const next = {};
          studentsData.forEach((s) => {
            next[s.userId] = prev[s.userId] || false;
          });
          return next;
        });
      });
  }, [activeClassId, activeClass]);

  // ---------------------------
  // START CLASS
  // ---------------------------
  async function handleStartClass(scheduleId) {
    setSubmitStatus(null);
    setSubmitResult(null);
    setActiveMode(null);
    setImages([]);

    setActiveClassId(scheduleId);
    setTime(new Date().toLocaleTimeString("en-US"));

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/attendance/sessions/${scheduleId}`,
        { method: "POST" }
      );
      if (!res.ok) throw new Error("Failed to start class");
      const json = await res.json();
      setActiveSessionId(json.sessionId);
    } catch (e) {
      setSubmitStatus("error");
      setSubmitResult({ error: e?.message || "Failed to start class" });
      setActiveSessionId(null);
    }
  }

  // ---------------------------
  // END CLASS
  // ---------------------------
  function handleEndClass() {
    setActiveClassId(null);
    setActiveSessionId(null);
    setActiveMode(null);
    setImages([]);
    setStudents([]);
    setAttendance({});
    setTime(null);
    setSubmitStatus(null);
    setSubmitResult(null);
  }

  // ---------------------------
  // IMAGE HANDLING
  // ---------------------------
  function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setImages((prev) => [...prev, { url, file }]);

    e.target.value = "";
  }

  function removeImage(index) {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  async function fetchFromEsp32Cam() {
    if (!esp32Url) return;

    try {
      setSubmitStatus("submitting");
      const res = await fetch(esp32Url, { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to fetch image from ESP32-CAM");
      const blob = await res.blob();
      const file = new File([blob], `esp32-${Date.now()}.jpg`, {
        type: blob.type || "image/jpeg",
      });

      const url = URL.createObjectURL(file);
      setImages((prev) => [...prev, { url, file }]);
      setActiveMode("photo");
      setSubmitStatus(null);
    } catch (e) {
      setSubmitStatus("error");
      setSubmitResult({ error: e?.message || "ESP32 fetch failed" });
    }
  }

  // ---------------------------
  // ATTENDANCE TOGGLE
  // ---------------------------
  function toggleAttendance(userId) {
    setAttendance((prev) => ({
      ...prev,
      [userId]: !prev[userId],
    }));
  }

  // ---------------------------
  // SUBMIT ATTENDANCE
  // ---------------------------
  async function submitManualAttendance() {
    if (!activeSessionId) return;
    if (!students?.length) return;

    const report = {};
    students.forEach((s) => {
      report[s.rollNumber] = attendance[s.userId] ? "PRESENT" : "ABSENT";
    });

    setSubmitStatus("submitting");
    setSubmitResult(null);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/attendance/teachers/attendance`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId: activeSessionId,
            attendanceReport: report,
          }),
        }
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Failed to save attendance");
      setSubmitStatus("success");
      setSubmitResult(json);
    } catch (e) {
      setSubmitStatus("error");
      setSubmitResult({ error: e?.message || "Failed to save attendance" });
    }
  }

  async function submitPhotoAttendance() {
    if (!activeSessionId) return;
    if (!images.length) return;

    const fd = new FormData();
    fd.append("groupPhoto", images[0].file);

    setSubmitStatus("submitting");
    setSubmitResult(null);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/sessions/${activeSessionId}/process-attendance`,
        { method: "POST", body: fd }
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Failed to process photo");
      setSubmitStatus("success");
      setSubmitResult(json);
    } catch (e) {
      setSubmitStatus("error");
      setSubmitResult({ error: e?.message || "Failed to process photo" });
    }
  }

  // ---------------------------
  // UI
  // ---------------------------
  return (
    <>
      <div className="px-2 py-4 font-mono mb-6">
        <h1 className="text-xl pl-2">MY CLASSES</h1>
      </div>

      {/* ================= LIVE CLASS ================= */}
      {activeClassId && activeClass && (
        <div className="badge-soft badge-success border-success border rounded-xl mx-2 p-3 mb-3">

          <div className="flex justify-between">
            <div>
              <h1 className="text-slate-100">
                {activeClass.subjectName}
              </h1>
              <p className="text-slate-500 text-xs">
                {activeClass.classRoomName} · Started at {time}
              </p>
              {activeSessionId && (
                <p className="text-slate-500 text-xs">Session: {activeSessionId}</p>
              )}
            </div>

            <button
              onClick={handleEndClass}
              className="btn btn-outline btn-error"
            >
              End Class
            </button>
          </div>

          {/* MODE BUTTONS */}
          <div className="flex gap-3 mt-4">
            <button
              onClick={() => setActiveMode("photo")}
              disabled={activeMode === "manual"}
              className={`h-12 w-1/2 rounded-xl
                ${activeMode === "manual"
                  ? "bg-base-300 opacity-50"
                  : "bg-primary text-black"}`}
            >
              Photo
            </button>

            <button
              onClick={() => setActiveMode("manual")}
              disabled={activeMode === "photo"}
              className={`h-12 w-1/2 rounded-xl
                ${activeMode === "photo"
                  ? "bg-base-300 opacity-50"
                  : "bg-secondary text-black"}`}
            >
              Manual
            </button>
          </div>

          {/* PHOTO MODE */}
          {activeMode === "photo" && (
            <div className="mt-4 flex flex-col gap-3">
              <input
                id="deviceImgInput"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />

              <div className="bg-base-200 rounded-xl p-3 flex flex-col gap-3">
                <div className="flex gap-2">
                  <label
                    htmlFor="deviceImgInput"
                    className="btn btn-sm btn-secondary w-1/2"
                  >
                    Upload Image
                  </label>

                  <button
                    className="btn btn-sm btn-primary w-1/2"
                    onClick={fetchFromEsp32Cam}
                    disabled={!esp32Url || submitStatus === "submitting"}
                  >
                    ESP32-CAM Image
                  </button>
                </div>

                <div>
                  <p className="text-xs text-slate-400 mb-2">ESP32-CAM capture URL</p>
                  <input
                    className="input input-sm input-bordered w-full"
                    value={esp32Url}
                    onChange={(e) => setEsp32Url(e.target.value)}
                    placeholder="http://<esp32-ip>/capture"
                  />
                </div>
              </div>

              {images.map((img, index) => (
                <div key={index} className="relative">
                  <img
                    src={img.url}
                    className="rounded-xl w-full max-h-52 object-cover"
                  />
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 btn btn-xs btn-error"
                  >
                    ✕
                  </button>
                </div>
              ))}

              <button
                className="btn btn-success"
                onClick={submitPhotoAttendance}
                disabled={!activeSessionId || images.length === 0 || submitStatus === "submitting"}
              >
                {submitStatus === "submitting" ? "Processing..." : "Submit Photo Attendance"}
              </button>
            </div>
          )}

          {/* MANUAL MODE */}
          {activeMode === "manual" && (
            <div className="mt-4 flex flex-col gap-3">
              <div className="overflow-x-auto">
                <table className="table table-sm w-full">
                  <thead>
                    <tr>
                      <th>Roll</th>
                      <th>Name</th>
                      <th>Present</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((s) => (
                      <tr key={s.userId}>
                        <td>{s.rollNumber}</td>
                        <td>{s.name}</td>
                        <td>
                          <input
                            type="checkbox"
                            className="checkbox checkbox-success"
                            checked={attendance[s.userId] || false}
                            onChange={() => toggleAttendance(s.userId)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <button
                className="btn btn-success"
                onClick={submitManualAttendance}
                disabled={!activeSessionId || submitStatus === "submitting"}
              >
                {submitStatus === "submitting" ? "Saving..." : "Submit Manual Attendance"}
              </button>
            </div>
          )}

          {submitResult && (
            <div className="mt-4 bg-base-200 rounded-xl p-3 text-xs">
              <pre className="whitespace-pre-wrap break-words">
                {JSON.stringify(submitResult, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}

      {/* ================= CLASS LIST ================= */}
      {data?.map((item) => (
        <div key={item.scheduleId} className="bg-base-100 rounded-xl mx-2 p-2">
          <div className="flex justify-between p-2">
            <div>
              <p className="font-bold">{item.subjectName}</p>
              <p className="text-xs text-slate-500">
                {item.subjectCode} · {item.classRoomName}
              </p>
              <p className="text-xs text-slate-500">
                {item.dayOfWeek} · {item.startTime} – {item.endTime}
              </p>
            </div>

            {activeClassId === item.scheduleId ? (
              <span className="badge badge-success">Active</span>
            ) : (
              <button
                onClick={() => handleStartClass(item.scheduleId)}
                disabled={activeClassId !== null}
                className="btn btn-soft btn-success"
              >
                Start Class
              </button>
            )}
          </div>

          <div className="divider m-0 px-2"></div>
        </div>
      ))}
    </>
  );
}

export default MyClasses;
