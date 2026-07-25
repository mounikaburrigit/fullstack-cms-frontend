import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const menus = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-slate-200">
      <div className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-3xl font-extrabold">
          <span className="text-blue-600">CMS</span>
          <span className="text-violet-600">Pro</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-10">
          {menus.map((menu) => (
            <NavLink
              key={menu.name}
              to={menu.path}
              className={({ isActive }) =>
                `font-medium transition ${
                  isActive
                    ? "text-blue-600"
                    : "text-slate-700 hover:text-violet-600"
                }`
              }
            >
              {menu.name}
            </NavLink>
          ))}
        </nav>

        {/* Login Button */}
        <div className="hidden lg:block">
          <button className="bg-gradient-to-r from-blue-600 to-violet-600 text-white px-6 py-3 rounded-xl font-medium hover:scale-105 transition">
            Login
          </button>
        </div>

        {/* Mobile Button */}
        <button
          className="lg:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t">

          {menus.map((menu) => (
            <NavLink
              key={menu.name}
              to={menu.path}
              onClick={() => setOpen(false)}
              className="block px-6 py-4 hover:bg-slate-100"
            >
              {menu.name}
            </NavLink>
          ))}

          <div className="p-6">
            <button className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white py-3 rounded-xl">
              Login
            </button>
          </div>

        </div>
      )}
    </header>
  );
};

export default Navbar;