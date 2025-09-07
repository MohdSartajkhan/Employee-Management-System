import React from 'react'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'
import HeaderAdmin from '../other/HeaderAdmin'

const AdminDashboard = () => {
  return (
      <div className='h-screen w-full p-7'>
      <HeaderAdmin />  
      <CreateTask />
      <AllTask />
    </div> 
     
     
    
  )
}

export default AdminDashboard
