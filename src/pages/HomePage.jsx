import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { DURACAO_ALVO } from '../data/exercicios';

const ROTINAS = [
  { id: 'aquecimento', nome: 'Aquecimento', desc: 'Antes de pegar o skate', emoji: '🔥', gradient: 'var(--gradient-warmup)' },
  { id: 'alongamento', nome: 'Alongamento', desc: 'Mobilidade e flexibilidade', emoji: '🤸', gradient: 'var(--gradient-stretch)' },
  { id: 'forca', nome: 'Fortalecimento', desc: 'Potência pros pops e manobras', emoji: '💪', gradient: 'var(--gradient-strength)' },
];

export default function HomePage() {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const nivel = profile?.nivel || 'iniciante';

  return (
    <div className="page" style={{ paddingTop: 32, paddingBottom: 48 }}>
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{ color: 'var(--color-text-muted)' }}>E aí, {profile?.nome || 'skatista'} 👋</p>
            <h1 style={{ fontSize: 30, fontWeight: 800, marginTop: 2 }}>Bora treinar</h1>
          </div>
          <button
            onClick={signOut}
            style={{ background: 'none', border: 'none', color: 'var(--color-text-faint)', fontSize: 13, cursor: 'pointer' }}
          >
            Sair
          </button>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
          <span className="badge">{profile?.stance === 'goofy' ? 'Goofy' : 'Regular'}</span>
          <span className="badge">{nivel.charAt(0).toUpperCase() + nivel.slice(1)}</span>
        </div>
      </div>

      <button
        onClick={() => navigate(`/treino-completo?nivel=${nivel}`)}
        style={{
          border: 'none',
          borderRadius: 'var(--radius-xl)',
          padding: 20,
          textAlign: 'left',
          background: 'var(--gradient-primary)',
          cursor: 'pointer',
          marginBottom: 8,
        }}
      >
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12, fontWeight: 800, letterSpacing: 1 }}>
          TREINO DO DIA
        </p>
        <p style={{ color: '#fff', fontSize: 20, fontWeight: 800, marginTop: 6 }}>
          Rolê mais suave começa aqui
        </p>
        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 13, marginTop: 6 }}>
          Aquecimento + Alongamento + Força · ~25 min
        </p>
      </button>

      <h3 style={{ fontSize: 18, fontWeight: 700, marginTop: 28, marginBottom: 14 }}>
        Rotinas por categoria
      </h3>

      {ROTINAS.map((rotina) => {
        const qtd = DURACAO_ALVO[nivel][rotina.id];
        return (
          <button
            key={rotina.id}
            onClick={() => navigate(`/rotina/${rotina.id}?nivel=${nivel}`)}
            className="card"
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '100%',
              textAlign: 'left',
              border: 'none',
              cursor: 'pointer',
              gap: 14,
              marginBottom: 12,
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 'var(--radius-md)',
                background: rotina.gradient,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 24,
                flexShrink: 0,
              }}
            >
              {rotina.emoji}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 16 }}>{rotina.nome}</div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>{rotina.desc}</div>
              <div style={{ color: 'var(--color-text-faint)', fontSize: 12, marginTop: 4 }}>
                {qtd} exercícios · nível {nivel}
              </div>
            </div>
            <span style={{ color: 'var(--color-text-faint)', fontSize: 26 }}>›</span>
          </button>
        );
      })}

      <button
        onClick={() => navigate('/biblioteca')}
        className="card"
        style={{
          width: '100%',
          textAlign: 'left',
          border: '1px solid var(--color-border)',
          background: 'var(--color-bg-elevated)',
          cursor: 'pointer',
          marginTop: 4,
        }}
      >
        <div style={{ fontWeight: 700, fontSize: 16 }}>📚 Biblioteca de exercícios</div>
        <div style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>
          Monte seu próprio treino escolhendo os exercícios
        </div>
      </button>
    </div>
  );
}
