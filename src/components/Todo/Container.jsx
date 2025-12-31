import React from "react";
import { TaskList } from "./TaskList";

export const Container = ({ filteredTaskValue }) => {
  return (
    <div className="w-[345px] h-[17px] flex items-center justify-center">
      {filteredTaskValue.length === 0 && (
        <span className="text-[14px] font-normal text-[#6B7280] text-center">
          No tasks yet. Add one above!
        </span>
      )}
      {filteredTaskValue.map((task) => (
        <TaskList
          key={task.id}
          tasks={filteredTaks}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      ))}
      {/* <span className="text-[14px] font-normal text-[#6B7280] text-center">
        No tasks yet. Add one above!
      </span> */}
    </div>
  );
};
