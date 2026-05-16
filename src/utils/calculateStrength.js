export function calculateStrength(password) {
  if (!password) return { level: '—', score: 0, percentage: 0, color: 'var(--fg-faint)', entropy: 0 };

  let score = 0;
  const len = password.length;
  if (len >= 8)  score++;
  if (len >= 12) score++;
  if (len >= 16) score++;
  if (len >= 24) score++;

  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNum   = /[0-9]/.test(password);
  const hasSym   = /[^A-Za-z0-9]/.test(password);
  if (hasUpper) score++;
  if (hasLower) score++;
  if (hasNum)   score++;
  if (hasSym)   score++;

  let poolSize = 0;
  if (hasUpper) poolSize += 26;
  if (hasLower) poolSize += 26;
  if (hasNum)   poolSize += 10;
  if (hasSym)   poolSize += 28;

  const entropy = poolSize > 0 ? len * Math.log2(poolSize) : 0;
  if (entropy > 60)  score++;
  if (entropy > 80)  score++;
  if (entropy > 100) score++;

  let level, color;
  if      (score <= 3) { level = 'Weak';   color = 'var(--danger)'; }
  else if (score <= 5) { level = 'Fair';   color = 'var(--warn)'; }
  else if (score <= 8) { level = 'Good';   color = 'oklch(0.80 0.17 110)'; }
  else                 { level = 'Strong'; color = 'var(--ok)'; }

  return { level, score, percentage: Math.min(100, (score / 11) * 100), color, entropy };
}
