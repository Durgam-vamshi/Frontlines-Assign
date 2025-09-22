// src/services/companyService.js
import axios from "axios";

const API_URL = "http://localhost:5000/api/companies"; // adjust if needed

// Get all
export const fetchCompanies = () => axios.get(API_URL);

// Create
export const createCompany = (data) => axios.post(API_URL, data);

// Update
export const updateCompany = (id, data) => axios.put(`${API_URL}/${id}`, data);

// Delete
export const deleteCompany = (id) => axios.delete(`${API_URL}/${id}`);
