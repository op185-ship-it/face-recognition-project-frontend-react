import React from 'react'
import TopNavbar from '../components/TopNavbar'
import BottomNavbar from '../components/BottomNavbar'
import { Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function AppLayout() {
  const { user } = useAuth();
  return (
    <div className="flex flex-col h-screen">

      {/* Top Navbar (mobile + desktop) */}
      <div className=" ">
        <TopNavbar role={user?.role} />
      </div>

      {/* Content */}
      <div className=" bg-base-300 flex-1 overflow-auto">
        <Outlet />
      </div>

      {/* Bottom Navbar (mobile only) */}
      <div className="border-t md:hidden">
        <BottomNavbar role={user?.role} />
      </div>

    </div>
  )
}

export default AppLayout
