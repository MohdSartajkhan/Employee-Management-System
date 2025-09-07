import React from 'react'

const Boxes = () => {
  return (
    <div className=' flex flex-4 justify-evenly gap-5 screen'>
      <div className='h-40 w-[55%] mt-5  rounded-xl bg-gray-500'>
        <h3 className='text-3xl font-semibold text-cyan-200 px-5 py-3'>New Task</h3>
        <h1 className='text-4xl text-cyan-200 px-5 py-3 font-medium '>1</h1>

      </div>
      <div className='h-40 w-[55%] mt-5 rounded-xl bg-gray-500'><h3 className='text-3xl font-semibold text-cyan-200 px-5 py-3'>Failed task</h3>
        <h1 className='text-4xl text-cyan-200 px-5 py-3 font-medium '>1</h1>
</div>
      <div className='h-40 w-[55%] mt-5 rounded-xl bg-gray-500'><h3 className='text-3xl font-semibold text-cyan-200 px-5 py-3'>completed Task</h3>
        <h1 className='text-4xl text-cyan-200 px-5 py-3 font-medium '>2</h1>
</div>
      <div className='h-40 w-[55%] mt-5 rounded-xl bg-gray-500 '><h3 className='text-3xl font-semibold text-cyan-200 px-5 py-3'>accept Task</h3>
        <h1 className='text-4xl text-cyan-200 px-5 py-3 font-medium '>1</h1>
</div>
       
    </div>
  )
}

export default Boxes
