// src/components/Sidebar.jsx
import React from "react";
import { Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";       // ← importer NavLink
import {
  HouseFill,
  BookFill,
  BookmarksFill,
  PersonBadgeFill
} from "react-bootstrap-icons";

export default function Sidebar({ open }) {
  return (
    <div
      className={`bg-primary text-white d-flex flex-column p-3 ${open ? "" : "d-none d-md-flex"}`}
      style={{ width: 250 }}
    >
      <h4 className="text-center mb-4">PROGRESSION</h4>
      <Nav className="flex-column">
        <Nav.Link
          as={NavLink}           // ← on rend Nav.Link en NavLink
          to="/"                 // ← route “/”
          end                    // ← actif uniquement sur /
          className="text-white mb-2"
        >
          <HouseFill className="me-2" /> Dashboard
        </Nav.Link>

        <Nav.Link
          as={NavLink}
          to="/matieres"         // ← route “/matieres”
          className="text-white mb-2"
        >
          <BookFill className="me-2" /> Matières
        </Nav.Link>

        <Nav.Link
          as={NavLink}
          to="/chapitres"
          className="text-white mb-2"
        >
          <BookmarksFill className="me-2" /> Chapitres
        </Nav.Link>

        <Nav.Link
          as={NavLink}
          to="/enseignants"
          className="text-white mb-2"
        >
          <PersonBadgeFill className="me-2" /> Enseignants
        </Nav.Link>

        <Nav.Link
          as={NavLink}
          to="/progression"
          className="text-white mb-2"
        >
          <PersonBadgeFill className="me-2" /> Progression
        </Nav.Link>
      </Nav>
    </div>
  );
}
