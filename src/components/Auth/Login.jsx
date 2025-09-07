import React,{useState} from 'react'


const Login = ({handleLogin}) => {
    const [email,setEmail] =useState('')
    const [password,setPassword] =useState('')

    const submitHandler=(e)=>{
        e.preventDefault()
        handleLogin(email,password)
        setEmail('')
        setPassword('') 
    }
 return (
    <div className='flex h-screen w-screen items-center justify-center' >
        <div className='border-1 border-emerald-600  p-20 bg-transparent rounded-lg flex flex-col items-center justify-center'>
            <form 
            onSubmit={(e)=>{
                submitHandler(e)

            }}
            className='flex flex-col item-center justify-content'>
                <h1 className='text-3xl py-6 flex justify-center text-amber-500' >Login</h1>
            <input 
            value={email}
            onChange={(e)=>{
                setEmail(e.target.value) 
                }}
            required 
            className='text-white outline-none bg-transparent  border-2 border-emerald-600 py-3 px-2 rounded-full placeholder:text-grey-600' type="email" placeholder='enter your mail' />
            <input 
            value={password}
            onChange={(e)=>{
                setPassword(e.target.value)
                }}
            className='text-white outline-none bg-transparent  border-2 border-emerald-600 py-3 px-2 rounded-full mt-5 placeholder:text-grey-600' type="password" placeholder='enter password' />
            <button className='mt-9 bg-blue-500 rounded-full text-white p-2 '>Log In</button>
            </form>
        </div>
      
    </div>
  )
}

export default Login
