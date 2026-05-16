import Icon from './Icon';
import { HistoryRow } from './PasswordHistory';

export default function BulkGenerate({ passwords, onCopy, copiedKey, onClear }) {
  if (!passwords.length) return null;

  return (
    <div style={{
      background: 'color-mix(in oklch, var(--accent) 4%, var(--bg-elev-2))',
      border: '1px solid color-mix(in oklch, var(--accent) 22%, var(--line))',
      borderRadius: 12,
      padding: 14,
      display: 'flex', flexDirection: 'column', gap: 8,
      animation: 'fadeIn .2s ease-out',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{
          fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase',
          fontWeight: 600, color: 'var(--accent)',
          display: 'inline-flex', alignItems: 'center', gap: 6,
        }}>
          <Icon name="bolt" size={12}/>
          Batch of {passwords.length}
        </div>
        <button
          type="button"
          onClick={onClear}
          style={{
            background: 'none', border: 'none', color: 'var(--fg-faint)',
            cursor: 'pointer', fontSize: 12, padding: '4px 6px', borderRadius: 6,
            display: 'inline-flex', alignItems: 'center', gap: 4,
            font: 'inherit',
          }}
        >
          <Icon name="x" size={12}/> Clear
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {passwords.map((p, i) => (
          <HistoryRow
            key={i}
            password={p}
            time={`#${i + 1}`}
            onCopy={() => onCopy(p, i)}
            copied={copiedKey === `bulk-${i}`}
          />
        ))}
      </div>
    </div>
  );
}
