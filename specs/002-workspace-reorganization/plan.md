# Implementation plan — VC Pros workspace reorganization

**Git branch** `feature/android` · **Spec Kit feature** `002-workspace-reorganization` · **Date** 2026-11-26 (revised) · [Specification](spec.md) · [Research](research.md)

## Summary

Reorganize `api/` and `app/` so each piece of code has one obvious owner, and so repeated code exists once. No business logic changes. The duplication sweep in [research.md](research.md) found 9 merges and 3 small file moves. Look-alike code that behaves differently stays where it is, with the reason recorded.

The work has two phases. Phase 1 (B0–B7) removes duplication and moves files. Phase 2 (B8–B13) splits the four largest components into smaller components and hooks. Every batch is checked against a baseline and can be reverted on its own.

## Technical context

- **API**: TypeScript (NodeNext ESM, `.js` import suffixes), Express, Zod and PostgreSQL. `api/src/server.ts` starts the service and `api/src/app.ts` wires it. The Docker build copies only `api/`.
- **App**: TypeScript, Expo Router, React Native and NativeWind. The `@/` alias points to the `app/` root. The share web export goes to `api/web`.
- **Verification**: `npm run typecheck` and Vitest in `api/`, and Vitest in `app/` (`app/vitest.config.mts`, `tests/**/*.test.ts`). Tests run only when explicitly authorized (see [quickstart](quickstart.md)).
- **Constraints**: No new dependencies, no database migrations, no route or URL changes, and no changes to user-visible text or error messages.

## Constitution check

| Principle | Gate | Status |
| --- | --- | --- |
| I. One source of truth | Card scoping and propagation across editor, list, share, QR, export, wallet and widget are unchanged. | Pass. No merge touches card data flow. |
| II. Predictable content | Limits, trimming, fallbacks and validation messages are preserved. | Pass. A8 and A9 are kept separate for this reason. A11 adds a drift guard. |
| III. Runtime compatibility | Expo route files, Docker context, Metro and NativeWind are unchanged. | Pass. Nothing moves in `app/app/`, and nothing is imported across packages at runtime. |
| IV. Security and data | Auth, validation, middleware order and per-route rate-limit instances are unchanged. | Pass. A2 keeps one limiter instance per route. |
| V. Small changes | File moves are kept apart from merges, and existing tooling is reused. | Pass. Batches B1 to B7 are separate. |

## Target structure

Only the paths that change are shown. Everything else stays where it is.

### API

```text
api/
├── src/
│   ├── app.ts                         (uses createRateLimiter; middleware order unchanged)
│   └── rate-limit.ts                  NEW  createRateLimiter(limit, message)            [A2]
├── shared/
│   ├── card-text-limits.ts            (unchanged; guarded by parity test)              [A11]
│   ├── vcard.ts                       NEW  escapeVcardValue (moved from sharing)        [A1]
│   └── openai.ts                      NEW  OpenAiClientOptions, postChatCompletion     [A5]
├── sharing/services/sharing.service.ts  re-exports escapeVcardValue from shared/vcard
├── wallet/services/google-wallet.service.ts  imports from ../../shared/vcard.js
├── scanner/
│   ├── utils/reader-shared.ts         NEW  ROTATION_FOR_DIRECTION, TextDirection,
│   │                                       CARD_BOUNDS_JSON_SCHEMA, toImageDataUrl,
│   │                                       CARD_READER_MODEL                           [A3 A4 A7]
│   └── services/openai-{card,badge}-reader.service.ts   use reader-shared + shared/openai
└── onboarding/services/openai-profile-copywriter.service.ts  uses shared/openai
```

### App

