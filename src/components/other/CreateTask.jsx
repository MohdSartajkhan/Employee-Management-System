import React, { useState } from 'react'

const CreateTask = () => {

  const [taskTitle, setTaskTitle] = useState("")
  const [taskDesrciption, setTaskDescription] = useState("")
  const [taskDate, setTaskDate] = useState("")
  const [assignTo, setassignTo] = useState("")
  const [category, setcategory] = useState("")

  const [task, setTask] = useState({})

  const submitHandler = (e) => {
    e.preventDefault()
    setTask({ taskTitle, taskDesrciption, taskDate, assignTo, category, active: false, newTask: true, failed: false, completed: false })
    console.log(task);
    setTaskTitle("")
    setTaskDescription("")
    setTaskDate("")
    setassignTo("")
    setcategory("")
  }

  return (
    <div className="flex flex-col items-center">
  <div className="flex w-[70%] min-h-[400px] p-8 bg-white mt-10 rounded-2xl shadow-lg border border-gray-200">

    <form
      onSubmit={submitHandler}
      className="grid grid-cols-2 gap-8 w-full"
    >
      <div className="flex flex-col gap-6">
        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-1">Task Title</h3>
          <input
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-red-300 transition"
            type="text"
            placeholder="Give title to the task"
          />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-1">Date</h3>
          <input
            value={
              taskDate instanceof Date
                ? taskDate.toISOString().split("T")[0]
                : taskDate
            }
            onChange={(e) => setTaskDate(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-red-300 transition"
            type="date"
          />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-1">Assign To</h3>
          <input
            value={assignTo}
            onChange={(e) => setassignTo(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-red-300 transition"
            type="text"
            placeholder="Employee full name"
          />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-1">Category</h3>
          <input
            value={category}
            onChange={(e) => setcategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-red-300 transition"
            type="text"
            placeholder="Design, Development, Analysis"
          />
        </div>
      </div>

      <div className="flex flex-col">
        <h3 className="text-sm font-semibold text-gray-700 mb-1">Description</h3>
        <textarea
          value={taskDesrciption}
          onChange={(e) => setTaskDescription(e.target.value)}
          className="border border-gray-300 rounded-lg bg-white w-full h-40 p-3 resize-none focus:outline-none focus:ring-2 focus:ring-red-300 transition"
          placeholder="Describe the task in detail"
        ></textarea>

        <button
          type="submit"
          className="mt-5 h-11 w-full rounded-lg bg-red-500 text-white font-semibold shadow-md hover:bg-red-600 active:scale-95 transition-transform duration-150"
        >
          + Create Task
        </button>
      </div>
    </form>
  </div>
</div>

  )
}

export default CreateTask
