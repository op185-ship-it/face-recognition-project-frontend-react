import React from 'react'
import { useLoaderData } from 'react-router-dom'

function AdminStudentpage() {

  const data = useLoaderData()
  return (
    <>
    <div className="px-2 py-4 font-mono">
        <h1 className="text-xl">STUDENTS</h1>
      </div>
       {data.map((item,index)=>(
            <React.Fragment key={index}>
                <div className="bg-slate-800 rounded-xl flex justify-between p-4 m-2">
                <div>
                <p className="font-bold text-white">{item.name}</p>
                <p className="text-xs text-white">{item.email}</p>
                <p className="text-xs text-white">{item.departmentName}</p>
                <p className="text-xs text-white">{item.Department} . Semester {item.semester}</p>
                {/* <p className="text-xs text-white"></p> */}
                {/* <p className="text-xs text-slate-500">Prof. Sharma</p> */}
                </div>
                {/* <div className="badge badge-soft badge-success text-xs font-bold">PRESENT</div> */}
                {/* <button className="btn btn-soft btn-error">Remove</button> */}
              </div> 
            </React.Fragment>
           )
           )}
    </>
  
  )
}

export default AdminStudentpage