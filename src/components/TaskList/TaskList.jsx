import React from "react";

const TaskList = ({ data }) => {
  return (
    <div
      id="tasklist"
      className="h-[55%] w-full overflow-x-auto flex gap-4 items-center justify-start mt-5 py-4 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200"
    >
      {data.tasks.map((tasks, idx) => (
        <div
          key={idx}
          className={`px-3 flex-shrink-0 h-full w-[250px] rounded-xl ${
            tasks.active
              ? "bg-gray-600"
              : tasks.newTask
              ? "bg-gray-600"
              : tasks.completed
              ? "bg-gray-600"
              : tasks.failed
              ? "bg-gray-600"
              : "bg-gray-600"
          }`}
        >
          <div className="py-4 px-4">
            <div className="flex items-center justify-between">
              <span className="bg-red-500 text-white font-semibold rounded px-1 text-bold">
                {tasks.priority || "High"}
              </span>
              <span className="text-white text-bold font-light">
                {tasks.date || "20th July 2025"}
              </span>
            </div>
            <h3 className="text-white px-3 font-bold text-lg">
              {tasks.title || "Untitled Task"}
            </h3>
            <h4 className="text-white text-bold px-3 py-1">
              {tasks.description || "No description available"}
            </h4>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