```text
app/
├── app/                               (UNCHANGED: Expo routes)
├── utils/
│   └── normalizeTitleKey.ts           NEW                                               [P1]
├── services/api/session.ts            + export userScopedKey(key)                       [P2]
├── tests/
│   └── text-limits-parity.test.ts     NEW  drift guard for api/app limit maps           [A11]
└── pages/
    ├── badgeScanner/                  REMOVED (moved into scanner)                      [P4]
    ├── scanner/
    │   ├── Components/EventNamePicker.tsx       ← badgeScanner/Components
    │   ├── Hooks/useEventNameSuggestions.ts     ← badgeScanner/Hooks
    │   └── Utils/scanImage.ts         NEW  shared image pipeline for card + badge       [P3]
    ├── cards/Utils/cardSectionLayout.ts         ← cards/cardSectionLayout.ts             [P5]
    ├── editView/Config/editViewConstants.ts     ← editView/editViewConstants.ts          [P6]
    └── profile/Utils/initials.ts      REMOVED (importers use @/utils/initials)          [P7]
```

## Implementation sequence

Each batch is one commit. Within a batch, update every importer in the same commit. After each batch, run the authorized checks from the [quickstart](quickstart.md) and compare them with the B0 baseline. If anything differs, revert that batch only.

| Batch | Scope | Files touched | Done when |
| --- | --- | --- | --- |
| **B0** Baseline | Record the starting results. | — | API typecheck, `test:local` and app `npm test` results are recorded, with any failures that already exist. |
| **B1** API shared helpers | A1: create `api/shared/vcard.ts`, re-export it from sharing and update the wallet import. A2: create `api/src/rate-limit.ts` and replace the five inline `rateLimit({...})` calls. | `api/shared/vcard.ts`, `api/sharing/services/sharing.service.ts`, `api/wallet/services/google-wallet.service.ts`, `api/src/rate-limit.ts`, `api/src/app.ts` | The typecheck passes. Each route still has its own limiter with the same limit and message. Middleware order in `app.ts` is unchanged line for line. |
| **B2** API scanner and OpenAI | A3, A4 and A7: create `reader-shared.ts` and use it in both readers. A5: create `api/shared/openai.ts` and replace the inline fetch in the card reader, badge reader and copywriter. A6 stays untouched. | `api/scanner/utils/reader-shared.ts`, `api/shared/openai.ts`, both reader services, the copywriter service | Request bodies are byte-identical: same keys, same order, same data URL. `api/tests/local/scanner.test.ts` still passes. Log event names, status codes and messages are unchanged. |
| **B3** App shared helpers | P1: create `normalizeTitleKey.ts` and replace the six inline uses, keeping caller fallbacks. P2: add `userScopedKey` to `session.ts` and replace the four local key builders. | `app/utils/normalizeTitleKey.ts`, `app/services/api/session.ts`, the 6 P1 files, the 4 P2 service files | The typecheck passes. Generated storage keys match the old ones for both signed-in and signed-out sessions. |
| **B4** App scanner pipeline | P3: create `pages/scanner/Utils/scanImage.ts` and switch both reader services to it. | `pages/scanner/Utils/scanImage.ts`, `cardReaderService.ts`, `badgeReaderService.ts` | Same resize edges (1600/1280), JPEG quality (0.8/0.7), crop padding (0.02), and the 180° rotation rule. Upload endpoints and timeouts are unchanged. |
| **B5** App file moves | P4, P5, P6 and P7. These are moves only, with no edits to the moved files' contents. | Moved files and their importers (see [research.md](research.md)) | `rg "pages/badgeScanner\|cards/cardSectionLayout\|editView/editViewConstants\|profile/Utils/initials" app` returns nothing. The typecheck passes. |
| **B6** Drift guard | A11: add `app/tests/text-limits-parity.test.ts`, which imports `CARD_TEXT_LIMITS` and `CONTACT_TEXT_LIMITS` from `app/utils/cardTextLayout` and from `../../api/shared/card-text-limits` and asserts they are deeply equal. | `app/tests/text-limits-parity.test.ts` | The test passes now and fails if either map changes on its own. |
| **B7** Final check | Run the full quickstart, including share export and card propagation where authorized. | — | Results match B0, and every check that did not run is recorded as "not run". |

**Phase 1 status (B1–B6):** committed in db0aabc. Both typechecks show only errors that predate this work. The current app suite passed. The API local suite has the same scanner assertion failure as the original revision.

