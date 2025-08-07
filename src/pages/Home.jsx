import React, { useState, useEffect } from "react";
import "./Home.css";

const API_KEY = "998807c7";

function Home() {
  const [catalogo, setCatalogo] = useState([]);
  const [resultados, setResultados] = useState([]);
  const [busca, setBusca] = useState("");
  const [generoSelecionado, setGeneroSelecionado] = useState("Todos");
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    const dados = JSON.parse(localStorage.getItem("filmes")) || [];

    if (dados.length === 0) {
      const filmesPopulares = [
        { id: 1, titulo: "Minha Culpa", ano: 2023, genero: "Romance / Drama", capa: "/minha-culpa.jpg" },
        { id: 2, titulo: "Teen Wolf", ano: 2011, genero: "Sobrenatural / Ação", capa: "/teen-wolf.jpg" },
        { id: 3, titulo: "O Verão que Mudou Minha Vida", ano: 2022, genero: "Drama / Romance", capa: "/verao-mudou.jpg" },
        { id: 4, titulo: "Diários de um Vampiro", ano: 2009, genero: "Drama / Sobrenatural", capa: "/diarios-vampiro.jpg" },
        { id: 5, titulo: "O Diário da Princesa", ano: 2001, genero: "Comédia / Romance", capa: "/diario-princesa.jpg" }
      ];

      localStorage.setItem("filmes", JSON.stringify(filmesPopulares));
      setCatalogo(filmesPopulares);
    } else {
      const filmesUnicos = dados.filter(
        (filme, index, self) =>
          index === self.findIndex(f => f.titulo === filme.titulo)
      );
      setCatalogo(filmesUnicos);
    }
  }, []);

  useEffect(() => {
    async function buscarFilmePorTitulo() {
      if (busca.trim() === "") {
        setResultados([]);
        return;
      }

      setCarregando(true);

      try {
        const resposta = await fetch(
          `https://www.omdbapi.com/?t=${encodeURIComponent(busca)}&apikey=${API_KEY}`
        );
        const dados = await resposta.json();

        if (dados.Response === "True") {
          const filmeBuscado = {
            id: dados.imdbID,
            titulo: dados.Title,
            ano: dados.Year,
            genero: dados.Genre,
            capa: dados.Poster,
          };

          setResultados([filmeBuscado]);
        } else {
          setResultados([]);
        }
      } catch (erro) {
        console.error("Erro na busca:", erro);
        setResultados([]);
      }

      setCarregando(false);
    }

    buscarFilmePorTitulo();
  }, [busca]);

  // Apagar filme do catálogo ou dos resultados
  function removerFilme(id) {
    if (busca.trim() === "") {
      const novoCatalogo = catalogo.filter(f => f.id !== id);
      setCatalogo(novoCatalogo);
      localStorage.setItem("filmes", JSON.stringify(novoCatalogo));
    } else {
      const novosResultados = resultados.filter(f => f.id !== id);
      setResultados(novosResultados);
    }
  }

  const filmesFiltrados = (busca.trim() === "" ? catalogo : resultados).filter(f =>
    generoSelecionado === "Todos"
      ? true
      : f.genero.toLowerCase().includes(generoSelecionado.toLowerCase())
  );

  return (
    <div className="home-container">
      <h1 className="titulo">🎬 Cine Filmes</h1>

      <div className="filtros">
        <input
          type="text"
          placeholder="Buscar por título..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="input-busca"
        />

        <select
          value={generoSelecionado}
          onChange={(e) => setGeneroSelecionado(e.target.value)}
          className="select-genero"
        >
          <option value="Todos">Todos os Gêneros</option>
          <option value="Romance">Romance</option>
          <option value="Drama">Drama</option>
          <option value="Comédia">Comédia</option>
          <option value="Ação">Ação</option>
          <option value="Sobrenatural">Sobrenatural</option>
        </select>
      </div>

      {carregando && <p className="mensagem">🔎 Buscando filme...</p>}

      <ul className="lista-filmes">
        {filmesFiltrados.length === 0 ? (
          <p className="mensagem">😕 Nenhum filme encontrado</p>
        ) : (
          filmesFiltrados.map(filme => (
            <li key={filme.id} className="filme-card">
              <img src={filme.capa} alt={filme.titulo} />
              <h2>{filme.titulo}</h2>
              <p>{filme.ano} - {filme.genero}</p>
              <button onClick={() => removerFilme(filme.id)} className="btn-remover">
                🗑️ Remover
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default Home;
