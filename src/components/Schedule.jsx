import React from "react";
import { useLoaderData } from "react-router-dom";

function Schedule() {

const formatTime = (time) =>
  new Date(`1970-01-01T${time}`).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

const data = useLoaderData()

const groupedSchedule = data.reduce((acc, item) => {
  if (!acc[item.dayOfWeek]) {
    acc[item.dayOfWeek] = [];
  }
  acc[item.dayOfWeek].push(item);
  return acc;
}, {});

  return (
     <>
    <div className="px-2 py-4 font-mono">
      <h1 className="text-2xl">WEEKLY SCHEDULE</h1>
    </div>

    {Object.keys(groupedSchedule).map((day) => (
      <div key={day} className="bg-base-100 mt-6 mx-2 rounded-xl">

        {/* DAY HEADER */}
        <div className="flex justify-between p-2 mb-2">
          <p className="text-warning font-mono">{day}</p>
        </div>

        {/* CLASSES OF THAT DAY */}
        {groupedSchedule[day].map((cls, index) => (
          <React.Fragment key={index}>
            <div className="flex justify-between p-2">
              <div>
                <p className="font-bold">{cls.subjectName}</p>
                <p className="text-xs text-slate-500">
                  {cls.subjectCode || "N/A"}
                </p>
                <p className="text-xs text-slate-500" >{cls.teacherName}</p>
              </div>

              <div className="badge-outline text-slate-400 text-xs font-mono">
                {formatTime(cls.startTime)} – {formatTime(cls.endTime)}
              </div>
            </div>

            <div className="divider m-0 px-2"></div>
          </React.Fragment>
        ))}
      </div>
    ))}
  </>
  );
}

export default Schedule;
