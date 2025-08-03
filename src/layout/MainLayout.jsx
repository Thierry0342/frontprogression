// src/Layout.jsx
import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header  from "./components/Header";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      <Sidebar open={sidebarOpen} />
      <div className="flex-grow-1">
        <Header toggle={() => setSidebarOpen(o => !o)} />
        <main className="p-4">
          {/* ici, React‑Router injectera Dashboard, Matieres, etc. */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
