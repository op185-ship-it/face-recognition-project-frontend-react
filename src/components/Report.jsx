import React, { useMemo, useState } from "react";
import { useLoaderData } from "react-router-dom";

function Report() {
  const reports = useLoaderData() || [];
  const [active, setActive] = useState(null); // { scheduleId, classRoomName, subjectName, subjectCode, students: [] }
  const [loadingId, setLoadingId] = useState(null);
  const [error, setError] = useState(null);

  const grouped = useMemo(() => {
    const map = new Map();
    reports.forEach((r) => {
      const key = r.classRoomName || "-";
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(r);
    });
    return Array.from(map.entries()).map(([classRoomName, items]) => ({
      classRoomName,
      items: items.sort((a, b) =>
        (a.subjectCode || "").localeCompare(b.subjectCode || ""),
      ),
    }));
  }, [reports]);

  async function openDetails(scheduleId, classRoomName, subjectName, subjectCode) {
    setError(null);
    setLoadingId(scheduleId);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/teachers/reports/${scheduleId}`,
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Failed to load report");
      setActive({
        scheduleId,
        classRoomName,
        subjectName,
        subjectCode,
        students: json || [],
      });
    } catch (e) {
      setError(e?.message || "Failed to load report");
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
        <h1 className="text-xl">CLASS WISE ATTENDANCE REPORT</h1>
      </div>

      {error && (
        <div className="mx-2 mb-3 alert alert-error">
          <span className="text-sm">{error}</span>
        </div>
      )}

      {grouped.length === 0 ? (
        <div className="mx-2 bg-base-100 rounded-xl p-4 text-sm text-slate-500">
          No reports yet.
        </div>
      ) : (
        grouped.map((g) => (
          <div key={g.classRoomName} className="bg-base-100 mt-3 mx-2 rounded-xl">
            <div className="flex justify-between p-2 mb-2">
              <p className="text-warning font-mono">{g.classRoomName}</p>
              <p className="text-xs text-slate-400 pr-2">{g.items.length} subjects</p>
            </div>

            {g.items.map((r) => (
              <React.Fragment key={r.scheduleId}>
                <div className="flex justify-between p-2">
                  <div>
                    <p className="font-bold">{r.subjectName}</p>
                    <p className="text-xs text-slate-500">
                      {r.subjectCode} · {r.classesDone} classes done
                    </p>
                  </div>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() =>
                      openDetails(
                        r.scheduleId,
                        r.classRoomName,
                        r.subjectName,
                        r.subjectCode,
                      )
                    }
                    disabled={loadingId === r.scheduleId}
                  >
                    {loadingId === r.scheduleId ? "Loading..." : "Details"}
                  </button>
                </div>
                <div className="divider m-0 px-2"></div>
              </React.Fragment>
            ))}
          </div>
        ))
      )}

      {active && (
        <dialog className="modal modal-open">
          <div className="modal-box max-w-3xl">
            <h3 className="font-bold text-lg">Report Details</h3>
            <p className="text-xs text-slate-500 mt-1">
              {active.subjectCode} · {active.subjectName} · {active.classRoomName}
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="table table-sm w-full">
                <thead>
                  <tr>
                    <th>Roll</th>
                    <th>Name</th>
                    <th>Attended</th>
                    <th>Held</th>
                    <th>%</th>
                  </tr>
                </thead>
                <tbody>
                  {active.students.map((s) => (
                    <tr key={s.rollNumber}>
                      <td>{s.rollNumber}</td>
                      <td>{s.studentName}</td>
                      <td>{s.classesAttended}</td>
                      <td>{s.classesHeld}</td>
                      <td>
                        <span
                          className={
                            s.percentage >= 75
                              ? "badge badge-success"
                              : s.percentage >= 50
                              ? "badge badge-warning"
                              : "badge badge-error"
                          }
                        >
                          {s.percentage}%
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

export default Report
