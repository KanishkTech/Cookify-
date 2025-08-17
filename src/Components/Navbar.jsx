import { NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkStyles = ({ isActive }) =>
    isActive
      ? "text-white font-semibold border-b-2 border-yellow-300"
      : "text-green-50 hover:text-yellow-300 transition duration-200";

  return (
    <nav className="bg-gradient-to-r from-green-500 via-emerald-400 to-green-500 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo / Title */}
        <h1  className="text-2xl font-extrabold text-white tracking-wide flex items-center gap-2">
          🍴 <span><span className="text-yellow-300">Cookify </span></span>
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-sm sm:text-base">
          <NavLink to="/" className={navLinkStyles}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkStyles}>
            About
          </NavLink>
          <NavLink to="/recipes" className={navLinkStyles}>
            Recipes
          </NavLink>
          <NavLink to='/Favorite' className={navLinkStyles}>
          Favorite
          </NavLink>
          <NavLink to="/create" className={navLinkStyles}>
            Create
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Links */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center gap-4 py-4 bg-emerald-700 text-lg">
          <NavLink
            to="/"
            className={navLinkStyles}
            onClick={() => setIsOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={navLinkStyles}
            onClick={() => setIsOpen(false)}
          >
            About
          </NavLink>
          <NavLink
            to="/recipes"
            className={navLinkStyles}
            onClick={() => setIsOpen(false)}
          >
            Recipes
          </NavLink>
          <NavLink
            to="/create"
            className={navLinkStyles}
            onClick={() => setIsOpen(false)}
          >
            Create
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
