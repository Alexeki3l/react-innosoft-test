import React, { useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';

const ALERT_CFG = {
  success: {
    bg: '#e8f5e9',
    border: '#43a047',
    color: '#1b5e20',
    icon: 'check_circle',
  },
  error: {
    bg: '#fdecea',
    border: '#e53935',
    color: '#b71c1c',
    icon: 'error',
  },
  info: {
    bg: '#e3f2fd',
    border: '#1e88e5',
    color: '#0d47a1',
    icon: 'info',
  },
};

export function GlobalSnackbar() {
  const { snack, hideSnack } = useContext(AppContext);

  useEffect(() => {
    if (snack.open) {
      const t = setTimeout(hideSnack, 4000);
      return () => clearTimeout(t);
    }
  }, [snack.open, hideSnack]);

  if (!snack.open) return null;

  const s = ALERT_CFG[snack.sev] || ALERT_CFG.info;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 9999,
        minWidth: 320,
        maxWidth: 480,
      }}
    >
      <div
        style={{
          background: s.bg,
          borderLeft: `4px solid ${s.border}`,
          color: s.color,
          padding: '12px 20px',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        }}
      >
        <span className="material-icons" style={{ fontSize: 20 }}>
          {s.icon}
        </span>
        <span style={{ fontWeight: 600, fontSize: 14 }}>{snack.msg}</span>
        <button
          onClick={hideSnack}
          style={{
            marginLeft: 'auto',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: s.color,
            padding: 0,
            lineHeight: 1,
          }}
        >
          <span className="material-icons" style={{ fontSize: 18 }}>close</span>
        </button>
      </div>
    </div>
  );
}
