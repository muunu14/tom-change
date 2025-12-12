import React from "react";

export const TaskList = ({ tasks, onDelete, onToggle }) => {
  return (
    <div className="flex flex-col gap-2">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="bg-[#F9FAFB] p-2 hover:bg-[#F3F4F6] rounded-md flex justify-between items-center"
        >
          <div className="flex items-center gap-2 text-[14px] text-black">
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
            onClick={() => {
              if (
                window.confirm("Are you sure you want to delete this task?")
              ) {
                onDelete(task.id);
              }
            }}
            className="bg-[#FEF2F2] text-[#EF4444] text-[14px] font-normal px-2 py-1 rounded"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};
