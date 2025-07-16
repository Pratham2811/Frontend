import React from "react";
import { Routes, Route } from "react-router-dom"; // Correct import path
import { Help } from "./Help"; // Fixing the typo in component name
import { Contact } from "./contact";

export const Body = () => {
  return (
    <>
      {" "}
      <div className="bg-gray-950 h-[calc(100vh-60px)] overflow-y-auto">
        <Contact />
        <Routes>
          <Route path="/help" element={<Help />} />
        </Routes>
      </div>
    </>
  );
};
