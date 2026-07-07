import React from "react";
import { navItems } from "../cofigs/Navconfigs";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut } from "lucide-react";

function TopNavbar({role}) {

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const username = user?.name || "";
  const nameParts = username.split(" ").filter(Boolean);
  const initials =
    nameParts.length >= 2
      ? `${nameParts[0].charAt(0)} ${nameParts[1].charAt(0)}`
      : nameParts.length === 1
        ? `${nameParts[0].charAt(0)}`
        : "?";
  // console.log(name[1].charAt(0));
  

  const allowedItems = navItems.filter(
    item=>item.roles.includes(role)
  )

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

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
    <span className="text-xl font-normal">{initials}</span>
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

    <li>
      <button type="button" onClick={handleLogout} className="w-full">
        <div className="flex items-center justify-between w-full">
          <span>Logout</span>
          <LogOut className="w-4" />
        </div>
      </button>
    </li>
  </ul>
</div>
    </div>
  );
}

export default TopNavbar;
