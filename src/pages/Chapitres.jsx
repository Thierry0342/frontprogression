// src/pages/Chapitres.jsx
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
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import chapitreService  from "../services/chapitre-service";
import matiereService   from "../services/matieres-service";

export default function Chapitres() {
  const [list,    setList]    = useState([]);
  const [matieres,setMatieres]= useState([]);
  const [loading,setLoading]  = useState(true);

  // Formulaire & dialog
  const [open, setOpen] = useState(false);
  const initialForm = {
    id: null,
    matiereId: "",
    chapitre: "",
    contenue: "",
    horaire: "",
    phase1: false,
    phase2: false,
    phase3: false,
    phase4: false,
    status: false
  };
  const [form, setForm] = useState(initialForm);

  // Récupère chapitres + matières
  const fetchAll = useCallback(() => {
    setLoading(true);
    Promise.all([
      chapitreService.getAll(),
      matiereService.getAll()
    ])
      .then(([chapRes, matRes]) => {
        setList(chapRes.data);
        setMatieres(matRes.data);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { fetchAll() }, [fetchAll]);

  // Ouvre dialog en mode « nouveau »
  const handleOpenNew = () => {
    setForm(initialForm);
    setOpen(true);
  };
  // Ouvre en mode « édition »
  const handleOpenEdit = (c) => {
    setForm({
      id: c.id,
      matiereId: c.matiereId,
      chapitre: c.chapitre,
      contenue: c.contenue,
      horaire: c.horaire,
      phase1: c.phase1,
      phase2: c.phase2,
      phase3: c.phase3,
      phase4: c.phase4,
      status: c.status
    });
    setOpen(true);
  };
  const handleClose = () => {
    setForm(initialForm);
    setOpen(false);
  };

  // Gère changements formulaire
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({
      ...f,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  // Soumission create / update
  const handleSubmit = async () => {
    try {
      if (form.id) {
        await chapitreService.update(form.id, form);
      } else {
        await chapitreService.create(form);
      }
      handleClose();
      fetchAll();
    } catch (err) {
      console.error(err);
    }
  };

  // Suppression
  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce chapitre ?")) return;
    try {
      await chapitreService.delete(id);
      fetchAll();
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
      {/* En-tête + bouton Ajouter */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4">Chapitres</Typography>
        <Button variant="contained" onClick={handleOpenNew}>
          + Ajouter
        </Button>
      </Box>

      {/* Dialog création / édition */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>
          {form.id ? "Modifier le chapitre" : "Ajouter un chapitre"}
        </DialogTitle>
        <DialogContent dividers>
          {/* Sélecteur Matière */}
          <FormControl margin="dense" fullWidth>
            <InputLabel id="matiere-label">Matière</InputLabel>
            <Select
              labelId="matiere-label"
              label="Matière"
              name="matiereId"
              value={form.matiereId}
              onChange={handleChange}
            >
              {matieres.map(m => (
                <MenuItem value={m.id} key={m.id}>
                  {m.nom}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <TextField
            margin="dense"
            label="Numéro de chapitre"
            name="chapitre"
            value={form.chapitre}
            onChange={handleChange}
            type="number"
            fullWidth
          />
          <TextField
            margin="dense"
            label="Contenu"
            name="contenue"
            value={form.contenue}
            onChange={handleChange}
            multiline rows={3}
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

      {/* Tableau des chapitres */}
      <TableContainer component={Paper} sx={{ mt:2 }}>
        <Table>
          <TableHead sx={{ bgcolor: "primary.main" }}>
            <TableRow>
              {["ID","Matière","Chapitre","Contenu","Horaire","Phases","Statut","Actions"].map(h => (
                <TableCell key={h} sx={{ color:"#fff", fontWeight:"bold" }}>
                  {h}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {list.map(c => {
              // trouve le nom de la matière
              const mat = matieres.find(m => m.id === c.matiereId);
              return (
                <TableRow key={c.id}>
                  <TableCell>{c.id}</TableCell>
                  <TableCell>{mat ? mat.nom : c.matiereId}</TableCell>
                  <TableCell>{c.chapitre}</TableCell>
                  <TableCell>{c.contenue}</TableCell>
                  <TableCell>{c.horaire}</TableCell>
                  <TableCell>
                    {["phase1","phase2","phase3","phase4"]
                      .filter(k => c[k])
                      .map(k => k.replace("phase","Phase "))
                      .join(", ") || "—"}
                  </TableCell>
                  <TableCell>{c.status ? "Fini" : "Pas encore"}</TableCell>
                  <TableCell>
                    <IconButton color="primary" onClick={() => handleOpenEdit(c)}>
                      <Edit />
                    </IconButton>
                    <IconButton color="error"   onClick={() => handleDelete(c.id)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
