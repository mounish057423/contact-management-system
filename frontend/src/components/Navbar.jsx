import React from 'react';

const Navbar = ({ title = 'Contact Management System', onAddClick }) => {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
            />
          </svg>
          <h1 className="text-xl font-bold">{title}</h1>
        </div>

        {onAddClick && (
          <button
            onClick={onAddClick}
            className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg font-semibold transition-colors flex items-center space-x-2"
            aria-label="Add new contact"
          >
            <span>+</span>
            <span>Add Contact</span>
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
