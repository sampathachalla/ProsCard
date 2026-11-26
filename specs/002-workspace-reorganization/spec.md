# Feature specification — VC Pros workspace reorganization

Organize API and app code around the domains already present. Use this specification derived from the planning request as the scope baseline.

## Clarifications

### Session 2026-11-26

- Q: Should splitting very large component files into smaller pieces be part of this reorganization? → A: Yes. Fully split each large component into smaller components and hooks (Option C), without changing behavior.

## Requirements

- A maintainer can locate a feature's route, screen, service, and data access using consistent ownership rules.
- Repeated code with equivalent inputs, outputs, and side effects uses an existing or narrowly scoped shared implementation. Differences in behavior stay with their feature.
- The four largest app components are split into a thin orchestrating component plus focused sub-components, hooks and helpers: `CardSectionEditor`, `ProfessionalSectionRenderer`, `ConnectionsSectionRenderer` and `ContactReview`. The split keeps rendered output, state lifetime, event handling, exported names and import paths identical.
- Existing API consumers and app users experience identical routing, validation, persistence, rendering, and side effects. Older saved data continues to work.
- Reorganization covers source placement, imports, confirmed duplication and the component decomposition above. Preserve current package, deployment, and native boundaries. No business rule, UI design, database migration, or dependency change is in scope.
- Acceptance requires a reviewable sequence of small changes and parity checks before accepting each batch.
