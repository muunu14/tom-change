import React, { useState } from "react";

export const AddTask = ({ onAdd }) => {
  const [inputValue, setInputValue] = useState("");

  const handleChange = (event) => {
    setInputValue(event.target.value);
  };
  const handleSubmit = () => {
    if (!inputValue.trim()) return;
    onAdd(inputValue);
    setInputValue("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="w-full flex gap-[6px] text-black">
      <input
        className="w-[280px] h-[40px] border border-[#E4E4E7] rounded-[6px] px-[16px]"
        type="text"
        value={inputValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Add a new task..."
      />

      <button
        className="bg-[#3C82F6] text-white rounded-[6px] w-[59px] h-[40px] cursor-pointer"
        onClick={handleSubmit}
      >
        Add
      </button>
    </div>
  );
};
