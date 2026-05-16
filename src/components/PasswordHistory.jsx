import { useState } from 'react';
import Icon from './Icon';
import { IconButton } from './PasswordDisplay';

function HistoryRow({ password, time, onCopy, copied }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '10px 12px',
      borderRadius: 10,
      background: 'color-mix(in oklch, var(--fg) 3%, transparent)',
      border: '1px solid var(--line-soft)',
    }}>
      <span
        className="mono"
        style={{
          flex: 1, fontSize: 13, fontWeight: 500, color: 'var(--fg-mute)',
          wordBreak: 'break-all', letterSpacing: '.02em',
        }}
      >
        {password}
      </span>
      <span style={{ fontSize: 11, color: 'var(--fg-faint)', whiteSpace: 'nowrap' }}>{time}</span>
      <IconButton label={copied ? 'Copied' : 'Copy'} onClick={onCopy} active={copied}>
        <Icon name={copied ? 'check' : 'copy'} size={14}/>
      </IconButton>
    </div>
  );
}

export { HistoryRow };

export default function PasswordHistory({ history, onCopy, copiedKey, onClear }) {
  const [open, setOpen] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {/* Header row */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: 'none', border: 'none', padding: 0, cursor: 'pointer',
          color: 'var(--fg-mute)', font: 'inherit',
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            display: 'inline-flex',
            transform: open ? 'rotate(0deg)' : 'rotate(-90deg)',
            transition: 'transform .15s ease',
          }}>
            <Icon name="chev-down" size={14}/>
          </span>
          <span style={{
            fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', fontWeight: 600,
          }}>
            Recent
          </span>
          <span style={{
            background: 'color-mix(in oklch, var(--fg) 10%, transparent)',
            color: 'var(--fg-mute)',
            fontSize: 11, fontWeight: 600,
            padding: '1px 7px', borderRadius: 99,
          }}>
            {history.length}
          </span>
        </div>
        {history.length > 0 && open && (
          <span
            role="button"
            onClick={(e) => { e.stopPropagation(); onClear(); }}
            style={{
              fontSize: 11, color: 'var(--fg-faint)',
              display: 'inline-flex', alignItems: 'center', gap: 4,
              padding: '4px 6px', borderRadius: 6,
              cursor: 'pointer',
            }}
          >
            <Icon name="trash" size={11}/> Clear
          </span>
        )}
      </button>

      {/* List */}
      {open && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {history.length === 0 ? (
            <div style={{
              fontSize: 12, color: 'var(--fg-faint)', textAlign: 'center',
              padding: '16px 0',
              border: '1px dashed var(--line-soft)', borderRadius: 10,
            }}>
              Your last 5 passwords will appear here.
            </div>
          ) : (
            history.map((entry, i) => (
              <HistoryRow
                key={`${entry.p}-${i}`}
                password={entry.p}
                time={entry.time}
                onCopy={() => onCopy(entry.p, i)}
                copied={copiedKey === `hist-${i}`}
              />
            ))
          )}
        </div>
      )}
    </div>
  );
}
