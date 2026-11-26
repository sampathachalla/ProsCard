# Research — duplication sweep and ownership

Sweep date 2026-11-26 on `feature/android`. Searched all API domain folders and `api/src`, plus `app/pages`, `app/common`, `app/utils`, `app/services` and `app/widgets`. Tests, generated native folders and `node_modules` were excluded.

Each finding is either **Merge**, where the code is identical so one copy replaces the others, or **Keep separate**, where the code looks alike but behaves differently.

## API findings

| ID | Finding | Evidence | Decision | Target |
| --- | --- | --- | --- | --- |
| A1 | The vCard escape helper lives in sharing, and wallet imports it across features. | `api/sharing/services/sharing.service.ts:42` `escapeVcardValue`; `api/wallet/services/google-wallet.service.ts:4` imports it | **Merge.** Move it to neutral shared code, and keep a re-export in sharing so existing imports keep working. | `api/shared/vcard.ts` |
| A2 | The rate-limiter options are repeated five times. Only `limit` and the message text differ. | `api/src/app.ts:79,83,85,86,87`. Each uses `windowMs:60_000, standardHeaders:'draft-8', legacyHeaders:false, message:{message}`. | **Merge** into `createRateLimiter(limit, message)`. Each call still creates its own limiter instance. | `api/src/rate-limit.ts` |
| A3 | The card and badge readers repeat the text-direction-to-rotation table, its `TextDirection` type and the `cardBounds` JSON schema. | `openai-card-reader.service.ts:9-15,44-54`; `openai-badge-reader.service.ts:6-12,34-44` | **Merge.** | `api/scanner/utils/reader-shared.ts` |
| A4 | The card and badge readers build the same image data URL. | `openai-card-reader.service.ts:119`; `openai-badge-reader.service.ts:95`: `` `data:${mimeType};base64,${image.replace(/\s/g,'')}` `` | **Merge** into `toImageDataUrl(input)`. | `api/scanner/utils/reader-shared.ts` |
| A5 | Three services repeat the same OpenAI request code: options type, `baseUrl` default, `fetchImpl` default, POST to `/chat/completions` with the same headers, and `AbortSignal.timeout`. | card reader `:28-33,94-124`; badge reader `:19-24,69-100`; profile copywriter `:117-148` | **Merge only the transport**: `OpenAiClientOptions` and `postChatCompletion(options, body): Promise<Response>`. Each caller keeps its own try/catch, log event names, HTTP error codes and messages, `response.ok` handling, payload parsing, model and schema. | `api/shared/openai.ts` |
| A6 | The palette extractor also calls OpenAI chat completions. | `api/media/services/palette-extractor.service.ts:133-170` | **Keep separate.** It reads `process.env.LLM_API`, has an 8 s timeout via `AbortController` and no injected fetch, and returns `null` on every failure. Moving it to A5 would change its failure and timeout behavior. | — |
| A7 | `CARD_READER_MODEL` is exported by the card reader and imported by the badge reader. | `openai-badge-reader.service.ts:3` | **Move** to `reader-shared.ts`. Re-export it from the card reader because tests and callers may import it from there. | `api/scanner/utils/reader-shared.ts` |
| A8 | `optionalFact` in onboarding looks like the other schemas' optional-text helpers. | `api/onboarding/utils/onboarding.schemas.ts:5` | **Keep separate.** Its trimming, limits and messages differ, so sharing it would change validation issue paths and messages. | — |
| A9 | `pickTaglines` normalization looks like title normalization. | `openai-profile-copywriter.service.ts:108` uses `/[^a-z0-9]+/g → ' '` | **Keep separate.** It inserts spaces and trims, which is a different transformation. | — |
| A10 | Wallet has its own `hexToRgb`. | `api/wallet/utils/wallet-card.ts:48` | **Keep.** It is the only API copy. The app copy lives in another package. | — |
| A11 | Card and contact text limits are duplicated across packages. | `api/shared/card-text-limits.ts` and `app/utils/cardTextLayout.ts:9-34` hold identical values. | **Keep both copies and add a drift guard.** Docker copies only `api/`, so the API cannot import app code at runtime. Add an app Vitest test that imports both maps and asserts they are deeply equal. The test runs only in Node, so it never ships in either runtime. | `app/tests/text-limits-parity.test.ts` |

## App findings

