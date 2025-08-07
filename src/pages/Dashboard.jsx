import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [usuario, setUsuario] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const dados = localStorage.getItem("usuarioLogado");
    if (dados) {
      setUsuario(JSON.parse(dados));
    } else {
      navigate("/login");
    }
  }, []);

  return usuario ? (
    <div>
      <h1>Bem-vinda, {usuario.nome} 🎉</h1>
      <p>Email: {usuario.email}</p>
      <button onClick={() => {
        localStorage.removeItem("usuarioLogado");
        navigate("/login");
      }}>Sair</button>
    </div>
  ) : null;
}
