import { useState, useEffect, useCallback } from 'react';
import { Analytics } from '@vercel/analytics/react';

import { usePasswordGenerator } from './hooks/usePasswordGenerator';
import { useToast } from './components/Toast';
import PasswordDisplay from './components/PasswordDisplay';
import StrengthMeter from './components/StrengthMeter';
import LengthSlider from './components/LengthSlider';
import CharacterToggles from './components/CharacterToggles';
import GenerateButton from './components/GenerateButton';
import PasswordHistory from './components/PasswordHistory';
import BulkGenerate from './components/BulkGenerate';
import ThemeToggle from './components/ThemeToggle';
import Icon from './components/Icon';

function Kbd({ children }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '1px 5px',
      fontSize: 10, fontWeight: 600, letterSpacing: '.02em',
      background: 'color-mix(in oklch, var(--fg) 10%, transparent)',
      border: '1px solid color-mix(in oklch, var(--fg) 15%, transparent)',
      borderRadius: 4,
      color: 'color-mix(in oklch, var(--fg) 75%, transparent)',
      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
    }}>
      {children}
    </span>
  );
}

function SectionDivider({ label }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      color: 'var(--fg-faint)', margin: '4px 0 -2px',
    }}>
      <span style={{
        fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 600,
      }}>
        {label}
      </span>
      <div style={{ flex: 1, height: 1, background: 'var(--line-soft)' }}/>
    </div>
  );
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('securepass.theme');
      if (saved) return saved;
    } catch { /* localStorage unavailable */ }
    return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try { localStorage.setItem('securepass.theme', theme); } catch { /* ignore */ }
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => t === 'dark' ? 'light' : 'dark'), []);
  return [theme, toggle];
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const [pushToast, toastNode] = useToast();
  const [copiedKey, setCopiedKey] = useState(null);
  const [historyOpen, setHistoryOpen] = useState(true);

  const {
    password, options, history, bulkPasswords,
    generate, generateBulk, updateOption,
    clearBulk, clearHistory,
  } = usePasswordGenerator();

  const copy = useCallback(async (text, key) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      pushToast('Copied to clipboard', 'ok');
      setTimeout(() => setCopiedKey((k) => k === key ? null : k), 1800);
    } catch {
      pushToast('Could not copy — select and copy manually', 'warn');
    }
  }, [pushToast]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        generate();
      } else if (e.key.toLowerCase() === 'd' && !e.metaKey && !e.ctrlKey) {
        toggleTheme();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'c' && !window.getSelection()?.toString()) {
        e.preventDefault();
        copy(password, 'main');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [generate, toggleTheme, copy, password]);

  return (
    <div className="stage">
      <div className="stage-content">

        {/* Header */}
        <header style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '4px 4px 0',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 10,
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              background: 'linear-gradient(135deg, var(--accent), color-mix(in oklch, var(--accent) 60%, oklch(0.5 0.2 295)))',
              color: 'var(--accent-ink)',
              boxShadow: '0 4px 16px var(--accent-glow), inset 0 1px 0 rgba(255,255,255,.3)',
            }}>
              <Icon name="shield" size={18} strokeWidth={2.2}/>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ fontWeight: 700, fontSize: 17, letterSpacing: '-.01em' }}>SecurePass</div>
              <div style={{ fontSize: 11, color: 'var(--fg-faint)', fontWeight: 500, letterSpacing: '.02em' }}>
                Local · Cryptographic · Open
              </div>
            </div>
          </div>
          <ThemeToggle theme={theme} onToggle={toggleTheme}/>
        </header>

        {/* Main card */}
        <div style={{
          background: 'linear-gradient(180deg, var(--bg-elev), var(--bg-elev) 60%, color-mix(in oklch, var(--bg-elev) 80%, var(--bg)))',
          border: '1px solid var(--line)',
          borderRadius: 'var(--radius-lg)',
          padding: 22,
          boxShadow: '0 20px 60px -28px rgba(0,0,0,.6), 0 1px 0 color-mix(in oklch, white 5%, transparent) inset',
          display: 'flex', flexDirection: 'column', gap: 16,
        }}>

          {/* Password + Strength */}
          <div>
            <PasswordDisplay
              password={password}
              onCopy={() => copy(password, 'main')}
              copied={copiedKey === 'main'}
              onRegenerate={generate}
            />
            <StrengthMeter password={password}/>
          </div>

          <SectionDivider label="Customize"/>

          <LengthSlider
            value={options.length}
            onChange={(v) => updateOption('length', v)}
          />

          <CharacterToggles
            options={options}
            onChange={updateOption}
            onWarn={(msg) => pushToast(msg, 'warn')}
          />

          <GenerateButton onGenerate={generate} onBulk={generateBulk}/>

          {/* Bulk results */}
          {bulkPasswords.length > 0 && (
            <BulkGenerate
              passwords={bulkPasswords}
              onCopy={(p, i) => copy(p, `bulk-${i}`)}
              copiedKey={copiedKey}
              onClear={clearBulk}
            />
          )}

          {/* History */}
          <PasswordHistory
            history={history}
            open={historyOpen}
            onToggle={() => setHistoryOpen((o) => !o)}
            onCopy={(p, i) => copy(p, `hist-${i}`)}
            copiedKey={copiedKey}
            onClear={clearHistory}
          />
        </div>

        {/* Footer */}
        <footer style={{
          textAlign: 'center', color: 'var(--fg-faint)', fontSize: 11.5,
          padding: '8px 0 0',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14,
          flexWrap: 'wrap',
        }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Icon name="lock" size={11}/>
            All generation is local — nothing leaves your device.
          </span>
          <span style={{ opacity: .5 }}>·</span>
          <span>
            <Kbd>Space</Kbd> regenerate · <Kbd>D</Kbd> theme
          </span>
        </footer>
      </div>

      {toastNode}
      <Analytics />
    </div>
  );
}
