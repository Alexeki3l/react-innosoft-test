import React, { useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

export function Home() {
  const { user } = useContext(AppContext);
  const history = useHistory();

  const now = new Date().toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div>
      {/* Header */}
      <div className="mb-4">
        <h4 style={{ fontWeight: 700, color: '#1C3557' }}>
          Bienvenido, {user?.username || 'Usuario'} 👋
        </h4>
        <p className="text-muted mb-0" style={{ fontSize: 14, textTransform: 'capitalize' }}>
          {now}
        </p>
      </div>

      {/* Tarjeta principal */}
      <div className="row justify-content-center g-3">
        <div className="col-12 col-md-6">
          <div
            className="card border-0"
            style={{ borderRadius: 20, overflow: 'hidden', cursor: 'pointer', boxShadow: '0 4px 16px rgba(0,0,0,0.12)' }}
            onClick={() => history.push('/app/clientes')}
          >
            {/* Card header con gradiente */}
            <div
              style={{
                background: 'linear-gradient(135deg,#1C3557,#2d5080)',
                padding: '32px 24px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  background: 'rgba(201,168,76,0.2)',
                  border: '2px solid #C9A84C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px',
                }}
              >
                <span className="material-icons" style={{ color: '#C9A84C', fontSize: 40 }}>
                  people
                </span>
              </div>
              <h5 style={{ color: '#fff', fontWeight: 700 }}>Cuentas Clientes</h5>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14, marginBottom: 0 }}>
                Consulta, registra y administra los clientes de la empresa
              </p>
            </div>

            {/* Card footer */}
            <div className="card-body text-center py-3">
              <button
                className="btn btn-secondary fw-bold"
                style={{ borderRadius: 24, minWidth: 180 }}
                onClick={(e) => {
                  e.stopPropagation();
                  history.push('/app/clientes');
                }}
              >
                Ir a Consulta Clientes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
