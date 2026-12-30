# Component Specs: Flappy Canyon 3D

## ScoreCounter
- **variants**: static (`ready`), live (`playing` / `dying`), pulse (`.pop` on point)
- **tokens**: font `--font-display`, size `--text-score` (56px), color `--color-text`, shadow `--shadow-score`
- **a11y**: `aria-live="off"` during rapid 60fps updates; high-contrast drop shadow over bright sky
- **used on**: S03 (Ready), S04 (Playing), S05 (Dying)

## IconButton
- **variants**: leaderboard, music-toggle, sound-toggle, pause/resume, settings
- **sizes**: `38px x 38px` circular (`--radius-full`)
- **states**: default, hover, active, muted (`opacity: 0.45`), focus-visible (`2px` `--color-accent` ring)
- **tokens**: bg `rgba(18, 33, 38, 0.62)` + `backdrop-filter: blur(8px)`, border `--color-border`, text `--color-text`
- **a11y**: real `<button>`, `aria-label`, `title`, `.blur()` on click so `Space`/`Enter` never misfires
- **used on**: S02, S03, S04, S05, S06

## TapPromptPill
- **variants**: `TAP TO FLY` (S02), `TAP OR SPACE TO FLAP` (S03)
- **tokens**: bg `--color-accent`, text `--color-on-accent`, radius `--radius-full`, font `--text-sm` / 800
- **used on**: S02, S03

## OnlinePill & KartHud
- **variants**: `live` (green dot), `local` (amber dot), `gold` (#1), `silver` (#2), `bronze` (#3)
- **tokens**: bg `--color-surface`, border `--color-border`, text `--color-text`, muted `--color-text-muted`
- **used on**: S02, S03, S04, S05, S06

## ModalCard
- **variants**: `pause`, `gameover`, `leaderboard`
- **tokens**: bg `--color-surface-elevated`, border `--color-border`, radius `--radius-lg`, shadow `--shadow-modal`
- **a11y**: backdrop click dismisses non-blocking modals; `REPLAY` / `RESUME` primary CTA uses `--color-accent` / `--color-on-accent`
- **used on**: B04, B05, B06
