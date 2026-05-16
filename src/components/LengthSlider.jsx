import { useState, useRef } from 'react';

function NumberInput({ value, onChange, min, max }) {
  const [local, setLocal] = useState(String(value));
  // Sync when external value changes (e.g. from slider drag)
  if (String(value) !== local && document.activeElement?.dataset?.lengthInput !== 'true') {
    setLocal(String(value));
  }
  const commit = () => {
    let n = parseInt(local, 10);
    if (Number.isNaN(n)) n = value;
    n = Math.max(min, Math.min(max, n));
    onChange(n);
    setLocal(String(n));
  };
  return (
    <input
      type="text"
      inputMode="numeric"
      data-length-input="true"
      className="mono"
      value={local}
      onChange={(e) => setLocal(e.target.value.replace(/\D/g, '').slice(0, 3))}
      onBlur={commit}
      onKeyDown={(e) => { if (e.key === 'Enter') { commit(); e.target.blur(); } }}
      style={{
        width: 52, height: 32, borderRadius: 8,
        border: '1px solid var(--line)',
        background: 'var(--bg-elev-2)',
        color: 'var(--fg)',
        fontSize: 14, fontWeight: 600,
        textAlign: 'center',
        outline: 'none',
      }}
    />
  );
}

export default function LengthSlider({ value, onChange, min = 8, max = 128 }) {
  const trackRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const pct = ((value - min) / (max - min)) * 100;

  const setFromClient = (clientX) => {
    const r = trackRef.current.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (clientX - r.left) / r.width));
    onChange(Math.round(min + t * (max - min)));
  };

  const onPointerDown = (e) => {
    e.preventDefault();
    setDragging(true);
    setFromClient(e.clientX);
    const move = (ev) => setFromClient(ev.clientX);
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div style={{ fontSize: 13, color: 'var(--fg-mute)', fontWeight: 500, minWidth: 56 }}>
        Length
      </div>

      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        aria-label="Password length slider"
        role="slider"
        aria-valuenow={value}
        aria-valuemin={min}
        aria-valuemax={max}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowUp') onChange(Math.min(max, value + 1));
          if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') onChange(Math.max(min, value - 1));
        }}
        style={{
          flex: 1, height: 28, position: 'relative',
          cursor: 'pointer', display: 'flex', alignItems: 'center',
          outline: 'none',
        }}
      >
        {/* Track */}
        <div style={{
          position: 'absolute', left: 0, right: 0, height: 4, borderRadius: 999,
          background: 'color-mix(in oklch, var(--fg) 8%, transparent)',
        }}/>
        {/* Fill */}
        <div style={{
          position: 'absolute', left: 0, width: `${pct}%`, height: 4, borderRadius: 999,
          background: 'linear-gradient(90deg, color-mix(in oklch, var(--accent) 60%, transparent), var(--accent))',
          boxShadow: '0 0 12px var(--accent-glow)',
          transition: dragging ? 'none' : 'width .12s ease',
        }}/>
        {/* Thumb */}
        <div style={{
          position: 'absolute',
          left: `calc(${pct}% - 9px)`,
          width: 18, height: 18,
          borderRadius: 999,
          background: 'var(--fg)',
          border: '2px solid var(--accent)',
          boxShadow: `0 0 0 4px color-mix(in oklch, var(--accent) ${dragging ? 18 : 0}%, transparent),
                      0 4px 10px rgba(0,0,0,.4)`,
          transition: dragging ? 'none' : 'left .12s ease, box-shadow .15s',
        }}/>
      </div>

      <NumberInput value={value} onChange={onChange} min={min} max={max} />
    </div>
  );
}
