import React from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <nav className="bg-black shadow-md fixed w-full z-50 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 ">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold text-white">
              ShoeStore
            </Link>
          </div>

          {/* Menu */}
          <div className="hidden md:flex md:items-center space-x-6">
            <h1 className="text-white font-bold">Home</h1>
              
            
            <Link
              to="/shop"
              className="text-white hover:text-indigo-600 font-medium transition"
            >
              Shop
            </Link>
            <Link
              to="/about"
              className="text-white hover:text-indigo-600 font-medium transition"
            >
              About
            </Link>
            <Link
              to="/contact"
              className="text-white hover:text-indigo-600   font-medium transition"
            >
              Contact
            </Link>
            <Link
              to="/dashboard"
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-500 transition"
            >
            logout
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button className="text-gray-700 hover:text-indigo-600 focus:outline-none">
              {/* hamburger icon */}
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;