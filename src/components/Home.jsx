import React from "react";
import LiveClock from "./Liveclock";
import { useLoaderData } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {

  const today = new Date();

  const weekday = today.toLocaleDateString('en-US',{
    weekday: "long"
  })

const formatTime = (time) =>
  new Date(`1970-01-01T${time}`).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });  
const {user} = useAuth()
const data = useLoaderData();

  console.log(data);

  
  return (
    <>
      <div className="px-2 py-4 font-mono">
        <h1 className="text-2xl">Welcome, {user.name}</h1>
        <p className="text-xs">{data.classRoomName} ·Roll Number #{data.rollNumber}</p>
      </div>
      {/* //ATTENDANCE STATS */}
      <div className="mx-2">
      <div className="flex gap-1">
        <div className="w-1/3 shadow bg-base-100">
          <div className="stat">
            <div className="stat-value text-success text-center">
              {Math.round((data.ClassesAttended / data.classesHeld) * 100)}%
            </div>
            <div className="stat-title text-center">OVERALL</div>
            <div className="stat-desc text-center">{data.ClassesAttended}/{data.classesHeld}</div>
          </div>
        </div>
        <div className="w-1/3  shadow bg-base-100">
          <div className="stat">
            <div className="stat-value text-info text-center">{data.classesHeld}</div>
            <div className="stat-title text-center">CLASSES</div>
            {/* <div className="stat-desc text-center">51/62</div> */}
          </div>
        </div>
        <div className="w-1/3  shadow bg-base-100">
          <div className="stat">
            <div className="stat-value text-success text-center">{data.ClassesAttended}</div>
            <div className="stat-title text-center">ATTENDED</div>
            {/* <div className="stat-desc text-center">51/62</div> */}
          </div>
        </div>
      </div>
      </div>


      {/* TODAYS CLASS  */}
      <div className="bg-base-100 mt-6 mx-2 rounded-xl">
        <div className="flex justify-between p-2 mb-4">
          <p className="text-slate-500 font-mono">Today's Classes</p>
          <div className="badge badge-neutral text-slate-500">{weekday}</div>
        </div>

        {/* day routine boxes iterate this div using loop*/}
        { data.todaysClasses.map((cls, index) => {
          console.log(cls);
        
          return(
  <React.Fragment key={index}>
    <div className="flex justify-between p-2">
      <div>
        <p className="text-xs md:text-xm font-bold">{cls.subjectName}</p>
        <p className="text-xs text-slate-500">{cls.subjectCode}</p>
      </div>

      <div className="badge badge-md badge-outline badge-warning text-xs">
        {formatTime(cls.startTime)} – {formatTime(cls.endTime)}
      </div>
    </div>

    <div className="divider m-0 px-2"></div>
  </React.Fragment>
          )
})}
        {/* upto this loop this mal */}
      </div>

       {/* Recent Sessions */}
      <div className="bg-base-100 mt-6 mx-2 rounded-xl">
        <div className="flex justify-between p-2 mb-4">
          <p className="text-slate-500 font-mono">Recent Sessions</p>
        </div>

        {/* recent classes boxes iterate this div using loop*/}
{data.recentSessions.map((session, index) => (
  <React.Fragment key={index}>
    <div className="flex justify-between p-2">
      <div>
        <p className="font-bold">{session.subjectName}</p>
        <p className="text-xs text-slate-500">
          {session.dateOfSession}
        </p>
      </div>

      <div className={`badge badge-soft text-xs font-bold
        ${
    session.attendanceStatus === "PRESENT"
      ? "badge-soft badge-success"
      : session.attendanceStatus === "ABSENT"
      ? "badge-soft badge-error"
      : "badge-soft badge-warning"}`}>
        {session.attendanceStatus}
      </div>
    </div>

    <div className="divider m-0 px-2"></div>
  </React.Fragment>
))}
        {/* upto this loop this mal */}
      </div>


    </>
  );
}

export default Home;
