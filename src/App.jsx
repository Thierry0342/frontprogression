import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Sidebar     from "./components/Sidebar";
import Header      from "./components/Header";
import Dashboard   from "./pages/Dashboard";
import Matieres    from "./pages/Matieres";
import Chapitres   from "./pages/Chapitres";
import Enseignants from "./pages/Enseignants";
import EnseignantForm from "./pages/AjouterEnseignant";
import Progression from './pages/Progression';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="d-flex" style={{ minHeight: "100vh" }}>
      <Sidebar open={sidebarOpen} />
      <div className="flex-grow-1">
        <Header toggle={() => setSidebarOpen(o => !o)} />
        <main className="p-4">
          <Routes>
            <Route index            element={<Dashboard />} />
            <Route path="matieres"  element={<Matieres />} />
            <Route path="chapitres" element={<Chapitres />} />
            <Route path="enseignants" element={<Enseignants />} />
            <Route path="progression" element={<Progression />} />
            <Route path="enseignants/new" element={<EnseignantForm />} />
            <Route path="enseignants/:id/edit" element={<EnseignantForm />} />

            <Route path="*"         element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
