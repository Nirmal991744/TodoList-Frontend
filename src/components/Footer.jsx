import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 py-6 border-t">
      <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0 text-center md:text-left">
          <h4 className="text-lg font-semibold text-green-700">Nirmal Kumar</h4>
          <p className="text-sm">Todo App built with 💚 React & Tailwind</p>
        </div>

        <div className="flex space-x-4">
          <a
            href="mailto:nirmal@example.com"
            className="hover:text-green-600 transition"
          >
            📧 Email
          </a>
          <a
            href="https://github.com/Nirmal991744"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-600 transition"
          >
            🐙 GitHub
          </a>
          <a
            href="https://linkedin.com/in/nirmal991744"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-600 transition"
          >
            💼 LinkedIn
          </a>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 mt-4">
        © {new Date().getFullYear()} Mukesh Pandey. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
