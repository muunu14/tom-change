import React from "react";

export const Info = ({ filteredTasks, tasks, onClear }) => {
  const total = tasks.length;
  const finish = filteredTasks.length;

  return (
    <div className="w-[345px] h-[37px]">
      <div className="border-[#E4E4E7] rounded-xl w-[345px] h-[1px] "></div>
      <div className="flex flex-row justify-between items-center">
        <div className="text-[#6B7280] font-normal text-[14px]">
          {finish} of {total} tasks completed
        </div>
        <button
          className="text-[#EF4444] text-[14px]"
          onClick={() => {
            if (
              confirm("Are you sure you want to clear all completed tasks?")
            ) {
              onClear();
            }
          }}
        >
          Clear completed
        </button>
        {/* <button
          className="text-[#EF4444] text-[14px] font-normal"
          onClick={onClear}
        >
          Clear completed
        </button> */}
      </div>
    </div>
  );
};
