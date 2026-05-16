import Icon from './Icon';

function CheckBox({ on }) {
  return (
    <span style={{
      width: 18, height: 18, borderRadius: 5, flexShrink: 0,
      border: `1.5px solid ${on ? 'var(--accent)' : 'color-mix(in oklch, var(--fg) 30%, transparent)'}`,
      background: on ? 'var(--accent)' : 'transparent',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      color: 'var(--accent-ink)',
      transition: 'all .15s ease',
    }}>
      {on && <Icon name="check" size={12} strokeWidth={3}/>}
    </span>
  );
}

function ToggleRow({ checked, onChange, label, preview, hint, disabled }) {
  return (
    <button
      type="button"
      onClick={() => !disabled && onChange(!checked)}
      style={{
        display: 'flex', alignItems: 'center', gap: 12,
        width: '100%', textAlign: 'left',
        background: checked
          ? 'color-mix(in oklch, var(--accent) 7%, var(--bg-elev))'
          : 'var(--bg-elev)',
        border: `1px solid ${checked
          ? 'color-mix(in oklch, var(--accent) 30%, var(--line))'
          : 'var(--line)'}`,
        borderRadius: 12,
        padding: '12px 14px',
        color: 'var(--fg)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'all .15s ease',
        font: 'inherit',
      }}
    >
      <CheckBox on={checked}/>
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minWidth: 0 }}>
        <span style={{ fontSize: 14, fontWeight: 500 }}>{label}</span>
        {hint && (
          <span style={{ fontSize: 11, color: 'var(--fg-faint)', marginTop: 1 }}>{hint}</span>
        )}
      </div>
      {preview && (
        <span
          className="mono"
          style={{
            fontSize: 12,
            color: checked ? 'var(--accent)' : 'var(--fg-faint)',
            letterSpacing: '.05em',
            background: checked ? 'color-mix(in oklch, var(--accent) 8%, transparent)' : 'transparent',
            padding: '3px 8px', borderRadius: 6,
            transition: 'all .15s ease',
          }}
        >
          {preview}
        </span>
      )}
    </button>
  );
}

const CORE_KEYS = ['uppercase', 'lowercase', 'numbers', 'symbols'];

export default function CharacterToggles({ options, onChange, onWarn }) {
  const activeCount = CORE_KEYS.filter((k) => options[k]).length;

  const handleToggle = (key, value) => {
    if (!value && CORE_KEYS.includes(key) && activeCount === 1) {
      onWarn('At least one character type must be on');
      return;
    }
    onChange(key, value);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <ToggleRow checked={options.uppercase} onChange={(v) => handleToggle('uppercase', v)} label="Uppercase" preview="A-Z"/>
        <ToggleRow checked={options.lowercase} onChange={(v) => handleToggle('lowercase', v)} label="Lowercase" preview="a-z"/>
        <ToggleRow checked={options.numbers}   onChange={(v) => handleToggle('numbers', v)}   label="Numbers"   preview="0-9"/>
        <ToggleRow checked={options.symbols}   onChange={(v) => handleToggle('symbols', v)}   label="Symbols"   preview="!@#$"/>
      </div>
      <ToggleRow
        checked={options.excludeAmbiguous}
        onChange={(v) => handleToggle('excludeAmbiguous', v)}
        label="Exclude ambiguous characters"
        hint="Skip 0, O, l, 1, I — easier to read aloud"
        preview="0Ol1I"
      />
    </div>
  );
}
