import { useState } from "react";

export default function Novo() {
  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("");
  const [ano, setAno] = useState("");
  const [capa, setCapa] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const filmes = JSON.parse(localStorage.getItem("filmes")) || [];

    const novoFilme = {
      id: Date.now(),
      titulo: titulo.trim(),
      genero: genero.trim(),
      ano: parseInt(ano, 10),
      capa: capa.trim(),
    };

    localStorage.setItem("filmes", JSON.stringify([...filmes, novoFilme]));

    alert(`Filme cadastrado:\n• ${novoFilme.titulo} (${novoFilme.ano})`);

    setTitulo("");
    setGenero("");
    setAno("");
    setCapa("");
  }

  return (
    <div className="form-wrapper">
      <main className="form-container">
        <form onSubmit={handleSubmit} className="form-filme">
          <h2>Cadastrar Novo Filme</h2>

          <label>
            Título
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              required
              placeholder="Ex: Matrix"
            />
          </label>

          <label>
            Gênero
            <input
              type="text"
              value={genero}
              onChange={(e) => setGenero(e.target.value)}
              required
              placeholder="Ex: Ação"
            />
          </label>

          <label>
            Ano
            <input
              type="number"
              value={ano}
              onChange={(e) => setAno(e.target.value)}
              required
              placeholder="Ex: 1999"
              min="1900"
              max={new Date().getFullYear()}
            />
          </label>

          <label>
            URL da capa
            <input
              type="url"
              value={capa}
              onChange={(e) => setCapa(e.target.value)}
              required
              placeholder="Cole o link da imagem"
            />
          </label>

          <button type="submit" className="btn-submit">Cadastrar</button>
        </form>
      </main>
    </div>
  );
}
