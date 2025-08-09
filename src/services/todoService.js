// services/todoService.js
import axios from "axios";

const API_BASE = "https://todolist-backend-iln0.onrender.com/api/todos";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return { headers: { Authorization: `Bearer ${token}` } };
};

export const fetchTodos = () => axios.get(API_BASE, getAuthHeaders());
export const addTodo = (data) => axios.post(API_BASE, data, getAuthHeaders());
export const updateTodo = (id, data) => axios.put(`${API_BASE}/${id}`, data, getAuthHeaders());
export const deleteTodo = (id) => axios.delete(`${API_BASE}/${id}`, getAuthHeaders());
