import { useState } from 'react';
import Icon from './Icon';

function Kbd({ children }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '2px 6px',
      fontSize: 10.5, fontWeight: 600, letterSpacing: '.02em',
      background: 'color-mix(in oklch, var(--accent-ink) 10%, transparent)',
      border: '1px solid color-mix(in oklch, var(--accent-ink) 20%, transparent)',
      borderRadius: 4,
      color: 'color-mix(in oklch, var(--accent-ink) 80%, transparent)',
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
      marginLeft: 4,
    }}>
      {children}
    </span>
  );
}

function PrimaryButton({ children, onClick }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        padding: '13px 18px',
        background: 'linear-gradient(180deg, var(--accent), color-mix(in oklch, var(--accent) 80%, black))',
        color: 'var(--accent-ink)',
        border: 'none',
        borderRadius: 12,
        fontSize: 14, fontWeight: 600, letterSpacing: '.01em',
        cursor: 'pointer',
        boxShadow: pressed
          ? `inset 0 2px 6px rgba(0,0,0,.2), 0 2px 8px var(--accent-glow)`
          : `0 1px 0 color-mix(in oklch, white 30%, transparent) inset,
             0 6px 20px var(--accent-glow),
             0 2px 0 color-mix(in oklch, black 25%, transparent)`,
        transform: pressed ? 'translateY(1px)' : 'translateY(0)',
        transition: 'all .12s ease',
        font: 'inherit',
        fontFamily: '"DM Sans", ui-sans-serif, sans-serif',
      }}
    >
      {children}
    </button>
  );
}

function SecondaryButton({ children, onClick }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        padding: '13px 14px',
        background: hover
          ? 'color-mix(in oklch, var(--fg) 8%, transparent)'
          : 'color-mix(in oklch, var(--fg) 4%, transparent)',
        color: 'var(--fg)',
        border: '1px solid var(--line)',
        borderRadius: 12,
        fontSize: 14, fontWeight: 600,
        cursor: 'pointer',
        transition: 'all .12s ease',
        font: 'inherit',
        fontFamily: '"DM Sans", ui-sans-serif, sans-serif',
      }}
    >
      {children}
    </button>
  );
}

export default function GenerateButton({ onGenerate, onBulk }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 10, marginTop: 4 }}>
      <PrimaryButton onClick={onGenerate}>
        <Icon name="refresh" size={15}/>
        <span>Generate New</span>
        <Kbd>Space</Kbd>
      </PrimaryButton>
      <SecondaryButton onClick={onBulk}>
        <Icon name="bolt" size={15}/>
        <span>×5</span>
      </SecondaryButton>
    </div>
  );
}
