import React, { useEffect, useState } from "react";
import { Table, Spinner, Button } from "react-bootstrap";
import enseignantService from "../services/enseignat-service";
import { useNavigate } from "react-router-dom";

export default function Enseignants() {
  const [list, setList]     = useState([]);
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  useEffect(() => {
    enseignantService.getAll()
      .then(res => setList(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner animation="border"/>;

  return (
    <>
      <h2>Enseignants</h2>
      <Button onClick={() => nav("/enseignants/new")} className="mb-3">
        + Ajouter
      </Button>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th><th>Nom</th><th>Grade</th><th>Unité</th>
            <th>Matières &amp; Escadrons</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {list.map(e => (
            <tr key={e.id}>
              <td>{e.id}</td>
              <td>{e.nom}</td>
              <td>{e.grade}</td>
              <td>{e.unite}</td>
              <td>
                {/* On teste l’existence avant de .map */}
                {Array.isArray(e.matieres) && e.matieres.map(m => {
                  // On retrouve les escadrons via la jointure
                  const nomsEscs = Array.isArray(e.enseignantMatiereEscadrons)
                    ? e.enseignantMatiereEscadrons
                        .filter(j => j.matiereId === m.id)
                        .map(j => j.escadron.nom)
                    : [];
                  return (
                    <div key={m.id}>
                      {m.nom} — {nomsEscs.join(", ")}
                    </div>
                  );
                })}
              </td>
              <td>
                <Button size="sm" onClick={() => nav(`/enseignants/${e.id}/edit`)}>
                  Modifier
                </Button>{" "}
                <Button size="sm" variant="danger" onClick={() => {
                  if (window.confirm("Supprimer ?")) {
                    enseignantService.delete(e.id)
                      .then(() => setList(list.filter(x => x.id !== e.id)));
                  }
                }}>
                  Supprimer
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}
