import React, { useState } from "react";
import { Routes, Route } from "react-router-dom"; 
import Home from "./pages/Home";
import Lista from "./pages/Lista";
import Novo from "./pages/Novo";
import Navbar from "./components/Navbar";
import Perfil from "./pages/Perfil";
import Login from "./pages/Login_Temp";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [busca, setBusca] = useState("");

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home busca={busca} setBusca={setBusca} />} />
        <Route path="/lista" element={<Lista busca={busca} />} />
        <Route path="/novo" element={<Novo />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  );
}
