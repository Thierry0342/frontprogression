import React from "react";
import { Row, Col, Card, ListGroup, Button, Form } from "react-bootstrap";
import { Pie } from "react-chartjs-2";
import { Badge } from "react-bootstrap";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

// Données d'exemple
const todo = [
  { title: "Attend Nisha's Birthday Party", desc: "Buy a gift..." },
  { title: "Landing Page Design", desc: "Get feedback..." },
  { title: "Final Product Presentation", desc: "Prepare slides..." }
];
const completed = [
  { title: "Walk the dog", desc: "Take to park" },
  { title: "Conduct meeting", desc: "Finalize reqs" }
];
const status = [
  { label: "Completed",    value: 84, variant: "success" },
  { label: "In Progress",  value: 46, variant: "warning" },
  { label: "Not Started",  value: 13, variant: "danger" }
];

export default function Dashboard() {
  const pieData = {
    labels: status.map(s => s.label),
    datasets: [{
      data: status.map(s => s.value),
      backgroundColor: status.map(s => {
        if (s.variant === "success") return "#198754";
        if (s.variant === "warning") return "#ffc107";
        if (s.variant === "danger")  return "#dc3545";
      })
    }]
  };

  return (
    <>
      <Row className="mb-4">
        <Col md={8}>
          <Card className="h-100">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <span>To‑Do <small>20 June</small></span>
              <Button size="sm" variant="primary">+ Add</Button>
            </Card.Header>
            <ListGroup variant="flush">
              {todo.map((t,i) => (
                <ListGroup.Item key={i} className="d-flex justify-content-between">
                  <div>
                    <Form.Check inline />
                    <span className="ms-2">
                      <strong>{t.title}</strong><br/>
                      <small className="text-muted">{t.desc}</small>
                    </span>
                  </div>
                  <Button variant="link" size="sm">…</Button>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="h-100">
            <Card.Header>Task Status</Card.Header>
            <Card.Body>
              <Pie data={pieData} />
              <div className="d-flex justify-content-around mt-3">
                {status.map((s,i) => (
                  <div key={i} className="text-center">
                    <Badge bg={s.variant} pill>{s.value}%</Badge><br/>
                    <small>{s.label}</small>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card>
            <Card.Header>Completed Tasks</Card.Header>
            <ListGroup variant="flush">
              {completed.map((t,i) => (
                <ListGroup.Item key={i} className="d-flex align-items-center">
                  <Form.Check className="me-2" />
                  <div>
                    <strong>{t.title}</strong><br/>
                    <small className="text-muted">{t.desc}</small>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </>
  );
}
