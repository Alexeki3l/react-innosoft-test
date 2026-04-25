import React from 'react';
import { useHistory } from 'react-router-dom';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

export function NotFound() {
  const history = useHistory();
  const { user } = useContext(AppContext);
  const goHome = () => history.push(user ? '/app/inicio' : '/login');

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(145deg,#0e1f33,#1C3557)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      <div className="text-center text-white">
        <div
          style={{
            fontSize: 140,
            fontWeight: 900,
            lineHeight: 1,
            color: '#C9A84C',
            letterSpacing: -4,
          }}
        >
          404
        </div>
        <h4 style={{ fontWeight: 700, marginBottom: 12 }}>Página no encontrada</h4>
        <p
          style={{
            opacity: 0.65,
            marginBottom: 36,
            maxWidth: 440,
            margin: '0 auto 36px',
          }}
        >
          La dirección que ingresaste no existe o fue removida del sistema.
        </p>
        <button
          className="btn fw-bold"
          style={{
            background: '#C9A84C',
            color: '#fff',
            borderRadius: 26,
            padding: '12px 40px',
            fontSize: 16,
          }}
          onClick={goHome}
        >
          <span className="material-icons" style={{ marginRight: 8, fontSize: 20, verticalAlign: 'middle' }}>
            home
          </span>
          Ir al Inicio
        </button>
      </div>
    </div>
  );
}
