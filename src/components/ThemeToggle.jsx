import Icon from './Icon';

export default function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Toggle theme"
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        padding: '8px 12px',
        background: 'color-mix(in oklch, var(--fg) 4%, transparent)',
        border: '1px solid var(--line)',
        borderRadius: 999,
        color: 'var(--fg-mute)',
        cursor: 'pointer',
        fontSize: 12, fontWeight: 500,
        font: 'inherit',
        transition: 'all .15s ease',
      }}
    >
      <Icon name={theme === 'dark' ? 'moon' : 'sun'} size={14}/>
      <span style={{ textTransform: 'capitalize' }}>{theme}</span>
    </button>
  );
}
