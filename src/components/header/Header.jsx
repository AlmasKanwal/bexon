import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  return (
    <nav className="bg-gray-900 text-white fixed w-full top-0">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center p-4">

        <NavLink to="/" className="text-xl font-bold">
          Logo
        </NavLink>

        <ul className="flex gap-6">
          <li><NavLink to="/">Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/services">Services</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
          <li><NavLink to="/blog">Blog</NavLink></li>
        </ul>

      </div>
    </nav>
  );
};

export default Header;