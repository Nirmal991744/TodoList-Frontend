import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addTodo } from "../../services/todoService";
import toast from "react-hot-toast";

function TodoForm({ onAdd }) {
  const [form, setForm] = useState({ title: "", description: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error("Title is required");
      return;
    }

    try {
      const res = await addTodo(form);
      toast.success("✅ Todo added successfully!");
      onAdd && onAdd(res.data); // optional callback
      setForm({ title: "", description: "" });
      setTimeout(() => navigate("/todos"), 1000); // redirect after toast
    } catch (err) {
      console.error("Add todo error:", err);
      toast.error("❌ Failed to add todo");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-10 bg-white shadow-md rounded-lg p-6"
    >
      <h2 className="text-2xl font-semibold text-green-700 mb-4 text-center">
        Add New Todo
      </h2>

      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Title"
        className="w-full mb-4 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-400"
      />

      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Description"
        rows="4"
        className="w-full mb-4 px-4 py-2 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-green-400"
      />

      <button
        type="submit"
        className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition duration-200"
      >
        ➕ Add Todo
      </button>
    </form>
  );
}

export default TodoForm;
