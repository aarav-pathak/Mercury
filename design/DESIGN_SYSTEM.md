# KAIZEN Design System

## Identity
- **Name**: KAIZEN — Competitive Intelligence & Auction Arena
- **Direction**: Warm studio glassmorphism, restrained editorial composition, layered frosted depth, and cohesive Light + Dark theme parity.
- **Currency**: Kaizen Points (KP), always rendered with `<Currency amount={...} />` as `◈ 2,500 KP` using `tabular-nums`.

## Palette
### Light Theme (Warm Alabaster & Studio Glass)
- `#F3F0E9` Background canvas with warm peach (`#F2B6A5`), coral (`#E99588`), sage (`#A9B39B`), and cream (`#E9DFC9`) ambient radial lighting
- `#FFFFFF` Solid reference surface / translucent frosted layers (`glass-level-1`..`glass-level-4`)
- `#171717` Primary ink & high-contrast CTA surface
- `#625E58` / `#7C7770` Secondary and muted warm inks

### Dark Theme (Deep Charcoal Architectural Glass)
- `#101114` Background canvas with calibrated peach (`#E9A996`), coral (`#DC8E82`), and sage (`#A3B49C`) ambient radial lighting
- `#17191E` / `#1C1F25` / `#22262D` Elevated & frosted glass surfaces (`glass-level-1`..`glass-level-4`)
- `#F4F2EE` Primary ivory ink & primary CTA surface
- `#AAAEB7` / `#777D88` Secondary and muted cool-warm inks

Semantic colors (`--status-success`, `--status-warning`, `--status-error`, `--status-info`) are calibrated across both themes and reserved strictly for validation, alerts, and status indicators.
