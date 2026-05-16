const CHARS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers:   '0123456789',
  symbols:   "!@#$%^&*()_+-=[]{}|;:',.<>?/",
};
const AMBIGUOUS = new Set('0Ool1I|`'.split(''));

function cryptoRandInt(max) {
  // Rejection sampling for uniform, unbiased distribution
  const limit = 0x100000000 - (0x100000000 % max);
  const arr = new Uint32Array(1);
  while (true) {
    crypto.getRandomValues(arr);
    if (arr[0] < limit) return arr[0] % max;
  }
}

function shuffleInPlace(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = cryptoRandInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generatePassword(length, opts) {
  const enabled = ['uppercase', 'lowercase', 'numbers', 'symbols'].filter((k) => opts[k]);
  if (!enabled.length) return '';

  const pools = enabled.map((k) => {
    let pool = CHARS[k];
    if (opts.excludeAmbiguous) pool = [...pool].filter((c) => !AMBIGUOUS.has(c)).join('');
    return pool;
  });

  const fullPool = pools.join('');
  if (!fullPool) return '';

  const result = [];
  const guaranteed = Math.min(length, pools.length);
  for (let i = 0; i < guaranteed; i++) {
    result.push(pools[i][cryptoRandInt(pools[i].length)]);
  }
  for (let i = guaranteed; i < length; i++) {
    result.push(fullPool[cryptoRandInt(fullPool.length)]);
  }
  return shuffleInPlace(result).join('');
}
