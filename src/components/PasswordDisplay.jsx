import { useState, useEffect, useRef } from 'react';
import Icon from './Icon';

const ROLL_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz0123456789!@#$%&*';

function IconButton({ children, label, onClick, active }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: 38, height: 38,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: active
          ? 'color-mix(in oklch, var(--ok) 20%, transparent)'
          : hover
          ? 'color-mix(in oklch, var(--fg) 8%, transparent)'
          : 'color-mix(in oklch, var(--fg) 4%, transparent)',
        border: `1px solid ${active ? 'color-mix(in oklch, var(--ok) 35%, transparent)' : 'var(--line)'}`,
        borderRadius: 10,
        color: active ? 'var(--ok)' : 'var(--fg-mute)',
        cursor: 'pointer',
        transition: 'all .15s ease',
        padding: 0,
        flexShrink: 0,
      }}
    >
      {children}
    </button>
  );
}

export { IconButton };

export default function PasswordDisplay({ password, onCopy, copied, onRegenerate }) {
  // Start with '' so first render shows `password` directly via fallback below
  const [displayed, setDisplayed] = useState('');
  const rafRef = useRef(0);
  const tokenRef = useRef(0);

  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    const token = ++tokenRef.current;
    // Don't start animation on hidden tabs — displayed falls back to `password`
    if (!password || document.visibilityState === 'hidden') return;
    const duration = 380;
    const start = performance.now();
    const tick = (now) => {
      if (token !== tokenRef.current) return;
      const t = Math.min(1, (now - start) / duration);
      const out = new Array(password.length);
      for (let i = 0; i < password.length; i++) {
        const settle = (i + 1) / password.length;
        out[i] = t >= settle
          ? password[i]
          : ROLL_CHARS[Math.floor(Math.random() * ROLL_CHARS.length)];
      }
      setDisplayed(out.join(''));
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
      else setDisplayed(password);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [password]);

  // `displayed` holds animation frames; fall back to `password` when animation
  // hasn't started yet (initial render, hidden tab, or empty password).
  const text = displayed || password;
  const len = password?.length ?? 0;
  const fontSize = len <= 20 ? 26 : len <= 36 ? 22 : len <= 64 ? 17 : 13;

  return (
    <div style={{
      position: 'relative',
      background: 'linear-gradient(180deg, var(--bg-elev-2), var(--bg-elev))',
      border: '1px solid var(--line)',
      borderRadius: 'var(--radius-lg)',
      padding: '22px 22px 18px',
      boxShadow: `0 0 0 1px color-mix(in oklch, var(--accent) 8%, transparent) inset,
                  0 12px 36px -16px var(--accent-glow),
                  0 1px 0 color-mix(in oklch, white 6%, transparent) inset`,
      overflow: 'hidden',
    }}>
      {/* Top label row */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 12, gap: 12,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase',
          color: 'var(--fg-faint)', fontWeight: 600,
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: 999,
            background: 'var(--accent)',
            boxShadow: '0 0 8px var(--accent)',
          }}/>
          Your password
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--fg-faint)', fontSize: 12 }}>
          <span className="mono" style={{ color: 'var(--fg-mute)' }}>{len}</span>
          <span>chars</span>
        </div>
      </div>

      {/* Password block */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div
          aria-live="polite"
          aria-label="Generated password"
          className="mono"
          style={{
            flex: 1, minWidth: 0,
            fontSize,
            fontWeight: 600,
            lineHeight: 1.35,
            letterSpacing: '.02em',
            color: 'var(--fg)',
            wordBreak: 'break-all',
            userSelect: 'all',
            transition: 'font-size .2s ease',
            minHeight: fontSize * 1.5,
          }}
        >
          {text || <span style={{ color: 'var(--fg-faint)' }}>—</span>}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0 }}>
          <IconButton label={copied ? 'Copied!' : 'Copy to clipboard'} onClick={onCopy} active={copied}>
            <Icon name={copied ? 'check' : 'copy'} size={17}/>
          </IconButton>
          <IconButton label="Regenerate" onClick={onRegenerate}>
            <Icon name="refresh" size={17}/>
          </IconButton>
        </div>
      </div>
    </div>
  );
}
