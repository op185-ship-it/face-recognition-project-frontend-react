import React, { useMemo, useState } from "react";
import { useLoaderData } from "react-router-dom";

function Session() {
  const sessions = useLoaderData() || [];
  const [active, setActive] = useState(null); // TeacherAttendanceResponseDto
  const [loadingId, setLoadingId] = useState(null);
  const [error, setError] = useState(null);

  const grouped = useMemo(() => {
    const map = new Map();
    sessions.forEach((s) => {
      const key = `${s.classRoomName || "-"}|${s.subjectCode || "-"}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(s);
    });
    return Array.from(map.entries()).map(([key, items]) => ({
      key,
      title: key.replace("|", " · "),
      items,
    }));
  }, [sessions]);

  async function openDetails(sessionId) {
    setError(null);
    setLoadingId(sessionId);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/teachers/sessions/${sessionId}`,
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Failed to load details");
      setActive(json);
    } catch (e) {
      setError(e?.message || "Failed to load details");
    } finally {
      setLoadingId(null);
    }
  }

  function closeDetails() {
    setActive(null);
  }

  return (
    <>
      <div className="px-2 py-4 font-mono">
        <h1 className="text-xl">PAST SESSIONS</h1>
      </div>

      {error && (
        <div className="mx-2 mb-3 alert alert-error">
          <span className="text-sm">{error}</span>
        </div>
      )}

      {grouped.length === 0 ? (
        <div className="mx-2 bg-base-100 rounded-xl p-4 text-sm text-slate-500">
          No sessions yet.
        </div>
      ) : (
        grouped.map((g) => (
          <div key={g.key} className="bg-base-100 mt-3 mx-2 rounded-xl">
            <div className="flex justify-between p-2 mb-1">
              <p className="text-slate-500 font-mono">{g.title}</p>
              <p className="text-xs text-slate-400 pr-2">
                {g.items.length} sessions
              </p>
            </div>

            {g.items.map((s) => (
              <React.Fragment key={s.sessionId}>
                <div className="flex justify-between p-2">
                  <div>
                    <p className="font-bold">
                      {s.subjectCode} · {s.classRoomName}
                    </p>
                    <p className="text-xs text-slate-500">
                      {s.dateOfSession} · {s.sessionStatus}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs">
                      <span className="text-success">
                        {s.presentCount} present{" "}
                      </span>
                      ·{" "}
                      <span className="text-error">{s.absentCount} absent</span>
                    </p>
                    <button
                      onClick={() => openDetails(s.sessionId)}
                      className="btn btn-outline btn-info btn-sm mt-2"
                      disabled={loadingId === s.sessionId}
                    >
                      {loadingId === s.sessionId ? "Loading..." : "Details"}
                    </button>
                  </div>
                </div>
                <div className="divider m-0 px-2"></div>
              </React.Fragment>
            ))}
          </div>
        ))
      )}

      {active && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-2xl">
            <h3 className="font-bold text-lg">Session Details</h3>
            <p className="text-xs text-slate-500 mt-1">
              {active.subjectNameAndCode} · {active.clasRoomName} ·{" "}
              {active.dateOfLecture}
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="table table-sm w-full">
                <thead>
                  <tr>
                    <th>Roll</th>
                    <th>Name</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(active.attendanceResult || []).map((r) => (
                    <tr key={r.rollNumber}>
                      <td>{r.rollNumber}</td>
                      <td>{r.studentName}</td>
                      <td>
                        <span
                          className={
                            r.status === "PRESENT"
                              ? "badge badge-success"
                              : "badge badge-error"
                          }
                        >
                          {r.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="modal-action">
              <button className="btn" onClick={closeDetails}>
                Close
              </button>
            </div>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button onClick={closeDetails}>close</button>
          </form>
        </dialog>
      )}
    </>
  );
}

export default Session
