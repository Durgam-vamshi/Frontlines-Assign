// src/api/companyService.js

import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/companies';

/**
 * Fetch all companies with optional filters.
 * @param {Object} filters - e.g., { search: '', location: '', industry: '' }
 * @returns {Promise<Array>} List of companies
 */
export const fetchCompanies = async (filters = {}) => {
  try {
    const params = new URLSearchParams();

    // Dynamically add non-empty filters to the query
    for (const key in filters) {
      if (filters[key]) {
        params.append(key, filters[key]);
      }
    }

    const response = await axios.get(`${API_BASE_URL}?${params.toString()}`);
    return response.data;
  } catch (error) {
    throw new Error(error?.response?.data?.message || 'Failed to fetch companies');
  }
};

/**
 * Create a new company (optional for future use).
 * @param {Object} companyData - New company data
 */
export const createCompany = async (companyData) => {
  try {
    const response = await axios.post(API_BASE_URL, companyData);
    return response.data;
  } catch (error) {
    throw new Error(error?.response?.data?.message || 'Failed to create company');
  }
};

/**
 * Delete a company by ID (optional for future use).
 * @param {string} id - Company ID
 */
export const deleteCompany = async (id) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error?.response?.data?.message || 'Failed to delete company');
  }
};
