import React from "react";

export const TaskList = ({ tasks, onDelete, onToggle }) => {
  return (
    <div className="flex flex-col gap-2 mt-4">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="bg-[#F3F3F3] p-2 rounded-md flex justify-between items-center"
        >
          <div className="flex items-center gap-2 text-black">
            <input
              type="checkbox"
              checked={task.isDone || false}
              onChange={() => onToggle(task.id)}
            />
            <span
              className={`${task.isDone ? "line-through text-gray-500" : ""}`}
            >
              {task.value}
            </span>
          </div>

          <button
            onClick={() => onDelete(task.id)}
            className="bg-red-500 text-white px-2 py-1 rounded"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};
