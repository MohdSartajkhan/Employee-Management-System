import React from 'react'

const CompleteTask = ({ data }) => {
  return (
    <div className='flex-shrink-0 h-full w-[300px] p-5 bg-green-400 rounded-xl'>
      <div className='flex justify-between items-center'>
        <h3 className='bg-green-600 text-sm px-3 py-1 rounded'>
          {data.category}
        </h3>
        <h4 className='text-sm'>{data.date}</h4>
      </div>

      <div className='mt-5 text-2xl font-semibold'>
        <h2>{data.title}</h2>
        <p className='text-sm mt-2'>{data.description}</p>
      </div>
    </div>
  )
}

export default CompleteTask
