import React from 'react';


export default function Informacoes({ filme }) {
  return (
    <div>
      <h2>{filme.titulo}</h2>
      <p>Gênero: {filme.genero}</p>
      <p>Ano: {filme.ano}</p>
    </div>
  );
}
