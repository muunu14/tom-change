import React from "react";

export const Board = () => {
  return (
    <div className="w-[377px] h-[290px] mt-[140px] rounded-md pt-6 pr-4 pb-6 pl-4 flex flex-col gap-10 bg-white  shadow-[0_0_12px_rgba(0,0,0,0.16)]">
      <div className="w-[345px] h-[187px] flex flex-col gap-8 ">
        <div className="w-[345px] h-[138px] flex flex-col gap-5 ">
          <div className="w-[345px] h-[28px] font-semibold text-[20px] text-[#000000] text-center">
            To-Do list
          </div>
          <div className="w-[345px] h-[38px] flex flex-row gap-[6px] ">
            <div className="w-[280px] h-[40px] rounded-md border border-solid pt-2 pr-4 pb-2 pl-4 border-[#E4E4E7]">
              <div className="w-[114px] h-[17px] font-normal text-[14px] text-[#71717A]">
                Add a new task...
              </div>
            </div>
            <div className="w-[59px] h-[40px] rounded-md pt-2 pr-4 pb-2 pl-4 bg-[#3C82F6] ">
              <div className="w-[27px] h-[17px] font-normal text-[14px] text-[#F9F9F9] ">
                Add
              </div>
            </div>
          </div>
          <div className="w-[345px] h-[32px] flex flex-row gap-[6px] ">
            <div className="w-[38px] h-[32px] rounded-md pt-1 pr-3 pb-1 pl-3 bg-[#3C82F6] flex items-center">
              <div className="w-[14px] h-[15px] font-normal text-[12px] text-[#FFFFFF]">
                All
              </div>
            </div>
            <div className="w-[60px] h-[32px] rounded-md  pt-1 pr-3 pb-1 pl-3 bg-[#F3F4F6] flex items-center  ">
              <div className="w-[36px] h-[15px] font-normal text-[12px] text-[#363636]">
                Active
              </div>
            </div>
            <div className="w-[87px] h-[32px] rounded-md  pt-1 pr-3 pb-1 pl-3 bg-[#F3F4F6] flex items-center">
              <div className="w-[63px] h-[15px] font-normal text-[12px] text-[#363636]">
                Completed
              </div>
            </div>
          </div>
        </div>
        <div className="w-[345px] h-[17px] font-normal text-[14px] text-[#6B7280] text-center ">
          No tasks yet. Add one above!
        </div>
      </div>
      <div className="w-[345px] h-[15px] flex felx-row gap-1 items-center justify-center ">
        <div className="w-[70px] h-[15px] font-normal text-[12px] text-[#6B7280]">
          Powered by
        </div>
        <div className="w-[120px] h-[15px] font-normal text-[12px] text-[#3B73ED]">
          Pinecone academy
        </div>
      </div>
    </div>
  );
};
