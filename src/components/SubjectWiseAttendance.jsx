import React from 'react'
import { useLoaderData } from 'react-router-dom'

function SubjectWiseAttendance() {

  const data = useLoaderData();


  const getColorClass = (percentage) => {
    if (percentage >= 75) return "success";
    if (percentage >= 50) return "warning";
    return "error";
  };

  return (
    <>
      <div className="px-4 py-4 font-mono mb-6">
        <h1 className="text-xl">SUBJECT-WISE ATTENDANCE</h1>
      </div>

      {data.map((subject, index) => {
        const color = getColorClass(subject.percentage);

        return (
          <div key={index} className="rounded-xl mx-2 p-2 bg-base-100 mb-4">

            {/* HEADER */}
            <div className="flex justify-between">
              <div>
                <p className="font-bold">{subject.subjectname}</p>
                <p className="text-xs text-slate-500">
                  {subject.subjectCode}
                </p>
              </div>

              {/* BADGE */}
              <div className={`badge badge-${color} text-xs`}>
                {subject.percentage}%
              </div>
            </div>

            {/* PROGRESS BAR */}
            <div className="pt-4">
              <progress
                className={`progress progress-${color} w-full`}
                value={subject.classesAttended}
                max={subject.classesHeld || 1}
              ></progress>

              <p className="text-xs text-slate-500">
                {subject.classesAttended} attended out of{" "}
                {subject.classesHeld} classes
              </p>

              <div className="divider m-0"></div>
            </div>
          </div>
        );
      })}
    </>
  )
}

export default SubjectWiseAttendance