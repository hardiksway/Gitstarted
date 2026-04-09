import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home";
export default function App() {
  return (
    <div className="h-screen w-full bg-[#1F1E24] flex">
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
}

//primary color #1F1E24
//secondary color #6556CD