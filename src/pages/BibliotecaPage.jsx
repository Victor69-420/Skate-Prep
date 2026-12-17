import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { EXERCICIOS, CATEGORIAS } from '../data/exercicios';

const FILTROS = [
  { id: 'todas', label: 'Todas' },
  { id: 'aquecimento', label: '🔥 Aquecimento' },
  { id: 'alongamento', label: '🤸 Alongamento' },
  { id: 'forca', label: '💪 Força' },
];

export default function BibliotecaPage() {
  const navigate = useNavigate();
  const [filtro, setFiltro] = useState('todas');
  const [busca, setBusca] = useState('');
  const [selecionados, setSelecionados] = useState([]);

  const filtrados = useMemo(() => {
    return EXERCICIOS.filter((ex) => {
      const matchCat = filtro === 'todas' || ex.categoria === filtro;
      const matchBusca = ex.nome.toLowerCase().includes(busca.toLowerCase());
      return matchCat && matchBusca;
    });
  }, [filtro, busca]);

  function toggle(id) {
    setSelecionados((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  return (
    <div className="page" style={{ paddingTop: 32, paddingBottom: selecionados.length ? 100 : 24 }}>
      <button
        onClick={() => navigate(-1)}
        style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontWeight: 600, fontSize: 15, marginBottom: 14, cursor: 'pointer', textAlign: 'left' }}
      >
        ‹ Voltar
      </button>
      <h1 style={{ fontSize: 28, fontWeight: 800 }}>Biblioteca</h1>
      <p style={{ color: 'var(--color-text-muted)', marginTop: 4, marginBottom: 16 }}>
        Monte seu próprio treino
      </p>

      <input
        className="input"
        placeholder="Buscar exercício..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
      />

      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 12, marginBottom: 8 }}>
        {FILTROS.map((f) => (
          <button
            key={f.id}
            onClick={() => setFiltro(f.id)}
            style={{
              flexShrink: 0,
              padding: '8px 14px',
              borderRadius: 'var(--radius-pill)',
              border: 'none',
              background: filtro === f.id ? 'var(--color-primary)' : 'var(--color-bg-card)',
              color: filtro === f.id ? '#fff' : 'var(--color-text-muted)',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div>
        {filtrados.map((ex) => {
          const marcado = selecionados.includes(ex.id);
          const catInfo = CATEGORIAS[ex.categoria];
          return (
            <button
              key={ex.id}
              onClick={() => toggle(ex.id)}
              className="card"
              style={{
                display: 'flex',
                width: '100%',
                textAlign: 'left',
                border: `2px solid ${marcado ? 'var(--color-primary)' : 'transparent'}`,
                background: marcado ? 'var(--color-bg-elevated)' : 'var(--color-bg-card)',
                cursor: 'pointer',
                gap: 12,
                marginBottom: 12,
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>
                  {catInfo.icone} {ex.nome}
                </div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: 13, lineHeight: 1.4 }}>
                  {ex.descricao}
                </div>
                <div style={{ color: 'var(--color-text-faint)', fontSize: 12, marginTop: 6 }}>
                  {ex.duracaoSeg ? `${ex.duracaoSeg}s` : `${ex.series}x ${ex.reps}`} · nível mín. {ex.niveis[0]}
                </div>
              </div>
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 6,
                  border: `2px solid ${marcado ? 'var(--color-primary)' : 'var(--color-border)'}`,
                  background: marcado ? 'var(--color-primary)' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: 13,
                }}
              >
                {marcado && '✓'}
              </div>
            </button>
          );
        })}
      </div>

      {selecionados.length > 0 && (
        <div
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            padding: 20,
            background: 'var(--color-bg)',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div style={{ maxWidth: 480, width: '100%' }}>
            <button
              className="btn-primary"
              onClick={() => navigate('/treino-personalizado', { state: { exercicioIds: selecionados } })}
            >
              Treinar com {selecionados.length} exercício{selecionados.length > 1 ? 's' : ''}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
