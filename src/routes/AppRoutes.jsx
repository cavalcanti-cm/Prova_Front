import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home'
import Lista from '../pages/Lista'
import Novo from '../pages/Novo'
import Editar from '../pages/Editar'
import Login from '../pages/Login_Temp'
import Perfil from '../pages/Perfil';
// ...
<Route path="/novo" element={<Novo />} />
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/lista" element={<Lista />} />
      <Route path="/novo" element={<Novo />} />
      <Route path="/editar" element={<Editar />} />
      <Route path="/login" element={<Login />} />
      <Route path="/perfil" element={<Perfil />} />
    </Routes>
  );
}
