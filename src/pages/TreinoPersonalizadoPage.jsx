import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getExercicioPorId, CATEGORIAS } from '../data/exercicios';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

export default function TreinoPersonalizadoPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { session } = useAuth();
  const exercicioIds = location.state?.exercicioIds || [];
  const exercicios = exercicioIds.map(getExercicioPorId).filter(Boolean);

  const [indice, setIndice] = useState(0);
  const exercicioAtual = exercicios[indice];
  const temTimer = exercicioAtual && exercicioAtual.categoria !== 'forca';
  const [segundosRestantes, setSegundosRestantes] = useState(exercicioAtual?.duracaoSeg || 0);
  const [pausado, setPausado] = useState(false);
  const [concluido, setConcluido] = useState(false);
  const inicioRef = useRef(Date.now());

  const ultimoExercicio = indice === exercicios.length - 1;

  useEffect(() => {
    if (!temTimer || pausado || concluido || !exercicios.length) return;
    if (segundosRestantes <= 0) {
      avancar();
      return;
    }
    const t = setTimeout(() => setSegundosRestantes((s) => s - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [segundosRestantes, pausado, concluido]);

  function avancar() {
    if (ultimoExercicio) {
      finalizar();
      return;
    }
    const prox = indice + 1;
    setIndice(prox);
    setSegundosRestantes(exercicios[prox]?.duracaoSeg || 0);
  }

  function voltar() {
    if (indice === 0) return;
    const ant = indice - 1;
    setIndice(ant);
    setSegundosRestantes(exercicios[ant]?.duracaoSeg || 0);
  }

  async function finalizar() {
    setConcluido(true);
    const duracao = Math.round((Date.now() - inicioRef.current) / 1000);
    if (session) {
      await supabase.from('treinos_concluidos').insert({
        user_id: session.user.id,
        rotina_id: 'personalizado',
        rotina_nome: 'Treino personalizado',
        duracao_segundos: duracao,
      });
    }
  }

  if (!exercicios.length) {
    return (
      <div className="page" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <p>Nenhum exercício selecionado.</p>
        <button className="btn-secondary" style={{ marginTop: 16 }} onClick={() => navigate('/biblioteca')}>
          Voltar à biblioteca
        </button>
      </div>
    );
  }

  if (concluido) {
    return (
      <div className="page" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center', background: 'var(--gradient-primary)' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🛹</div>
        <h1 style={{ color: '#fff', fontSize: 28, fontWeight: 800 }}>Treino concluído!</h1>
        <button
          onClick={() => navigate('/')}
          style={{ background: 'rgba(0,0,0,0.3)', border: 'none', color: '#fff', fontWeight: 700, padding: '14px 28px', borderRadius: 'var(--radius-pill)', cursor: 'pointer', marginTop: 20 }}
        >
          Voltar ao início
        </button>
      </div>
    );
  }

  const catInfo = CATEGORIAS[exercicioAtual.categoria];
  const minutos = Math.floor(segundosRestantes / 60);
  const segs = segundosRestantes % 60;

  return (
    <div className="page" style={{ paddingTop: 20, paddingBottom: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', color: 'var(--color-text-muted)', fontSize: 22, cursor: 'pointer' }}>✕</button>
        <span style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>{indice + 1} de {exercicios.length}</span>
        <div style={{ width: 22 }} />
      </div>

      <div style={{ height: 4, background: 'var(--color-border)', borderRadius: 2 }}>
        <div style={{ height: 4, borderRadius: 2, background: 'var(--color-primary)', width: `${((indice + 1) / exercicios.length) * 100}%`, transition: 'width 0.3s' }} />
      </div>

      <div style={{ flex: 1, paddingTop: 24, overflowY: 'auto' }}>
        <p style={{ color: 'var(--color-text-muted)', fontWeight: 700, fontSize: 14, marginBottom: 8 }}>
          {catInfo.icone} {catInfo.label}
        </p>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 10 }}>{exercicioAtual.nome}</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 15, lineHeight: 1.5 }}>{exercicioAtual.descricao}</p>

        {exercicioAtual.stanceNota && (
          <div style={{ background: 'var(--color-bg-elevated)', borderLeft: '3px solid var(--color-secondary)', padding: 14, borderRadius: 'var(--radius-sm)', marginTop: 16 }}>
            <p style={{ color: 'var(--color-secondary)', fontSize: 13, lineHeight: 1.5 }}>💡 {exercicioAtual.stanceNota}</p>
          </div>
        )}

        {temTimer ? (
          <div style={{ textAlign: 'center', margin: '32px 0' }}>
            <div style={{ fontSize: 60, fontWeight: 800, color: 'var(--color-primary)', fontVariantNumeric: 'tabular-nums' }}>
              {minutos}:{segs.toString().padStart(2, '0')}
            </div>
            <button onClick={() => setPausado(!pausado)} style={{ background: 'none', border: 'none', color: 'var(--color-text-muted)', fontWeight: 600, marginTop: 8, cursor: 'pointer' }}>
              {pausado ? '▶ Retomar' : '⏸ Pausar'}
            </button>
          </div>
        ) : (
          <div className="card" style={{ textAlign: 'center', margin: '32px 0', padding: 24 }}>
            <span style={{ fontSize: 26, fontWeight: 800, color: 'var(--color-strength)' }}>
              {exercicioAtual.series} séries × {exercicioAtual.reps}
            </span>
          </div>
        )}

        <div>
          {exercicioAtual.instrucoes.map((passo, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 14 }}>
              <span style={{ width: 22, height: 22, borderRadius: 11, background: 'var(--color-bg-card)', color: 'var(--color-primary)', fontSize: 12, fontWeight: 700, textAlign: 'center', lineHeight: '22px', flexShrink: 0 }}>
                {i + 1}
              </span>
              <span style={{ color: 'var(--color-text-muted)', fontSize: 14, lineHeight: 1.5 }}>{passo}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, paddingTop: 12 }}>
        <button onClick={voltar} disabled={indice === 0} className="btn-secondary" style={{ flex: 1 }}>Anterior</button>
        <button onClick={avancar} className="btn-primary" style={{ flex: 2 }}>{ultimoExercicio ? 'Finalizar' : 'Próximo'}</button>
      </div>
    </div>
  );
}