| ID | Finding | Evidence | Decision | Target |
| --- | --- | --- | --- | --- |
| P1 | The title normalization `title.toLowerCase().replace(/[^a-z0-9]/g,'')` appears six times. | `common/ui/SocialMediaIcon.tsx:26`, `addCard/Components/AddContactSheet.tsx:18`, `addCard/Components/QuickAddContacts.tsx:7`, `addCard/Hooks/useAddCard.ts:226`, `editView/Components/CardSectionEditor.tsx:552`, `profile/Services/profileConnections.ts:22` | **Merge** into `normalizeTitleKey(value)`. Fallbacks such as `|| 'custom'` and ID or timestamp building stay with the callers. | `app/utils/normalizeTitleKey.ts` |
| P2 | Four services build the same user-scoped storage key: `session?.user.id ? \`${key}:${id}\` : key`. | `cards/Services/cardsService.ts:22`, `contacts/Services/eventNamesService.ts:16`, `onboarding/Services/onboardingService.ts:14`, `profile/Services/profileService.ts:15` | **Merge** into `userScopedKey(key)`, placed next to `getSession`. The resulting key strings must not change. | `app/services/api/session.ts` (new export) |
| P3 | The card and badge scanner services repeat five image helpers word for word: `resizeFor`, `render`, `orientedSize`, the crop function and `straightenOnDevice`, along with their size constants. | `scanner/Services/cardReaderService.ts:9-91`; `scanner/Services/badgeReaderService.ts:7-80` | **Merge.** `cropToBounds(uri, size, bounds, rotation, padX = CROP_PADDING, padY = CROP_PADDING)` covers both, because the badge version is the card version with default padding. The upload calls (`/scanner/read` vs `/scanner/read-badge`) and the result shapes stay in each service. | `app/pages/scanner/Utils/scanImage.ts` |
| P4 | The `badgeScanner` feature has only two files, and only `scanner` uses them. | `scanner/Components/BadgeEventSheet.tsx:6-7` | **Move** into the scanner feature. | `pages/scanner/Components/EventNamePicker.tsx`, `pages/scanner/Hooks/useEventNameSuggestions.ts` |
| P5 | `cardSectionLayout.ts` sits loose in the cards feature root. | `pages/cards/cardSectionLayout.ts`, imported by `cards/Templates/sections/IdentitySectionRenderer.tsx:16` and `fullCard/Components/CardDetailView.tsx:6` | **Move** to the feature's `Utils/`. | `pages/cards/Utils/cardSectionLayout.ts` |
| P6 | `editViewConstants.ts` sits loose in the editView feature root. | 3 importers in `editView/Components` | **Move** to `Config/`, matching `addCard/Config` and `share/Config`. | `pages/editView/Config/editViewConstants.ts` |
| P7 | `pages/profile/Utils/initials.ts` only re-exports `@/utils/initials`. | 1-line file | **Remove the indirection.** Point its importers at `@/utils/initials`, then delete the file. Do this only if it is not part of a public facade. | — |
| P8 | Top-level `app/services/{cards,onboarding,profile}Service.ts` are re-export facades. | `app/services/cardsService.ts:1-2` | **Keep.** Many callers import them, and deleting them would only add import churn. | — |
| P9 | Three zustand `persist` stores have similar setup. | `home/Stores/cardViewPreferenceStore.ts`, `profile/Stores/editorPreferenceStore.ts`, `profile/Stores/notificationPreferenceStore.ts` | **Keep separate.** Each has its own name, version, `partialize` and `migrate`, so a factory would save almost nothing and put persisted keys at risk. | — |
| P10 | `fullCard`, `previewCard` and `walletCard` are used by several features. | Imported from `cards`, `home`, `share`, `addCard` and `editView` | **Keep** them as shared card-surface features under `pages/`. Moving them to `common/` would mix feature logic into the shared UI folder. | — |
| P11 | `app/utils/vcard.ts` and the API's vCard builder produce the same format. | `app/utils/vcard.ts:24`, `api/sharing/services/sharing.service.ts:181` | **Keep separate.** They are in different runtime packages, and the app builder has no escaping step to share. | — |
| P12 | Folder casing is mixed (`Components/` vs `types/`). | All features | **Keep as is.** Windows filesystems ignore case, so case-only renames need a two-step git move and touch every import. This is high churn for no behavior gain. | — |

## Component decomposition findings (Phase 2)

These are the four largest app components. Phase 1 is already implemented in the working tree. Line counts were measured after it.

