# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:5173
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
npm run lint     # ESLint (eslint-plugin-react-hooks + react-refresh)
```

## Tech Stack

- **React 19** with Vite (JSX, not TypeScript)
- **Tailwind CSS v3** — used for structural layout only (flex, grid, gap, padding). All colors/shadows/borders use CSS custom properties.
- **lucide-react** removed; icons are inline SVG via `src/components/Icon.jsx`
- **clsx / tailwind-merge** installed but unused (Radix UI also removed)

## Design System

Colors and visual tokens live entirely in CSS custom properties defined in `src/index.css` under `:root` (dark — the default) and `[data-theme="light"]` (light override). Components use these via inline `style` props. **Do not add Tailwind color utilities** for themed colors — use `var(--token-name)` instead.

| Token | Role |
|---|---|
| `--bg` / `--bg-elev` / `--bg-elev-2` | Page → card → elevated surface |
| `--line` / `--line-soft` | Border strokes |
| `--fg` / `--fg-mute` / `--fg-faint` | Text hierarchy |
| `--accent` / `--accent-ink` / `--accent-glow` | Cyan primary accent |
| `--danger` / `--warn` / `--ok` | Status colors |
| `--radius` / `--radius-sm` / `--radius-lg` | 14 / 10 / 18 px |

**Fonts** (loaded from Google Fonts in `index.html`):
- **DM Sans** — UI text, referenced as `"DM Sans"` in font stacks
- **JetBrains Mono** — password display, applied via the `.mono` CSS class

**Theme** is toggled by setting/removing `data-theme="light"` on `<html>`. No `dark` class. Dark is the default with no attribute.

**Stage background**: the `.stage` wrapper in `src/index.css` uses `::before` (ambient radial halo) and `::after` (48 px grid overlay) pseudo-elements to produce the background effects. Content inside must have `position: relative; z-index: 1`.

## Architecture

All password state lives in `src/hooks/usePasswordGenerator.js`. It exposes:
- `password`, `options`, `history` (`[{ p, time }]`), `bulkPasswords`
- `generate`, `generateBulk`, `updateOption`, `clearBulk`, `clearHistory`

`App.jsx` owns: theme state (`data-theme` attribute), `copiedKey` (which item shows the "copied" checkmark), toast (`useToast` from `Toast.jsx`), and keyboard shortcuts. Copy state is **lifted to App** — components receive `copied: boolean` + `onCopy: fn` props.

### Key invariants

- **`crypto.getRandomValues()` with rejection sampling** — uniform distribution. See `src/utils/generatePassword.js`. The AMBIGUOUS set is `"0Ool1I|\`"`.
- **At least one core toggle must stay ON.** `CharacterToggles` enforces this and calls `onWarn()` (triggers a toast) rather than `updateOption`. Core keys: `uppercase`, `lowercase`, `numbers`, `symbols`.
- **History is session-only** — `[{ p, time }]`, max 5 entries, React state only.
- **Character-roll animation** in `PasswordDisplay` uses `requestAnimationFrame` over 380 ms. `displayed` state is initialized empty; render falls back to `password` prop when the animation hasn't started (hidden tabs, initial render).
- **Strength meter** is 16 segments. `calculateStrength` returns `{ level, score, percentage, color, entropy }` where `color` is a CSS value like `var(--ok)`.

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `Space` / `Enter` | Generate new password (when no input focused) |
| `D` | Toggle dark/light mode |
| `Ctrl/Cmd+C` | Copy current password (when nothing selected) |
