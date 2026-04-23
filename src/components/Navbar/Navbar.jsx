import React from "react";
import NavbarBrand from "./NavbarBrand";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="d-flex  justify-content-between align-items-center px-4 py-3 border-buttom w-100 h-100 nav">
      <NavbarBrand />
    </nav>
  );
};

export default Navbar;
