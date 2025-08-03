import React from "react";
import { Navbar, Container, Form, Button, InputGroup } from "react-bootstrap";
import { Search, Envelope, Bell } from "react-bootstrap-icons";

export default function Header({ toggle }) {
  return (
    <Navbar bg="light" expand="lg" className="border-bottom px-3">
      <Container fluid>
        <Button variant="outline-primary" onClick={toggle}>
          ☰
        </Button>
        <InputGroup className="mx-3 w-50">
          <Form.Control placeholder="Search your task here..." size="sm" />
          <Button variant="outline-secondary"><Search /></Button>
        </InputGroup>
        <div className="ms-auto d-flex align-items-center">
          <Envelope className="me-3" size={20} />
          <Bell className="me-3" size={20} />
          <small>Tuesday, 20/06/2023</small>
        </div>
      </Container>
    </Navbar>
  );
}
