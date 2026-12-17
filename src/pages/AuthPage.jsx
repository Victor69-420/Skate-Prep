import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function AuthPage() {
  const { signIn, signUp } = useAuth();
  const [modo, setModo] = useState('login');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro('');
    if (!email || !senha) {
      setErro('Preencha email e senha');
      return;
    }
    setLoading(true);
    const { error } =
      modo === 'login'
        ? await signIn(email, senha)
        : await signUp(email, senha, nome);
    setLoading(false);
    if (error) setErro(error.message);
  }

  return (
    <div
      className="page"
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        paddingTop: 40,
        paddingBottom: 40,
      }}
    >
      <div style={{ fontSize: 56, marginBottom: 8 }}>🛹</div>
      <h1 style={{ fontSize: 32, fontWeight: 800 }}>Skate Prep</h1>
      <p style={{ color: 'var(--color-text-muted)', marginTop: 8, marginBottom: 32 }}>
        Aquecimento, alongamento e força pro seu rolê
      </p>

      <form onSubmit={handleSubmit} style={{ width: '100%' }}>
        {modo === 'cadastro' && (
          <input
            className="input"
            placeholder="Seu nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        )}
        <input
          className="input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoCapitalize="none"
        />
        <input
          className="input"
          type="password"
          placeholder="Senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        {!!erro && (
          <p style={{ color: 'var(--color-danger)', fontSize: 13, marginBottom: 12 }}>{erro}</p>
        )}

        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? 'Aguarde...' : modo === 'login' ? 'Entrar' : 'Criar conta'}
        </button>
      </form>

      <button
        onClick={() => setModo(modo === 'login' ? 'cadastro' : 'login')}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--color-text-muted)',
          marginTop: 24,
          fontSize: 14,
          cursor: 'pointer',
        }}
      >
        {modo === 'login' ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Entrar'}
      </button>
    </div>
  );
}
