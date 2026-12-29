<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:tagroup-ui-ux-rules -->

## TAGROUP S.A.C. — Sistema de Reglas y Skills UI/UX

Para cualquier tarea de diseño, maquetación, componentes, interacción, animaciones o adaptación responsiva (Celular, Tablet y Desktop), sigue obligatoriamente:

- @[Reglas UI y UX de TAGROUP S.A.C.](.agents/rules/tagroup-ui-ux.md)
- Reglas e índice de primitivas instaladas del Design System: `src/.better-design/rules.md` y `src/.better-design/index.md`
- Brief de marca actualizado: `.better-design/brand.md`
- Skills del proyecto en `.agents/skills/`:
  - `tagroup-ui-ux-system`: Patrones de sección, tokens, botones, fotografía sin cajas y arquitectura de páginas internas.
  - `tagroup-responsive-qa`: Protocolo y script ejecutable de verificación en Celular (`390px`), Tablet (`768px` / `1024px`) y Desktop (`1440px` / `1728px`).

<!-- END:tagroup-ui-ux-rules -->
