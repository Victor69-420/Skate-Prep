import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import AuthPage from './pages/AuthPage';
import OnboardingPage from './pages/OnboardingPage';
import HomePage from './pages/HomePage';
import RotinaPage from './pages/RotinaPage';
import TreinoCompletoPage from './pages/TreinoCompletoPage';
import BibliotecaPage from './pages/BibliotecaPage';
import TreinoPersonalizadoPage from './pages/TreinoPersonalizadoPage';

function Gate({ children }) {
  const { session, profile, loading } = useAuth();

  if (loading) {
    return (
      <div className="page" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: 'var(--color-text-muted)' }}>Carregando...</div>
      </div>
    );
  }

  if (!session) return <AuthPage />;
  if (profile && !profile.nivel) return <OnboardingPage />;

  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Gate>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/rotina/:categoria" element={<RotinaPage />} />
            <Route path="/treino-completo" element={<TreinoCompletoPage />} />
            <Route path="/biblioteca" element={<BibliotecaPage />} />
            <Route path="/treino-personalizado" element={<TreinoPersonalizadoPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Gate>
      </BrowserRouter>
    </AuthProvider>
  );
}
