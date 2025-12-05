import React from "react";

export const Header = () => {
  return (
    <div
      style={{
        width: "466px",
        height: "61px",
        gap: "8px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          width: "466px",
          height: "34px",
          display: "flex",
          flexDirection: "row",
          //   justifyContent: "space-between",
        }}
      >
        <div
          style={{
            width: "426.53px",
            height: "34px",
            fontSize: "28px",
            fontWeight: "700",
            fontStyle: "bold",
            color: "#000000",
          }}
        >
          Play Score
        </div>
        <img
          style={{ width: "31.47px", height: "28px" }}
          src="victorypng.png"
          alt=""
        />
      </div>
      <div
        style={{
          width: "466px",
          height: "19px",
          fontSize: "16px",
          fontWeight: "500",
          color: "#000000",
        }}
      >
        Hidden in the middle of text
      </div>
    </div>
  );
};
