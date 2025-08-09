import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { fetchTodos } from "../../services/todoService";
import TodoItem from "./TodoItem";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllTodos = async () => {
      try {
        const res = await fetchTodos();
        console.log("Fetched todos:", res.data); // Debug log
        setTodos(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Error fetching todos:", err);
        toast.error("Failed to load todos");
      } finally {
        setLoading(false);
      }
    };

    fetchAllTodos();
  }, []);

  return (
    <div className="max-w-xl mx-auto mt-10 px-4">
      <h2 className="text-3xl font-bold text-center mb-6 text-green-700">
        My Todos
      </h2>

      {loading ? (
        <div className="flex justify-center items-center py-10">
          <svg
            className="animate-spin h-8 w-8 text-green-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8H4z"
            ></path>
          </svg>
        </div>
      ) : todos.length === 0 ? (
        <p className="text-center text-gray-500">No todos found.</p>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo._id}
            todo={todo}
            onUpdate={(updated) =>
              setTodos((prev) =>
                prev.map((t) => (t._id === updated._id ? updated : t))
              )
            }
            onDelete={(id) =>
              setTodos((prev) => prev.filter((t) => t._id !== id))
            }
          />
        ))
      )}
    </div>
  );
}

export default TodoList;
