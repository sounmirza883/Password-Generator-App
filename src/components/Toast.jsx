import { useState, useCallback } from 'react';
import Icon from './Icon';

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const push = useCallback((msg, kind = 'info') => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, msg, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2400);
  }, []);

  const node = (
    <div style={{
      position: 'fixed', left: '50%', bottom: 24,
      transform: 'translateX(-50%)',
      display: 'flex', flexDirection: 'column', gap: 8,
      zIndex: 1000, pointerEvents: 'none',
    }}>
      {toasts.map((t) => (
        <div
          key={t.id}
          style={{
            background: 'color-mix(in oklch, var(--bg-elev-2) 92%, transparent)',
            border: '1px solid var(--line)',
            color: 'var(--fg)',
            padding: '10px 16px',
            borderRadius: 10,
            fontSize: 13, fontWeight: 500,
            boxShadow: '0 12px 32px rgba(0,0,0,.35)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            animation: 'toastIn .25s cubic-bezier(.2,.7,.3,1)',
            display: 'flex', alignItems: 'center', gap: 8,
            whiteSpace: 'nowrap',
          }}
        >
          {t.kind === 'ok'   && <span style={{ color: 'var(--ok)',   display: 'flex' }}><Icon name="check" size={14}/></span>}
          {t.kind === 'warn' && <span style={{ color: 'var(--warn)', display: 'flex' }}><Icon name="info"  size={14}/></span>}
          {t.msg}
        </div>
      ))}
    </div>
  );

  return [push, node];
}
