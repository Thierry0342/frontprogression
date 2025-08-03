import React, { useState, useEffect } from "react";
import { Form, Button, Card, Row, Col } from "react-bootstrap";
import enseignantService  from "../services/enseignat-service";
import matiereService     from "../services/matieres-service";
import escadronService    from "../services/escadron-service";
import { useNavigate, useParams } from "react-router-dom";

export default function EnseignantForm() {
  const [enseignant, setEnseignant] = useState({
    nom: "",
    grade: "",
    unite: "",
    matieres: [],      // [matiereId,…]
    assignations: []   // [{ matiereId, escadrons: [esc1,esc2] }, …]
  });
  const [matieres, setMatieres]   = useState([]);
  const [escadrons, setEscadrons] = useState([]);
  const [loading, setLoading]     = useState(true);
  const nav = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    Promise.all([
      matiereService.getAll(),
      escadronService.getAll()
    ])
    .then(([mRes, eRes]) => {
      setMatieres(mRes.data);
      setEscadrons(eRes.data);
    })
    .catch(console.error)
    .finally(() => setLoading(false));
  }, [id]);

  function handleChange(e) {
    const { name, value } = e.target;
    setEnseignant(prev => ({ ...prev, [name]: value }));
  }

  function handleMatiereSelect(e) {
    const selected = Array.from(e.target.selectedOptions, o => +o.value);
    setEnseignant(prev => ({
      ...prev,
      matieres: selected,
      // retirer assignations pour matières désélectionnées
      assignations: prev.assignations.filter(a => selected.includes(a.matiereId))
    }));
  }

  function toggleEscadron(matiereId, escadronId) {
    setEnseignant(prev => {
      const assigns = [...prev.assignations];
      let bloc = assigns.find(a => a.matiereId === matiereId);
      if (!bloc) {
        bloc = { matiereId, escadrons: [] };
        assigns.push(bloc);
      }
      const idx = bloc.escadrons.indexOf(escadronId);
      if (idx >= 0) bloc.escadrons.splice(idx, 1);
      else bloc.escadrons.push(escadronId);
      return { ...prev, assignations: assigns };
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    enseignantService.create({
      nom:           enseignant.nom,
      grade:         enseignant.grade,
      unite:         enseignant.unite,
      matieres:      enseignant.matieres,
      assignations:  enseignant.assignations
    })
    .then(() => {
      alert("Enseignant créé !");
      nav("/enseignants");
    })
    .catch(console.error);
  }

  if (loading) return <p>Chargement…</p>;

  return (
    <Card className="p-4">
      <h2>{id ? "Modifier" : "Ajouter"} Enseignant</h2>
      <Form onSubmit={handleSubmit}>
        <Row>
          <Col md={6}>
            <Form.Group controlId="nom">
              <Form.Label>Nom</Form.Label>
              <Form.Control
                name="nom"
                value={enseignant.nom}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="grade">
              <Form.Label>Grade</Form.Label>
              <Form.Control
                name="grade"
                value={enseignant.grade}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="unite">
              <Form.Label>Unité</Form.Label>
              <Form.Control
                name="unite"
                value={enseignant.unite}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="matieres">
              <Form.Label>Matières enseignées</Form.Label>
              <Form.Control
                as="select"
                multiple
                value={enseignant.matieres}
                onChange={handleMatiereSelect}
              >
                {matieres.map(m => (
                  <option key={m.id} value={m.id}>{m.nom}</option>
                ))}
              </Form.Control>
            </Form.Group>
          </Col>

          {/* Pour chaque matière sélectionnée, on propose les escadrons */}
          {enseignant.matieres.map(mId => (
            <Col md={12} key={mId}>
              <strong>{ matieres.find(m=>m.id===mId).nom }</strong>
              <div className="d-flex flex-wrap">
                {escadrons.map(e => (
                  <Form.Check
                    key={e.id}
                    type="checkbox"
                    id={`esc-${mId}-${e.id}`}
                    label={e.nom}
                    className="me-3"
                    checked={
                      (enseignant.assignations
                        .find(a=>a.matiereId===mId)?.escadrons || []
                      ).includes(e.id)
                    }
                    onChange={() => toggleEscadron(mId, e.id)}
                  />
                ))}
              </div>
            </Col>
          ))}

        </Row>
        <Button type="submit" className="mt-3">
          {id ? "Mettre à jour" : "Créer"}
        </Button>
      </Form>
    </Card>
  );
}
