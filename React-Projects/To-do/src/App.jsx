import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";
import { Header } from "./componenets/Header.jsx";
import { Body } from "./componenets/Body.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./componenets/Home.jsx";

const AppLayout = () => {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
};

const root = createRoot(document.querySelector("#root"));
root.render(
  <StrictMode>
    <AppLayout />
  </StrictMode>
);
