---
name: netmo-ui-system
description: "Trigger: UI palette, typography, design tokens, spacing, component styles. Apply NetMO's product-specific visual system consistently across roles and themes."
license: UNLICENSED
metadata:
  author: "NetMO maintainers"
  version: "1.0"
---

## Activation Contract

Use when creating or changing palettes, typography, spacing, component treatments, or reusable UI styling.

## Hard Rules

- Read `../../../docs/design-system.md`; `frontend/styles.css` is the source of executable token values.
- Preserve the alumno green, profesor violet, and admin graphite identity in both themes.
- Do not use color alone to communicate status, role, errors, or success.
- Avoid adding dependencies or a second styling system for token-level changes.

## Decision Gates

| Change | Requirement |
|---|---|
| Existing token fits | Reuse it |
| New token is necessary | Name it by semantic purpose and update CSS plus design-system documentation |
| Role or theme-specific value | Check contrast and meaning in every affected role/theme |

## Execution Steps

1. Identify affected screen, roles, themes, states, and existing tokens.
2. Reuse shared tokens for common structure; use role tokens only for identity and role-specific emphasis.
3. Check text, controls, focus, empty/error states, and responsive behavior.
4. Run relevant project checks and report exact results; do not claim visual checks without browser evidence.

## Output Contract

List token changes, affected roles/themes, files changed, responsive/accessibility checks, and any unverified states.

## References

- [NetMO design system](../../../docs/design-system.md)
- [Design references](../../../docs/design-references.md)
