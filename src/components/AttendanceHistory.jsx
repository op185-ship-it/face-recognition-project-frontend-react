import React from 'react'
import { useLoaderData } from 'react-router-dom'

function AttendanceHistory() {

const formatDate = (date) =>
  new Date(date).toLocaleDateString();
  
  const data = useLoaderData()

  return (
     <>
    <div className="px-2 py-4 font-mono mb-6">
      <h1 className="text-xl pl-2">ATTENDANCE HISTORY</h1>
    </div>

    <div className="bg-base-100 rounded-xl mx-2 p-2">
      {data.map((session, index) => (
        <React.Fragment key={index}>
          <div className="flex justify-between p-2">
            <div>
              <p className="font-bold">{session.subjectName}</p>
              <p className="text-xs text-slate-500">
                {formatDate(session.dateOfSession)}
              </p>
            </div>

            <div
              className={`badge text-xs font-bold ${
                session.attendanceStatus === "PRESENT"
                  ? "badge-soft badge-success"
                  : "badge-soft badge-error"
              }`}
            >
              {session.attendanceStatus}
            </div>
          </div>

          <div className="divider m-0 px-2"></div>
        </React.Fragment>
      ))}
    </div>
  </>
  )
}

export default AttendanceHistory