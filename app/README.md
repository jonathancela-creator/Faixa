# Faixa · app (Expo)

Primer flujo: Asistencia del profesor (marcar en clase). Datos ficticios, sin backend todavía.

- `npm start` — Expo (teléfono con Expo Go o web).
- `../scripts/export-preview.sh` — genera los tokens, revisa tipos y exporta la vista previa web a `dist/`.
- Vista previa publicada (privada, con panel de demo): artefacto `68d3d613-3796-4612-a8a1-1f8589e5efa6`. Se republica en cada avance.
- Modo test (`../scripts/export-preview.sh test` → `dist-test/`): en español, sin panel, conexión real del dispositivo. Artefacto `8aa7cdb9-11e8-4d75-b5dd-d1df8b128976`. Guion en `docs/research/test-asistencia.md`.

Los tokens (`src/theme/tokens.ts`) se generan desde `design/tokens.css`; no se editan a mano.
