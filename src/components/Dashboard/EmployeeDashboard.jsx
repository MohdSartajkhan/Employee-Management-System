import React from 'react'
import Header from '../other/Header'
import Boxes from '../other/Boxes'  
import TaskList from '../TaskList/TaskList'
import { getLocalStorage } from '../../utils/localStorage'

const EmployeeDashboard = () => {

  const {employees} = getLocalStorage()
  const currentEmployee=employees[3]
  return (
  <div>
     
       <div className='px-10 py-5 bg-[#1c1c1c] '>
        <Header />
        </div>  
        <div><Boxes /></div>
        <div><TaskList data={currentEmployee} /></div> 
      </div> 
     
  )
}

export default EmployeeDashboard
