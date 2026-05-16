import { useState, useRef, useCallback, useEffect } from 'react';
import { generatePassword } from '../utils/generatePassword';

const DEFAULT_OPTIONS = {
  length: 20,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: false,
};

function timeFmt(date) {
  const h = date.getHours(), m = date.getMinutes();
  const hh = ((h + 11) % 12) + 1;
  const mm = m.toString().padStart(2, '0');
  return `${hh}:${mm} ${h < 12 ? 'AM' : 'PM'}`;
}

export function usePasswordGenerator() {
  const [options, setOptions] = useState(DEFAULT_OPTIONS);
  const [password, setPassword] = useState('');
  const [history, setHistory] = useState([]);   // [{ p, time }, ...]
  const [bulkPasswords, setBulkPasswords] = useState([]);

  const optionsRef = useRef(options);
  useEffect(() => { optionsRef.current = options; }, [options]);

  const pushHistory = (p) => {
    if (!p) return;
    const entry = { p, time: timeFmt(new Date()) };
    setHistory((h) => [entry, ...h.filter((x) => x.p !== p)].slice(0, 5));
  };

  const generate = useCallback(() => {
    const opts = optionsRef.current;
    const p = generatePassword(opts.length, opts);
    setPassword(p);
    pushHistory(p);
    return p;
  }, []);

  const updateOption = useCallback((key, value) => {
    setOptions((prev) => {
      const next = { ...prev, [key]: value };
      const p = generatePassword(next.length, next);
      setPassword(p);
      pushHistory(p);
      return next;
    });
  }, []);

  const generateBulk = useCallback(() => {
    const opts = optionsRef.current;
    setBulkPasswords(
      Array.from({ length: 5 }, () => generatePassword(opts.length, opts))
    );
  }, []);

  const clearBulk = useCallback(() => setBulkPasswords([]), []);
  const clearHistory = useCallback(() => setHistory([]), []);

  useEffect(() => { generate(); }, [generate]);

  return {
    password, options, history, bulkPasswords,
    generate, generateBulk, updateOption,
    clearBulk, clearHistory,
  };
}
