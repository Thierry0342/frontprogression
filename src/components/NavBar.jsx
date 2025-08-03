// src/components/NavBar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";

export default function NavBar() {
  return (
    <Navbar bg="light" expand="lg">
      <Container>
        <Navbar.Brand>PROGRESSION</Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/">Accueil</Nav.Link>
            <Nav.Link as={NavLink} to="/matieres">Matières</Nav.Link>
            <Nav.Link as={NavLink} to="/chapitres">Chapitres</Nav.Link>
            <Nav.Link as={NavLink} to="/enseignants">Enseignants</Nav.Link>
            <Nav.Link as={NavLink} to="/progression">Progression</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
