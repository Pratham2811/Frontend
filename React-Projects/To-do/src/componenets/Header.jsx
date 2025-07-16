import React from "react";
import { Link } from "react-router-dom"; // Updated import for React Router v6

export const Header = () => {
  return (
    <header className="bg-gray-900 text-white p-4 flex justify-between items-center shadow-white shadow-2xl">
      <h1 className="text-slate-500 text-2xl font-mono">To-Do</h1>
      <nav>
        <ul className="flex items-center gap-4">
          <li className="mx-2">
            <Link
              to="/"
              className="hover:text-gray-400 transition duration-200"
            >
              Home
            </Link>
          </li>
          <li className="mx-2">
            <Link
              to="/help"
              className="hover:text-gray-400 transition duration-200"
            >
              Help
            </Link>
          </li>
          <li className="mx-2">
            <Link
              to="/contact"
              className="hover:text-gray-400 transition duration-200"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};
