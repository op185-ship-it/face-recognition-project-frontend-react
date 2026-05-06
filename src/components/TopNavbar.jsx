import React from "react";
import { navItems } from "../cofigs/Navconfigs";
import { NavLink } from "react-router-dom";

function TopNavbar({role}) {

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

      <div className="avatar">
        <div className="w-12 rounded-full">
          <img src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp" />
        </div>
      </div>
    </div>
  );
}

export default TopNavbar;
