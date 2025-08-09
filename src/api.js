import axios from "axios";

export const API = axios.create({
  baseURL: "https://todolist-backend-iln0.onrender.com",
});

// Add token to requests if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
