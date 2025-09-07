import React, { useContext, useEffect } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { AuthContext } from './context/AuthProvider'
const App = () => {

 const [user,setUser]=React.useState(null)  
 const authData =  useContext(AuthContext);
 
useEffect(() => {
  const storedUser = localStorage.getItem("loggedInUser");
  if (storedUser) {
    try {
      const loggedInUser = JSON.parse(storedUser);
      setUser(loggedInUser.role);
    } catch (error) {
      console.error("Error parsing localStorage:", error);
      localStorage.removeItem("loggedInUser"); // clean corrupted data
    }
  }
}, []);

 const handleLogin=(email,password)=>{ 
  if(email=="admin@me.com" && password=="123"){
     setUser('admin')
     localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}))
    }
  
    else if(authData && authData.employees.find((e)=>email == e.email && e.password == password)){
        setUser('employee') 
        localStorage.setItem('loggedInUser',JSON.stringify({role:'employee'}))
  
         
      }

    else{
      alert("invalid credentials")
    }

    const data = useContext(AuthContext); 
 }

  return (
    <>
   {!user ? <Login handleLogin={handleLogin} />: '' }
    {user === 'admin' && <AdminDashboard />}
    {user === 'employee' && <EmployeeDashboard />}
    {/* <EmployeeDashboard / */}
    {/* <AdminDashboard /> */}
    

    
    
    </>
  )
}

export default App
