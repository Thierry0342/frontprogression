// src/pages/Matieres.jsx
import React, { useEffect, useState, useCallback } from "react";
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Switch,
  IconButton,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  CircularProgress
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import matiereService from "../services/matieres-service";

export default function Matieres() {
  const [data, setData]       = useState([]);
  const [loading, setLoading] = useState(true);

  // États du dialogue + du formulaire
  const [open, setOpen] = useState(false);
  const initialForm = {
    id: null,
    nom: "",
    abreviation: "",
    horaire: "",
    phase1: false,
    phase2: false,
    phase3: false,
    phase4: false,
    status: false
  };
  const [form, setForm] = useState(initialForm);

  // Récupère la liste
  const fetchList = useCallback(() => {
    setLoading(true);
    matiereService.getAll()
      .then(res => setData(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { fetchList() }, [fetchList]);

  // Ouvre/ferme le modal (create ou edit)
  const handleOpenNew  = () => {
    setForm(initialForm);
    setOpen(true);
  };
  const handleOpenEdit = (m) => {
    setForm({
      id: m.id,
      nom: m.nom,
      abreviation: m.abreviation,
      horaire: m.horaire,
      phase1: m.phase1,
      phase2: m.phase2,
      phase3: m.phase3,
      phase4: m.phase4,
      status: m.status
    });
    setOpen(true);
  };
  const handleClose = () => {
    setForm(initialForm);
    setOpen(false);
  };

  // Gère tous les inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({
      ...f,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // Soumet la création ou la modification
  const handleSubmit = async () => {
    try {
      if (form.id) {
        await matiereService.update(form.id, form);
      } else {
        await matiereService.create(form);
      }
      handleClose();
      fetchList();
    } catch (err) {
      console.error(err);
    }
  };

  // Supprime une matière avec confirmation
  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer cette matière ?")) return;
    try {
      await matiereService.delete(id);
      fetchList();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <Box textAlign="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4">Matières</Typography>
        <Button variant="contained" onClick={handleOpenNew}>
          + Ajouter
        </Button>
      </Box>

      {/* Dialog création / modification */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>{form.id ? "Modifier la matière" : "Ajouter une matière"}</DialogTitle>
        <DialogContent dividers>
          <TextField
            margin="dense"
            label="Nom"
            name="nom"
            value={form.nom}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            margin="dense"
            label="Abréviation"
            name="abreviation"
            value={form.abreviation}
            onChange={handleChange}
            fullWidth
          />
          <TextField
            margin="dense"
            label="Horaire"
            name="horaire"
            value={form.horaire}
            onChange={handleChange}
            type="number"
            fullWidth
          />

          <Typography variant="subtitle1" mt={2}>Phases incluses</Typography>
          <FormGroup row>
            {["phase1","phase2","phase3","phase4"].map(key => (
              <FormControlLabel
                key={key}
                control={
                  <Checkbox
                    name={key}
                    checked={form[key]}
                    onChange={handleChange}
                  />
                }
                label={key.replace("phase","Phase ")}
              />
            ))}
          </FormGroup>

          <FormControlLabel
            sx={{ mt:1 }}
            control={
              <Switch
                name="status"
                checked={form.status}
                onChange={handleChange}
              />
            }
            label="Fini"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Annuler</Button>
          <Button variant="contained" onClick={handleSubmit}>
            {form.id ? "Enregistrer" : "Créer"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Tableau */}
      <TableContainer component={Paper} sx={{ mt: 2 }}>
        <Table>
          <TableHead sx={{ bgcolor: "primary.main" }}>
            <TableRow>
              {["ID","Nom","Abréviation","Horaire","Phases","Statut","Actions"].map(h => (
                <TableCell key={h} sx={{ color: "#fff", fontWeight: "bold" }}>
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map(m => (
              <TableRow key={m.id}>
                <TableCell>{m.id}</TableCell>
                <TableCell>{m.nom}</TableCell>
                <TableCell>{m.abreviation}</TableCell>
                <TableCell>{m.horaire}</TableCell>
                <TableCell>
                  {["phase1","phase2","phase3","phase4"]
                    .filter(k => m[k])
                    .map(k => k.replace("phase","Phase "))
                    .join(", ") || "—"}
                </TableCell>
                <TableCell>
                  {m.status ? "Fini" : "Pas encore"}
                </TableCell>
                <TableCell>
                  <IconButton color="primary" onClick={() => handleOpenEdit(m)}>
                    <Edit />
                  </IconButton>
                  <IconButton color="error" onClick={() => handleDelete(m.id)}>
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
