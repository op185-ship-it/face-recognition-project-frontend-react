import React from 'react'
import { NavLink } from 'react-router-dom'
import { navItems } from '../cofigs/Navconfigs'
import { Icon } from 'lucide-react'

function BottomNavbar({role}) {

  const allowedItems = navItems.filter(item=>
    item.roles.includes(role)
  )

  return (
    <div className='bg-neutral h-16 md:h-28 flex justify-around'>
      
      {allowedItems.map(item=>{ 
        const Icon = item.icon
        return(<div className='m-auto text-base-content w-1/4'>
          <NavLink key={item.path} to={item.path}>
             <Icon className='m-auto text-primary'></Icon>
            <li className='list-none text-center'>{item.name}</li>   
          </NavLink>
        </div>) }
      )}

    </div>
  )
}

export default BottomNavbar