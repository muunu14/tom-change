import React from "react";

const curryFunction = () => () => "";

// const Home = () => {
//   const filter = ["all", "active", "completed"];

//   const handleClick = (event) => {
//     console.log(event.currentTarget.id);
//   };
//   return (
//     <div>
//       {filter.map((value) => (
//         <button id={value} onClick={handleClick}>
//           {value}
//         </button>
//       ))}
//     </div>
//   );
// };

export const Tab = ({ setFilter, filter: filterState }) => {
  const filter = ["All", "Active", "Completed"];

  const handleClick = (event) => {
    setFilter(event.currentTarget.id);
  };
  return (
    <div className="flex flex-row gap-[6px] ">
      {filter.map((value) => (
        <button
          className="w-auto h-[32px] px-2 bg-[#F3F4F6] rounded-md flex items-center justify-center text-[12px] text-[#363636] cursor-pointer"
          id={value}
          onClick={handleClick}
          style={{
            backgroundColor: value === filterState ? "#3C82F6" : "#F3F4F6",
            color: value === filterState ? "#FFFFFF" : "#363636",
          }}
        >
          {value}
        </button>
      ))}
    </div>
  );
};
