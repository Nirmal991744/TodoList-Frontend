import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import TodoList from "./components/Todos/TodoList";
import TodoForm from "./components/Todos/TodoForm";
import Profile from "./components/Profile";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route element={<Layout />}>
        <Route path="/todos" element={<TodoList />} />
        <Route path="/add" element={<TodoForm />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/logout" element={<div>Logging out...</div>} />
      </Route>
    </Routes>
  );
}

export default App;
