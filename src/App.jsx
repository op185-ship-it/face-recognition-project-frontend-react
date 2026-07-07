import { useMemo } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  redirect,
  Route,
  RouterProvider,
} from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import Home from "./components/Home";
import Schedule from "./components/Schedule";
import AttendanceHistory from "./components/AttendanceHistory";
import SubjectWiseAttendance from "./components/SubjectWiseAttendance";
import MyClasses from "./components/MyClasses";
import Session from "./components/Session";
import Report from "./components/Report";
import Manage from "./components/Manage";
import AdminSchedule from "./components/AdminSchedule";
import AdminTeacherpage from "./components/AdminTeacherpage";
import AdminStudentpage from "./components/AdminStudentpage";
import Login from "./components/Login";
import { useAuth } from "./context/AuthContext";
import PrivateRoute from "./components/PrivateRoute";
import RoleRedirect from "./components/RoleRedirect";
import CaptureFaces from "./components/CaptureFaces";

function App() {
  const { user } = useAuth();
  const userId = user?.userId;

  // console.log(user);
  

  const router = useMemo(
    () =>
      createBrowserRouter(
        createRoutesFromElements(
          <>
            <Route path="/login" element={<Login />} />
            {/* <Route path="/signup" element={<Signup />} /> */}
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <AppLayout />
                </PrivateRoute>
              }
            >
              <Route index element={<RoleRedirect />} />
              {/* for students */}
              <Route
                path="students"
                element={<Home />}
                loader={async () => {
                  if (!userId) {
                    throw redirect("/login");
                  }

                  const res = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/studentHomePage/${userId}`,
                  );
                  return res.json();
                }}
              />

              <Route 
              path="students/schedules" 
              element={<Schedule />} 
              loader={async () => {
                  if (!userId) {
                    throw redirect("/login");
                  }

                  const res = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/schedules/${userId}`,
                  );
                  return res.json();
                }}
              />
              <Route
                path="students/attendance-history"
                element={<AttendanceHistory />}
                loader={async () => {
                  if (!userId) {
                    throw redirect("/login");
                  }

                  const res = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/student-session-history/${userId}`,
                  );
                  return res.json();
                }}
              />
              <Route
                path="students/attendance-by-subject"
                element={<SubjectWiseAttendance />}
                loader={async () => {
                  if (!userId) {
                    throw redirect("/login");
                  }

                  const res = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/student-subject-wise-attendace/${userId}`,
                  );
                  return res.json();
                }}
              />

              <Route
              path="students/capture-faces"
              element={<CaptureFaces/>}
              loader={async ()=>{
                if(!userId){
                  throw redirect("/login")
                }
                console.log(userId);
                
                const res = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/students/info-for-image-store/${userId}`,
                );

                return res.json();
              }}
              />

              {/* for teachers */}
              <Route 
              path="teachers" 
              element={<MyClasses />} 
              loader={async ()=>{
                if(!userId){
                  throw redirect("/login")
                }
                const response = await fetch(
                  `${import.meta.env.VITE_API_BASE_URL}/teachers/${userId}/schedules`,
                );
                // console.log(response.json());
                
                return response.json();
              }}

              />
              <Route
                path="teachers/sessions"
                element={<Session />}
                loader={async () => {
                  if (!userId) {
                    throw redirect("/login");
                  }
                  const res = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/teachers/${userId}/sessions`,
                  );
                  return res.json();
                }}
              />
              <Route
                path="teachers/reports"
                element={<Report />}
                loader={async () => {
                  if (!userId) {
                    throw redirect("/login");
                  }
                  const res = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/teachers/${userId}/reports`,
                  );
                  return res.json();
                }}
              />

              {/* for admins */}
              <Route path="/admin/managements" 
              element={<Manage />} 
              loader={async ()=>{
                if(!userId){
                  throw redirect("/login")
                }
                const response = await fetch(
                  `${import.meta.env.VITE_API_BASE_URL}/admins/managements`,
                );
                return response.json();
              }}
              />
              <Route 
              path="/admin/schedules" 
              element={<AdminSchedule />} 
              loader={async ()=>{
                if(!userId){
                  throw redirect("/login")
                }
                const response = await fetch(
                  `${import.meta.env.VITE_API_BASE_URL}/schedules`,
                );
                return response.json();
              }}
              
              />
              
              <Route 
              path="/admin/teachers" 
              element={<AdminTeacherpage />}
              loader={async ()=>{
                if(!userId){
                  throw redirect("/login")
                }
                const response = await fetch(
                  `${import.meta.env.VITE_API_BASE_URL}/teachers`,
                );
                return response.json();
              }} 
              
              />
              <Route 
              path="/admin/students" 
              element={<AdminStudentpage />} 
              loader={async ()=>{
                if(!userId){
                  throw redirect("/login")
                }
                const response = await fetch(
                  `${import.meta.env.VITE_API_BASE_URL}/students`,
                );
                return response.json();
              }}

              />
            </Route>
          </>,
        ),
      ),
    [userId],
  );

  return (
    <RouterProvider router={router} />
  );
}

export default App;
