# NetMO agent guidance

## Product invariants

- Keep the alumno, profesor, and admin experiences distinct; frontend visibility is not a substitute for backend authorization.
- Preserve the existing Spanish UI copy and the role-specific light/dark themes unless the request explicitly changes them.
- Treat `frontend/styles.css` as the executable source for visual tokens and `docs/design-system.md` as their semantic guide.

## Design workflows

- For visual direction, polish, or reference-based UI work, load `.github/skills/netmo-design-direction/SKILL.md`.
- For palettes, typography, spacing, and design tokens, load `.github/skills/netmo-ui-system/SKILL.md`.
- For a screen-by-screen visual or responsive audit, load `.github/skills/netmo-screen-audit/SKILL.md`.
- Use `.github/agents/netmo-ui-builder.agent.md` for scoped UI implementation and `.github/agents/netmo-ui-auditor.agent.md` for read-only review.
- Read `docs/design-references.md` before using external products as inspiration. Borrow interaction patterns, not branded assets or page compositions.
