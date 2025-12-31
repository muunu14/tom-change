import React from "react";

export const Container = ({ tasks = [] }) => {
  if (tasks.length > 0) return null;
  return (
    <div className="w-[345px] h-[17px] flex items-center justify-center">
      <span className="text-[14px] font-normal text-[#6B7280] text-center">
        No tasks yet. Add one above!
      </span>
    </div>
  );
};