## Phase 2 — component decomposition

The user chose this in the 2026-11-26 clarification, which gives the explicit authorization that Constitution V requires for a refactor. The release class is OTA-compatible JavaScript: no native code changes and no API changes. The rules are in [research.md § Decomposition rules](research.md#decomposition-rules). In short:
- State stays in the top component.
- Layouts become components with no hooks.
- The dispatcher keeps the original `if` order.
- File paths and exports stay the same.
- No memoization is added and no styles change.

### Target structure

```text
app/pages/cards/Templates/sections/
├── ProfessionalSectionRenderer.tsx        orchestrator: calls metrics hook, keeps the if-chain, renders a layout   [C1]
├── professional/
│   ├── professional.types.ts              Props, SharedPieceProps, ProfessionalLayoutProps
│   ├── useProfessionalLayoutMetrics.ts    current lines 332-493 (owns useWindowDimensions + companyFocusMeasuredHeight)
│   ├── ProfessionalPieces.tsx             ProfessionalName, ProfessionalRole, ProfessionalTagline, ProfessionalTaglineFooter
│   └── layouts/                           ClassicLayout, ClassicNewLayout, SpotlightLayout, BannerLayout, BannerNewLayout,
│                                          BadgeLayout, BadgeNewLayout, SpotlightNewLayout, EnterpriseSplitLayout (fallback)
├── ConnectionsSectionRenderer.tsx         orchestrator: metrics, actions, early return, if-chain                    [C2]
└── connections/
    ├── connections.types.ts               Props, ConnectionPresentation, ConnectionsLayoutProps
    ├── connectionPresentation.ts          SOCIAL_NAMES, isEmail, isPhone, getConnectionLabel, getConnectionPresentation,
    │                                      getConnectionIconName, getChannelGradient
    ├── ConnectionIcons.tsx                ConnectionIcon, ChannelSquircleIcon
    ├── useConnectionsLayoutMetrics.ts     current lines 244-282
    ├── connectionActions.ts               createConnectionActions(): save contact, share card, press/open URL (plain function)
    ├── ConnectionsGrid.tsx / ConnectionCopy.tsx / ConnectionsDock.tsx   from renderGrid / renderCopy / renderDock
    └── layouts/                           Minimal, CompactNew, Compact, EditorialNew, Editorial, Spotlight, BannerNew,
                                           Banner, Badge, ClassicNew, Classic (fallback)

app/pages/editView/
├── Config/cardSectionEditorConfig.ts      SECTIONS, name-field lists/limits, CARD_TAG_ICONS,                        [C3]
│                                          AVAILABLE_CONNECTION_FIELDS, IDENTITY_IMAGE_OPTIONS, CONNECTION_ROW_DRAG_STEP
├── Utils/professionalNameBudget.ts        part limits, change clamp, count label (plain functions)
├── Hooks/useConnectionFieldEditor.ts      connection state, refs, drag shared values, effect and 8 handlers
└── Components/
    ├── CardSectionEditor.tsx              orchestrator: owns remaining state, picks the zone
    └── cardSectionEditor/
        ├── CardEditorFieldGroup.tsx / EditorInput.tsx / DraggableConnectionRow.tsx
        ├── IdentityContentZone.tsx / ProfessionalContentZone.tsx / BioContentZone.tsx / ConnectionsContentZone.tsx
        └── WireframeFormEditor.tsx        the formLayout single-scroll form (current lines 1374-1628)

app/pages/contacts/
├── Utils/contactForm.ts                   FIELDS, limits, EMPTY_CONTACT_FORM, EMAIL_PATTERN, AUTOFILL_NOTICE,       [C4]
│                                          fitContactForm, fillEmptyFields, findDuplicateContact, getAvatarBgColor + types
├── Hooks/useContactReview.ts              all state, the double-tap gesture and every handler (current lines 210-415)
└── Components/
    ├── ContactReview.tsx                  orchestrator + re-exports from Utils/contactForm (importers unchanged)
    └── contactReview/                     ContactHeroHeader, ContactNotices, ContactMethodsGroup, ContactWorkGroup,
                                           ContactAddressGroup, ContactNotesGroup, ContactCardPhoto, ContactReviewActions
```

### Batches

Each batch is one commit and only moves code. Function bodies, JSX, classNames and style objects are copied unchanged, apart from receiving values through props or a metrics object instead of closure variables.

| Batch | Scope | Done when |
| --- | --- | --- |
| **B8** Safety net | Add `app/tests/section-renderer-parity.test.ts`. Use the `.ts` extension because `vitest.config.mts` only includes `tests/**/*.test.ts`, and build elements with `React.createElement` instead of JSX. It renders `ProfessionalSectionRenderer` and `ConnectionsSectionRenderer` with `react-dom/server` for every `templateId` × {default, `compact`, `compact`+`seamless`, `fullCardView`, `contentDriven`}, using one fully filled and one empty fixture, and stores inline snapshots. Commit it before any split. Also write the manual checklist for C3 and C4 into [quickstart.md](quickstart.md). | The snapshots are recorded on the current code. If a renderer cannot render in Node, for example because of a native-only import, record that and use the manual check for that renderer instead. |
| **B9** Professional renderer (C1) | Move in this order: types → pieces → metrics hook → one layout file per branch. The orchestrator keeps the 8-branch `if` order and the `spotlight && !inFixedCardSlot` condition. | The B8 snapshots are unchanged and the typecheck passes. The orchestrator is under 120 lines and every layout file is under 250. |
| **B10** Connections renderer (C2) | Move in this order: presentation helpers → icons → metrics → `createConnectionActions` → grid, copy and dock components → one layout file per branch. `if (!fields.length) return null` stays at the same point in the orchestrator. The `renderDockTile` helper moves with the Badge layout. | Same checks as B9. Save contact, share and link opening still call the same functions with the same arguments. |
| **B11** Contact review (C4) | Move the form helpers to `Utils/contactForm.ts` and re-export them, so `NewContactPage` and `ContactDetailPage` are unchanged. Move the state and handlers into `useContactReview`. Split the JSX into the 8 region components. | The typecheck passes. The manual C4 checklist matches its baseline: create, edit, view, duplicate replace on Android, rescan, rotate, crop toggle, double-tap viewer, save to phone and delete. |
| **B12** Card section editor (C3) | Move the config, then the 3 sub-components, the name budget functions and `useConnectionFieldEditor`, and finally the 4 zone components. `selectedIdentityImage`, `cardTagMenuOpen` and `formThemeOpen` stay in `CardSectionEditor`. | The typecheck passes. The manual C3 checklist matches its baseline: switch sections with an open picker, edit the name at the character budget, add a connection with each scope choice, drag to reorder, form layout steps 1 and 2, and the tag-required error. |
| **B13** Final check | Repeat the full quickstart, B8 snapshots and both manual checklists. | Everything matches the baseline, and anything that did not run is recorded as "not run". |

The order goes from most to least checkable. The renderers have snapshot coverage, so they go first. The editor, which is the most interactive, goes last. If a batch fails, revert only that batch.

**Phase 2 status (B8–B13):** the four components are split included in the component decomposition commit, along with the renderer snapshot test. TypeScript diagnostics match the starting tree. All 234 renderer snapshots match the original revision. Manual checks are pending. See [baseline.md](baseline.md) for verification details.

## Out of scope

- The keep-separate items in [research.md](research.md): A6, A8, A9, A10, P8 to P12.
- Folder casing renames and formatting changes in `app.ts`.
- **Wave 2 components, over 600 lines, deferred:** `IdentitySectionRenderer.tsx` (920), `LayoutTemplatePicker.tsx` (681), `AuthWelcomeFeatureCarousel.tsx` (669) and `ScannerCameraPage.tsx` (664). Once Phase 2 lands, they can follow the same rules as a separate feature.

Supporting artifacts are [research](research.md), [data model](data-model.md), [behavior contract](contracts/behavior.md) and [quickstart](quickstart.md).
