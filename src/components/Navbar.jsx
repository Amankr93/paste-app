import React from 'react'
import {NavLink} from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='flex justify-center gap-5 sm:max-w-[600px] max-w-[400px] mx-auto  py-3 mb-2 px-3'>
      <NavLink to="/" className="text-purple-200">Home</NavLink>
      <NavLink to="/pastes" className="text-purple-200">Pastes</NavLink>
    </div>
  )
}

export default Navbar
