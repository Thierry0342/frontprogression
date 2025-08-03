// src/services/escadron-service.js

import axios from "axios";
import axiosInstance from "./axios-instance";      // votre instance pré-configurée (JWT, interceptors…)
import { API_URL } from "../config/root/modules"; // ex: http://localhost:3000

const BASE = `${API_URL}/api/escadrons`;

const escadronService = {
  /** Récupère tous les escadrons */
  getAll() {
    return axiosInstance.get(BASE);
  },

  /** Récupère un escadron par ID */
  getById(id) {
    return axiosInstance.get(`${BASE}/${id}`);
  },

  /** Crée un nouvel escadron */
  // data = { nom }
  create(data) {
    return axiosInstance.post(BASE, data);
  },

  /** Met à jour un escadron existant */
  update(id, data) {
    return axiosInstance.put(`${BASE}/${id}`, data);
  },

  /** Supprime un escadron */
  delete(id) {
    return axiosInstance.delete(`${BASE}/${id}`);
  },
};

export default escadronService;