| ID | File | Lines | Internal shape | Importers |
| --- | --- | --- | --- | --- |
| C1 | `pages/cards/Templates/sections/ProfessionalSectionRenderer.tsx` | 1,561 | 4 small piece components (`ProfessionalName`, `ProfessionalRole`, `ProfessionalTagline`, `ProfessionalTaglineFooter`), then the main component. The main component has ~160 lines of computed sizes (`:332-493`, one `useWindowDimensions` and one `useState`), then 8 `if (section.templateId === …)` layout branches and a fallback. One branch has an extra condition: `spotlight && !inFixedCardSlot`. | `Templates/SectionTemplateRenderer.tsx` |
| C2 | `pages/cards/Templates/sections/ConnectionsSectionRenderer.tsx` | 1,475 | 7 pure helpers (`isEmail`, `isPhone`, `getConnectionLabel`, `getConnectionPresentation`, `getConnectionIconName`, `getChannelGradient`, `SOCIAL_NAMES`) and 2 icon components. The main component has computed sizes (`:244-282`), 3 action handlers, 3 render helpers (`renderDock`, `renderGrid`, `renderCopy`), an early `if (!fields.length) return null`, then 10 layout branches and a fallback. | `Templates/SectionTemplateRenderer.tsx` |
| C3 | `pages/editView/Components/CardSectionEditor.tsx` | 1,653 | Config constants (`:65-135`) and 3 sub-components (`CardEditorFieldGroup`, `EditorInput`, `DraggableConnectionRow`). The main component has 10 `useState`, 2 `useRef`, 2 `useSharedValue` and 1 `useEffect`. It also has the professional-name budget logic (`:481-507`), 8 connection handlers (`:531-609`) and 4 content zones: identity `:611`, professional `:790`, bio `:1044` and connections `:1073`. | `editView/EditViewPage.tsx` |
| C4 | `pages/contacts/Components/ContactReview.tsx` | 949 | Form config and pure helpers (`:59-191`), several exported. The main component has 13 `useState`, 2 capture/reader hooks, 1 `useMemo`, 1 `useEffect`, about 10 handlers (`:235-415`), and one JSX tree with 8 marked regions: hero, notices, contact methods, work, address, notes, card photo with overlays, and bottom actions. | `contacts/ContactDetailPage.tsx` (type `ContactFormValues`), `contacts/NewContactPage.tsx` (`EMPTY_CONTACT_FORM`, `fillEmptyFields`, `findDuplicateContact`, `AUTOFILL_NOTICE` and types) |

No test in `app/tests` imports these four files, so they have no automated coverage today.

### Decomposition rules

| Decision | Rationale | Alternative considered |
| --- | --- | --- |
| **All `useState`, `useRef`, `useSharedValue` and `useEffect` calls stay owned by the top component.** They either remain in it or move into a custom hook it calls. Sub-components get values and callbacks through props. | A custom hook runs inside the calling component, so state lifetime stays the same. Moving state into a zone or layout component would reset it whenever that zone unmounts, for example when the user switches editor sections or card layouts. | Moving state next to the JSX that uses it is more idiomatic, but it changes behavior. |
| **A layout branch becomes a presentational component with no hooks.** It receives one props object: the computed metrics, theme slots and shared flags. | Each branch is already a pure function of values computed above it. | A lookup table from `templateId` to component would drop the `spotlight && !inFixedCardSlot` condition and the fallback order. |
| **The dispatcher keeps the original `if` order exactly,** including extra conditions and the fallback branch. | Template matching is order-sensitive. | — |
| **Logic that uses no hooks becomes a plain function, not a `use…` hook.** Examples are the connection action handlers and the professional-name budget. | Plain functions are easier to test, and the name does not suggest React state. | Wrapping them in fake hooks would add `useCallback` noise and change identity semantics. |
| **The original file path and export names stay.** The orchestrator remains at its current path, new files go in a sibling folder, and `ContactReview.tsx` re-exports its form helpers. | This means zero importer changes and no risk to Expo routes. | Moving to `sections/professional/index.tsx` would change import paths. |
| **No `React.memo`, no new `useCallback` or `useMemo`, and no styling or className edits.** | Memoization changes when components re-render. These are pure moves. | — |
| **Make a parity check before each split.** Before touching C1 and C2, add Node render snapshots (`react-dom/server` + `react-native-web`, both already installed) for each `templateId` under a fixed set of props. C3 and C4 have too much interaction and too many native dependencies for that, so they use a written manual scenario checklist. | It gives a mechanical before/after comparison where possible, with no new dependencies. | A component-testing library would be a dependency change, which is out of scope. |

## Ownership rules (how files are placed)

| Decision | Rationale | Alternative considered |
| --- | --- | --- |
| A helper used by one feature lives in that feature's folder. | A maintainer finds everything for a feature in one place. | A global `utils` folder for everything would hide which feature owns what. |
| A helper used by two or more API domains goes in `api/shared/`. Express request plumbing goes in `api/src/`. | Domain-neutral code then has an obvious home. | Importing one domain's service from another domain, as wallet did from sharing, couples the two features. |
| A pure helper used by two or more app features goes in `app/utils/`. Shared UI goes in `app/common/`. Session and transport code goes in `app/services/api/`. | These folders already exist with these roles. | A new `app/shared/` root would be one more place to look. |
| Route files in `app/app/` are never moved or renamed. | Expo Router derives URLs from file paths. | — |
