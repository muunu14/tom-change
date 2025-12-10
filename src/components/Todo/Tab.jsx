import React from "react";

export const Tab = (tasks, onToggle) => {
  return (
    <div className="w-[345px] h-[32px] flex flex-row gap-[6px] text-[12px] font-normal">
      <button className="w-[38px] h-[32px] rounded-[6px] text-white felx items-center justify-center bg-[#3C82F6]">
        All
      </button>
      <button
        className="w-[60px] h-[32px] rounded-[6px] text-[#363636] felx items-center justify-center bg-[#F3F4F6]"
        onClick={() => onToggle(tasks.id)}
      >
        Active
      </button>
      <button className="w-[87px] h-[32px] rounded-[6px] text-[#363636] felx items-center justify-center bg-[#F3F4F6]">
        Completed
      </button>
    </div>
  );
};
