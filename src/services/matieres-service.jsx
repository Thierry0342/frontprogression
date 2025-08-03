// src/services/matiere-service.js
import axios from "axios";
import axiosInstance from "./axios-instance"; // Votre instance pré‑configurée (JWT, interceptors…)
import { API_URL } from "../config/root/modules"; // ex: http://localhost:3000

const BASE = `${API_URL}/api/matieres`;

const matiereService = {
  /** Récupère toutes les matières */
  getAll() {
    return axiosInstance.get(BASE);
  },

  /** Récupère une matière par ID */
  getById(id) {
    return axiosInstance.get(`${BASE}/${id}`);
  },

  /** Crée une nouvelle matière */
  create(data) {
    // data = { nom, abreviation, horaire, phase, status }
    return axiosInstance.post(BASE, data);
  },

  /** Met à jour une matière existante */
  update(id, data) {
    return axiosInstance.put(`${BASE}/${id}`, data);
  },

  /** Supprime une matière */
  delete(id) {
    return axiosInstance.delete(`${BASE}/${id}`);
  },
};

export default matiereService;
