import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <ul className="navbar-menu">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/perfil">Perfil</Link></li>
        <li><Link to="/novo">Novo Filme</Link></li>
      </ul>
    </nav>
  );
}