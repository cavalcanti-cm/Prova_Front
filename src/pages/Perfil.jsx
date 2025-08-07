import { useEffect, useState } from "react";
import "./Perfil.css";

export default function Perfil() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const salvo = JSON.parse(localStorage.getItem("usuarioLogado"));
    if (!salvo) return;
    setUser(salvo);
  }, []);

  if (!user) return <p>Você precisa fazer login.</p>;

  return (
    <div className="perfil-container" style={{ color: "#222" }}>
      <h2>Perfil do Usuário</h2>
      <p>
        <strong>E-mail:</strong> {user.email}
      </p>
      <p>
        <strong>Função:</strong> Cinéfilo apaixonado
      </p>
      <p>
        <strong>Filmes favoritos:</strong> Matrix, O Senhor dos Anéis, Interestelar
      </p>
    </div>
  );
}
