---
name: netmo-screen-audit
description: "Trigger: UI audit, screen-by-screen review, responsive design, visual critique. Find actionable usability, accessibility, consistency, and layout issues in NetMO."
license: UNLICENSED
metadata:
  author: "NetMO maintainers"
  version: "1.0"
---

## Activation Contract

Use when asked to audit, critique, or verify NetMO screens, role experiences, or responsive behavior.

## Hard Rules

- Read `../../../docs/design-system.md` and inspect actual screen markup/styles before reporting.
- Audit alumno, profesor, and admin separately; do not treat hidden navigation as proof of backend authorization.
- Keep an audit read-only unless implementation is explicitly requested.
- Distinguish source-level observations from browser-verified visual findings.

## Decision Gates

| Evidence available | Report |
|---|---|
| Browser and target screen available | Include role, viewport, and observed rendered behavior |
| Source only | Report source findings and mark rendered behavior unverified |
| No reproducible issue | Do not invent a finding; note coverage limits |

## Execution Steps

1. Inventory the relevant screens and role-specific actions.
2. Check hierarchy, labels, focus, contrast, status meaning, empty/error states, and responsive overflow.
3. Use 320, 390, 768, 1024, and 1440 px when browser testing is available.
4. Rank findings by user impact and give a reproducible location and focused remediation.

## Output Contract

Return findings with severity, screen, role, viewport/evidence, impact, and suggested fix. Separate verified issues from limitations.

## References

- [NetMO design system](../../../docs/design-system.md)
- [Design references](../../../docs/design-references.md)
