---
name: netmo-design-direction
description: "Trigger: visual direction, design taste, design references, UX polish. Set a clear, reference-informed visual direction for NetMO without copying other products."
license: UNLICENSED
metadata:
  author: "NetMO maintainers"
  version: "1.0"
---

## Activation Contract

Use for a new screen, dashboard redesign, visual polish, or a request to compare design references.

## Hard Rules

- Preserve the separate alumno, profesor, and admin experiences and existing authorization boundaries.
- Keep Spanish interface copy and role-aware light/dark themes.
- Use references for interaction principles, not copied layouts, brand assets, or text.

## Decision Gates

| Need | Direction |
|---|---|
| Operational workflow | Optimize scanability, clear status, and task completion |
| Role-specific view | Keep its user goals and permissions visible |
| No useful external reference | Start from the NetMO design system; do not invent a visual trend |

## Execution Steps

1. Read `../../../docs/design-system.md` and `../../../docs/design-references.md`; inspect the target screen and its role-specific flow.
2. State one visual direction and tie it to the task, user role, and observed reference pattern.
3. Keep the implementation focused; use existing tokens before adding new ones.
4. Inspect the rendered page at relevant desktop and mobile sizes when browser tooling is available. If not, report that visual verification was unavailable.

## Output Contract

Return the chosen direction, role-specific behavior preserved, files changed, and checks actually performed.

## References

- [NetMO design system](../../../docs/design-system.md)
- [Design references](../../../docs/design-references.md)
