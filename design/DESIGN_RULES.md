# KAIZEN Design Rules

1. **Layered glass hierarchy (`glass-level-1` .. `glass-level-4`).** Use semantic glass utility classes and CSS custom properties from `design/colors.css` and `client/src/index.css` — never hardcode hex colors or arbitrary shadows in components.
2. **Restrained ambient lighting.** Background radial washes use warm peach, coral, cream, and sage in both light and dark modes without neon colors or noisy blobs.
3. **No emoji icons in UI chrome.** Use Lucide icons consistently with `1.5–1.75` stroke width.
4. **All KP amounts must use `<Currency />`.** Never hand-format `◈` or `KP` in pages.
5. **Typography discipline.** `Plus Jakarta Sans` for display/headings, `Inter` for UI/body, `JetBrains Mono` (`tabular-nums`) for ratings, KP balances, IDs, and countdowns.
6. **4px grid & unified radius scale.** `10px` controls (`--radius-control`), `16px` cards (`--radius-card`), `22px` containers/modals (`--radius-container`), `28px` major surfaces (`--radius-surface`).
7. **First-class Light & Dark parity.** Components consume semantic tokens (`--text-*`, `--bg-*`, `--border-*`, `--accent-*`) and respect `prefers-reduced-motion`.
