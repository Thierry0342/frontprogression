import axiosInstance from "./axios-instance";
import { API_URL } from "../config/root/modules";

const BASE = `${API_URL}/api/enseignants`;

const enseignantService = {
  getAll()       { return axiosInstance.get(BASE); },
  getById(id)    { return axiosInstance.get(`${BASE}/${id}`); },
  create(data)   { return axiosInstance.post(BASE, data); },
  update(id, d)  { return axiosInstance.put(`${BASE}/${id}`, d); },
  delete(id)     { return axiosInstance.delete(`${BASE}/${id}`); },
};

export default enseignantService;
