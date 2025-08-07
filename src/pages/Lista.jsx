import React, { useEffect, useState } from "react";
import "./Lista.css";

export default function Lista({ busca, filmes }) {
  const [resultados, setResultados] = useState([]);
  const [generoSelecionado, setGeneroSelecionado] = useState("Todos");

  useEffect(() => {
    if (!busca || busca.trim() === "") {
      setResultados([]);
      return;
    }

    fetch(`https://www.omdbapi.com/?apikey=998807c7&s=${encodeURIComponent(busca)}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.Response === "True") {
          setResultados(data.Search);
        } else {
          setResultados([]);
        }
      });
  }, [busca]);

  const filmesParaExibir = busca ? resultados : filmes;

  // 🧹 Extrair gêneros únicos
  const generos = [
    "Todos",
    ...new Set(
      filmesParaExibir
        .map((filme) => filme.genero || filme.Type || "Desconhecido")
        .filter((g) => g && g !== "N/A")
    ),
  ];

  // 🧪 Filtrar por gênero
  const filmesFiltrados =
    generoSelecionado === "Todos"
      ? filmesParaExibir
      : filmesParaExibir.filter(
          (filme) =>
            (filme.genero || filme.Type || "").toLowerCase() === generoSelecionado.toLowerCase()
        );

  return (
    <div>
      <div className="filtro-container">
        <label htmlFor="genero">Filtrar por gênero:</label>
        <select
          id="genero"
          value={generoSelecionado}
          onChange={(e) => setGeneroSelecionado(e.target.value)}
        >
          {generos.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <div className="lista-container">
        {filmesFiltrados.length === 0 ? (
          <p style={{ color: "#fff", textAlign: "center" }}>Nenhum filme encontrado.</p>
        ) : (
          filmesFiltrados.map((filme) => (
            <div className="filme-card" key={filme.imdbID || filme.id}>
              <img
                src={
                  filme.Poster && filme.Poster !== "N/A"
                    ? filme.Poster
                    : filme.capa || "https://via.placeholder.com/200x300?text=Sem+Capa"
                }
                alt={filme.Title || filme.titulo}
              />
              <h3>{filme.Title || filme.titulo}</h3>
              <p>{filme.Year || filme.ano}</p>
              <p>{filme.genero || filme.Type}</p>

              <div className="filme-card">
  <img src={filme.capa} alt={`Capa de ${filme.titulo}`} />
  <h3>{filme.titulo} ({filme.ano})</h3>
  <p>{filme.genero}</p>
</div>

            </div>
          ))
        )}
      </div>
    </div>
  );
}



/*import { useEffect, useState } from 'react';

export default function Lista() {
  const [filmes, setFilmes] = useState([]);
  const [busca, setBusca] = useState('');

  useEffect(() => {
  fetch('https://ghibliapi.vercel.app/films')
    .then(resposta => resposta.json())
    .then(dados => {
      console.log(dados); // 👈 Verifique no console se os filmes aparecem
      setFilmes(dados);
    })
    .catch(erro => console.error('Erro ao buscar filmes:', erro));
}, [])

const filmesFiltrados = filmes.filter(filme =>
  filme.title?.toLowerCase().includes(busca.toLowerCase())
);



  return (
    <div>
      <h1>Filmes Ghibli</h1>
   <input
  type="text"
  placeholder="Buscar filme..."
  value={busca}
  onChange={(e) => {
    console.log(e.target.value); 
    setBusca(e.target.value);
  }}
/>

      /

      <ul>
        {filmesFiltrados.map(filme => (
          <li key={filme.id}>
            <strong>{filme.title}</strong> — {filme.release_date}
          </li>
        ))}
      </ul>
    </div>
  );
}
*/