import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-blue-700 text-white px-4 py-3 shadow-md">
      <div className="flex items-center justify-between">
        <div className="text-xl font-bold">🧠 TodoApp</div>

        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        <ul className="hidden md:flex space-x-6">
          <li>
            <Link to="/todos" className="hover:text-gray-300">
              Todo List
            </Link>
          </li>
          <li>
            <Link to="/add" className="hover:text-gray-300">
              Add Todo
            </Link>
          </li>
          <li>
            <Link to="/profile" className="hover:text-gray-300">
              Profile
            </Link>
          </li>
          <li>
            <Link to="/logout" className="hover:text-gray-300">
              Logout
            </Link>
          </li>
        </ul>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="mt-3 space-y-2 md:hidden">
          <li>
            <Link to="/todos" className="block hover:text-gray-300">
              Todo List
            </Link>
          </li>
          <li>
            <Link to="/add" className="block hover:text-gray-300">
              Add Todo
            </Link>
          </li>
          <li>
            <Link to="/profile" className="block hover:text-gray-300">
              Profile
            </Link>
          </li>
          <li>
            <Link to="/logout" className="block hover:text-gray-300">
              Logout
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
