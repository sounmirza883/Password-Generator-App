import { calculateStrength } from '../utils/calculateStrength';

const SEGMENTS = 16;

export default function StrengthMeter({ password }) {
  const { level, percentage, color, entropy } = calculateStrength(password);
  const filled = Math.round((percentage / 100) * SEGMENTS);

  return (
    <div style={{ marginTop: 14 }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: 8,
      }}>
        <div style={{
          fontSize: 11, letterSpacing: '.12em', textTransform: 'uppercase',
          color: 'var(--fg-faint)', fontWeight: 600,
        }}>
          Strength
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color }}>
          {level}
          {entropy > 0 && (
            <span style={{ color: 'var(--fg-faint)', fontWeight: 400, fontSize: 12 }}>
              · {Math.round(entropy)} bits
            </span>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 3, height: 6 }}>
        {Array.from({ length: SEGMENTS }).map((_, i) => {
          const on = i < filled;
          return (
            <div
              key={i}
              style={{
                flex: 1,
                borderRadius: 2,
                background: on ? color : 'color-mix(in oklch, var(--fg) 8%, transparent)',
                boxShadow: on ? `0 0 8px color-mix(in oklch, ${color} 50%, transparent)` : 'none',
                transition: 'background .25s ease, box-shadow .25s ease',
                transitionDelay: on ? `${i * 12}ms` : '0ms',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
