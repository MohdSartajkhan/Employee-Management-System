import React from "react";

const AllTask = () => {
  const tasks = [
    {
      name: "Sartaj",
      newTask: "Make UI for Website",
      activeTask: "Fix Navbar Bugs",
      completed: "Login Page",
      failed: "Payment Gateway",
    },
    {
      name: "Ayesha",
      newTask: "API Integration",
      activeTask: "Database Setup",
      completed: "Auth Flow",
      failed: "Search Function",
    },
    {
      name: "Rahul",
      newTask: "Admin Dashboard",
      activeTask: "Chart Reports",
      completed: "Employee Form",
      failed: "Notifications",
    },
  ];

  return (
    <div className="flex flex-col items-center mt-8">
      <div className="w-[90%] bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-5">
          All Tasks
        </h2>

        <div className="grid grid-cols-5 gap-4 bg-gray-800 text-white font-semibold p-3 rounded-lg">
          <p>Employee</p>
          <p>New Task</p>
          <p>Active Task</p>
          <p>Completed</p>
          <p>Failed</p>
        </div>

        {tasks.map((task, index) => (
          <div
            key={index}
            className="grid grid-cols-5 gap-4 bg-gray-50 text-gray-700 p-3 mt-3 rounded-lg shadow-sm hover:shadow-md hover:bg-gray-100 transition cursor-pointer"
          >
            <p className="font-semibold text-gray-800">{task.name}</p>
            <p>{task.newTask}</p>
            <p>{task.activeTask}</p>
            <p className="text-green-600 font-semibold">{task.completed}</p>
            <p className="text-red-500 font-semibold">{task.failed}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllTask;
