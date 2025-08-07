import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'camila@email.com' && senha === '123456') {
      localStorage.setItem("usuarioLogado", JSON.stringify({
        nome: "Camila",
        email: "camila@email.com"
      }));
      setErro('');
      alert('Login bem-sucedido!');
      navigate("/dashboard"); // redireciona para o dashboard
    } else {
      setErro('Email ou senha incorretos');
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin} className="login-form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="login-input"
          required
        />
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          className="login-input"
          required
        />
        <button type="submit" className="login-button">Entrar</button>
        {erro && <p className="login-erro">{erro}</p>}
      </form>
    </div>
  );
}
