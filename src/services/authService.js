// services/authService.js
import axios from "axios";

const API_BASE = "https://todolist-backend-iln0.onrender.com/api/auth";

export const signup = async (userData) => {
  return axios.post(`${API_BASE}/signup`, userData);
};

export const login = async (credentials) => {
  return axios.post(`${API_BASE}/login`, credentials);
};
