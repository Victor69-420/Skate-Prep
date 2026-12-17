import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const STANCES = [
  { id: 'regular', label: 'Regular', desc: 'Pé esquerdo na frente' },
  { id: 'goofy', label: 'Goofy', desc: 'Pé direito na frente' },
];

const NIVEIS = [
  { id: 'iniciante', label: 'Iniciante', desc: 'Comecei há pouco tempo' },
  { id: 'amador', label: 'Amador', desc: 'Ando com frequência, manobras básicas' },
  { id: 'avancado', label: 'Avançado', desc: 'Manobras técnicas, treino sério' },
];

const OBJETIVOS = [
  { id: 'mobilidade', label: 'Mobilidade', desc: 'Soltar o corpo, mais fluidez' },
  { id: 'forca', label: 'Força', desc: 'Mais potência pros pops e manobras' },
  { id: 'equilibrio', label: 'Equilíbrio', desc: 'Estabilidade e propriocepção' },
  { id: 'geral', label: 'Geral', desc: 'Um pouco de tudo' },
];

export default function OnboardingPage() {
  const { updateProfile } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [stance, setStance] = useState(null);
  const [nivel, setNivel] = useState(null);
  const [objetivo, setObjetivo] = useState(null);
  const [saving, setSaving] = useState(false);

  const steps = [
    { title: 'Qual sua base?', subtitle: 'Isso ajusta dicas específicas de equilíbrio e força nos treinos', options: STANCES, value: stance, setValue: setStance },
    { title: 'Qual seu nível no skate?', subtitle: 'Vamos ajustar a intensidade e complexidade dos treinos', options: NIVEIS, value: nivel, setValue: setNivel },
    { title: 'Qual seu foco principal?', subtitle: 'Você pode mudar isso depois', options: OBJETIVOS, value: objetivo, setValue: setObjetivo },
  ];

  const current = steps[step];
  const isLast = step === steps.length - 1;
  const canAdvance = !!current.value;

  async function handleNext() {
    if (!isLast) {
      setStep(step + 1);
      return;
    }
    setSaving(true);
    await updateProfile({ stance, nivel, objetivo, dias_por_semana: 3 });
    setSaving(false);
    navigate('/', { replace: true });
  }

  return (
    <div className="page" style={{ paddingTop: 32, paddingBottom: 24 }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
        {steps.map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: 4,
              borderRadius: 2,
              background: i <= step ? 'var(--color-primary)' : 'var(--color-border)',
            }}
          />
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        <h1 style={{ fontSize: 28, fontWeight: 800 }}>{current.title}</h1>
        <p style={{ color: 'var(--color-text-muted)', marginTop: 8, marginBottom: 28 }}>
          {current.subtitle}
        </p>

        {current.options.map((opt) => {
          const selected = current.value === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => current.setValue(opt.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                width: '100%',
                textAlign: 'left',
                background: selected ? 'var(--color-bg-elevated)' : 'var(--color-bg-card)',
                border: `2px solid ${selected ? 'var(--color-primary)' : 'transparent'}`,
                borderRadius: 'var(--radius-lg)',
                padding: 16,
                marginBottom: 12,
                cursor: 'pointer',
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 17, fontWeight: 700, color: selected ? 'var(--color-primary)' : 'var(--color-text)' }}>
                  {opt.label}
                </div>
                <div style={{ fontSize: 14, color: 'var(--color-text-muted)', marginTop: 2 }}>
                  {opt.desc}
                </div>
              </div>
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  border: `2px solid ${selected ? 'var(--color-primary)' : 'var(--color-border)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {selected && (
                  <div style={{ width: 11, height: 11, borderRadius: 6, background: 'var(--color-primary)' }} />
                )}
              </div>
            </button>
          );
        })}
      </div>

      <button
        className="btn-primary"
        disabled={!canAdvance || saving}
        onClick={handleNext}
        style={{ marginTop: 16 }}
      >
        {saving ? 'Salvando...' : isLast ? 'Começar a treinar' : 'Continuar'}
      </button>
    </div>
  );
}
