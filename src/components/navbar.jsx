import React from "react";
import { Link } from "react-router-dom";

const Navbar = ({ cartCount }) => {
  return (
    <nav className="bg-blue-900 text-white p-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">React Store</Link>
      <Link to="/cart" className="bg-white text-blue-600 px-4 py-2 rounded">
        Cart ({cartCount})
      </Link>
    </nav>
  );
};

export default Navbar;
