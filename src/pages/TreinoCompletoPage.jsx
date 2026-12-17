import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { montarRotina, CATEGORIAS } from '../data/exercicios';

export default function TreinoCompletoPage() {
  const [searchParams] = useSearchParams();
  const nivel = searchParams.get('nivel') || 'iniciante';
  const navigate = useNavigate();

  const blocos = ['aquecimento', 'alongamento', 'forca'].map((categoria) => ({
    categoria,
    info: CATEGORIAS[categoria],
    exercicios: montarRotina(categoria, nivel),
  }));

  const total = blocos.reduce((acc, b) => acc + b.exercicios.length, 0);

  return (
    <div className="page" style={{ paddingTop: 32, paddingBottom: 40 }}>
      <button
        onClick={() => navigate(-1)}
        style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontWeight: 600, fontSize: 15, marginBottom: 14, cursor: 'pointer', textAlign: 'left' }}
      >
        ‹ Voltar
      </button>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>Treino do dia</h1>
      <p style={{ color: 'var(--color-text-muted)', marginTop: 6, marginBottom: 20 }}>
        {total} exercícios · 3 blocos · nível {nivel}
      </p>

      {blocos.map((bloco, i) => (
        <div key={bloco.categoria} className="card" style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
            <span
              style={{
                width: 26, height: 26, borderRadius: 13,
                background: 'var(--color-bg-elevated)', color: 'var(--color-primary)',
                textAlign: 'center', lineHeight: '26px', fontWeight: 800, flexShrink: 0,
              }}
            >
              {i + 1}
            </span>
            <div>
              <div style={{ fontWeight: 700, fontSize: 16 }}>
                {bloco.info.icone} {bloco.info.label}
              </div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>
                {bloco.exercicios.length} exercícios
              </div>
            </div>
          </div>
          {bloco.exercicios.map((ex) => (
            <p key={ex.id} style={{ color: 'var(--color-text-muted)', fontSize: 14, marginLeft: 38, marginBottom: 4 }}>
              • {ex.nome}
            </p>
          ))}
        </div>
      ))}

      <button
        className="btn-primary"
        style={{ marginTop: 12 }}
        onClick={() => navigate(`/rotina/aquecimento?nivel=${nivel}`)}
      >
        Começar treino completo
      </button>

      <p style={{ color: 'var(--color-text-faint)', fontSize: 13, textAlign: 'center', marginTop: 20, lineHeight: 1.5 }}>
        💡 Dica: faça esse treino completo 20-30 min antes do rolê para reduzir risco de lesão e render mais nas manobras.
      </p>
    </div>
  );
}
