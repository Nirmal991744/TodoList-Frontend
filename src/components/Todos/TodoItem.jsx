import React from "react";
import { updateTodo, deleteTodo } from "../../services/todoService";
import toast from "react-hot-toast";

function TodoItem({ todo, onUpdate, onDelete }) {
  const toggleComplete = async () => {
    try {
      const res = await updateTodo(todo._id, { completed: !todo.completed });
      onUpdate(res.data);
    } catch {
      toast.error("Failed to update");
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTodo(todo._id);
      onDelete(todo._id);
    } catch {
      toast.error("Failed to delete");
    }
  };

  return (
    <div className="bg-white p-5 rounded-xl shadow-md mb-4 flex justify-between items-center border border-gray-200 hover:shadow-lg transition duration-300">
      <div>
        <h3
          className={`text-xl font-semibold ${
            todo.completed ? "line-through text-gray-400" : "text-gray-800"
          }`}
        >
          {todo.title}
        </h3>
        <p className="text-sm text-gray-600 mt-1">{todo.description}</p>
      </div>
      <div className="flex gap-3">
        <button
          onClick={toggleComplete}
          className="px-3 py-1 text-sm font-medium text-white bg-blue-500 rounded hover:bg-blue-600 transition"
        >
          {todo.completed ? "Undo" : "Complete"}
        </button>
        <button
          onClick={handleDelete}
          className="px-3 py-1 text-sm font-medium text-white bg-red-500 rounded hover:bg-red-600 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
