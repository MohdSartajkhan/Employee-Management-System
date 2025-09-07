import React from 'react'
import { getLocalStorage } from '../../utils/localStorage'




const {employees} = getLocalStorage()
const employee = employees[1];  // Replacewith appropriate logic to get the current employee

const HeaderAdmin = () => {

  const logOutUser = () => {
    localStorage.setItem('loggedInUser','')
    window.location.reload()
  }

  return (
    <div className='flex text-1.4xl text-white items-end justify-between '>
      <h1 className='text-cyan-200 animate-bounce ' >Hello !<br /> <span className='text-2xl text-amber-200'>Admin </span></h1>
      <button onClick={logOutUser} className='bg-red-700 font-bold text-lg hover:bg-amber-500 px-3 py-1'>Log Out</button>
    </div>
  )
}

export default HeaderAdmin
