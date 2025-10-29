import React from "react";
import Sidebar from "../Sidebar/Sidebar";
import { Outlet } from "react-router-dom";

export default function MasterLayout() {
  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      
      <div style={{ width: "250px" }}>
        <Sidebar />
      </div>

      
      <div className="flex-grow-1 p-4 bg-light">
        <Outlet />
      </div>
    </div>
  );
}
