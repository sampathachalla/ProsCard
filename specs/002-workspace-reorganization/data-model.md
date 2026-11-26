# Data model — preservation rules

The reorganization adds zero entities, fields, migrations, or state transitions. Existing schema and persistence owners provide the field definitions.

| Entity or state | Existing source | Invariant |
| --- | --- | --- |
| Account, profile, card | `api/database/init.sql`, profile and card repositories and schemas | Preserve ownership and primary-card rules. Account-wide fields still update every eligible card. Card-local overrides still apply to the selected card. |
| Contact | Contact repository and schema under `api/contacts` | Preserve card association, optional fields, contact budgets, and saved values. |
| Media | Migrations under `api/database/migrations` and services under `api/media` | Preserve pending, confirmed and replaced asset handling, cleanup eligibility, and card scope. |
| Share and wallet artifacts | `api/sharing`, `api/wallet` and corresponding app features | Preserve identifiers, access rules, exports and regeneration from current data. |
| App session and cached state | `app/context`, `app/services/api` and feature consumers | Preserve stored data formats and keys, offline fallbacks and invalidation timing. |

Use the checked-in validators as the source for accepted inputs and [behavior contracts](contracts/behavior.md) for compatibility checks.
