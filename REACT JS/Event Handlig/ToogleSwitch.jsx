import React, { useState } from "react";

export const ToggleSwitch = () => {
  // State to handle ON/OFF
  const [onOffState, setOnOffState] = useState("OFF");
  const [bgColor, setBgColor] = useState("gray");

  // Toggle the state when clicked
  const handleClick = () => {
    setOnOffState((prevState) => (prevState === "ON" ? "OFF" : "ON"));
  };

  // Toggle background color
  const handleBgColor = () => {
    setBgColor((prevBgColor) => (prevBgColor === "gray" ? "green" : "gray"));
  };

  return (
    <>
      <div
        className="parent"
        style={{ backgroundColor: bgColor }}
        onClick={handleBgColor}
      >
        <div className="child1">
          <span className="child2" onClickCapture={handleClick} id={`${onOffState}`}>
            {onOffState}
          </span>
        </div>
      </div>
    </>
  );
};
