import React from "react";
import { navItems } from "../cofigs/Navconfigs";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut } from "lucide-react";
import CaptureFaces from "./CaptureFaces";

function TopNavbar({role}) {

  const {user,setUser} = useAuth()

  const username = user?.name
  const name = username.split(" ")
  // console.log(name[1].charAt(0));
  

  const allowedItems = navItems.filter(
    item=>item.roles.includes(role)
  )

  return (
    <div className="text-lg bold flex justify-between p-4">
      <h1 className="my-auto text-info font-sans text-2xl">ClassTrack</h1>

      <div className="hidden md:flex my-auto justify-around">
        {allowedItems.map(item=>{ 
                const Icon = item.icon
                return(<div className='m-auto text-'>
                  <NavLink className={"flex p-3"} key={item.path} to={item.path}>
                     <Icon className='m-auto mr-2'></Icon>
                    <li className='list-none'>{item.name}</li>   
                  </NavLink>
                </div>) }
              )}
        
      </div>

      <div className="dropdown dropdown-end">
  <div tabIndex={0} role="button" className="avatar avatar-online avatar-placeholder">
     <div className="bg-base-200 text-neutral-content w-12 md:w-16 rounded-full">
    <span className="text-xl font-normal">{name[0].charAt(0)} {name[1].charAt(0)}</span>
  </div>
  </div>
  <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <NavLink key={"/students/capture-faces"} to={"/students/capture-faces"}>
    <li>
      <div className="flex">
      Upload Images
      <div aria-label="warning" className="status status-success"></div>
      </div>
      </li>
    </NavLink>

      <NavLink>
    <li><div>
      Logout
      <LogOut className="w-4" />
    </div>
    </li>
      </NavLink>
  </ul>
</div>
    </div>
  );
}

export default TopNavbar;
