# Tasks: VC Pros workspace reorganization

**Input**: Design documents from `specs/002-workspace-reorganization/`: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md), [data-model.md](data-model.md), [contracts/behavior.md](contracts/behavior.md), [quickstart.md](quickstart.md)

**Tests**: The spec and plan explicitly ask for parity checks: the text-limit drift guard (B6) and the renderer snapshots (B8). Running any test, typecheck excepted, needs explicit user authorization under `CLAUDE.md`. Record anything that did not run as "not run".

**Status markers**: `[x]` means the task is implemented in the working tree and its diff was reviewed on 2026-11-26. `[ ]` means it is not done. A checked implementation task does **not** mean its tests passed.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: can run in parallel (different files, no dependency on unfinished tasks)
- **[Story]**: US1–US8, defined under each phase below

## Ground rules for every task

1. **Move code only.** Copy function bodies, JSX, classNames, style objects, strings and log names unchanged. The only allowed edits are passing values through props or a parameters object instead of closure variables, and adding `import`/`export` lines.
2. **State stays in the top component.** Every `useState`, `useRef`, `useSharedValue` and `useEffect` stays in the original top-level component or in a custom hook that component calls. Never move state into a zone or layout component (see [research.md § Decomposition rules](research.md#decomposition-rules)).
3. **Keep the original file path and export names.** Importers must not need changes unless a task says otherwise.
4. **Add no `React.memo`, `useCallback` or `useMemo`,** and no dependencies.
5. **Commit once per batch** (B-number). Run `npx tsc --noEmit -p .` in the package you touched after each batch. Known errors that predate this work: `api/cards/utils/card.schemas.ts:60-63` (2) and `app/tests/card-layout-matrix.test.ts` (12). Any other error blocks the batch.

---

## Phase 1: Setup — baseline (B0)

**Purpose**: record the starting results so every later batch has something to compare against.

- [x] T001 Run `npx tsc --noEmit -p .` in `api/` and `app/` on the pre-change commit `7a1cc87`, or on the current tree for Phase 2, and record the error counts in `specs/002-workspace-reorganization/baseline.md`
- [x] T002 With user authorization, run `npm run test:local` in `api/` and `npm test` in `app/` and record the pass and fail counts in `specs/002-workspace-reorganization/baseline.md`. Without authorization, write "not run".

---

## Phase 2: Foundational — blocking prerequisites

**Purpose**: Phase 1 code must be committed before Phase 2 starts, so the two can be reverted separately. The B8 snapshot safety net must exist before US5 and US6.

- [x] T003 Delete the empty folders `app/pages/badgeScanner/Components/` and `app/pages/badgeScanner/Hooks/`, then `app/pages/badgeScanner/`
- [ ] T004 Commit Phase 1 (US1–US4 files listed below) on `feature/android` as one or more commits, keeping API and app separate
- [x] T005 Create `app/tests/section-renderer-parity.test.ts`. It must be `.ts`, because `app/vitest.config.mts` includes only `tests/**/*.test.ts`. Use `React.createElement` (no JSX) and `renderToStaticMarkup` from `react-dom/server`. Render `ProfessionalSectionRenderer` from `@/pages/cards/Templates/sections/ProfessionalSectionRenderer` for each templateId: `classic`, `classic-new`, `spotlight`, `spotlight-new`, `banner`, `banner-new`, `badge`, `badge-new`, plus one unknown id for the fallback. Use each of these prop sets: `{}`, `{compact:true}`, `{compact:true,seamless:true}`, `{compact:true,fullCardView:true}`, `{contentDriven:true}`. Do this with one fully filled section fixture and one empty fixture with `showEmpty:true`, and assert `toMatchSnapshot()`.
- [x] T006 In the same file, `app/tests/section-renderer-parity.test.ts`, add the same matrix for `ConnectionsSectionRenderer` from `@/pages/cards/Templates/sections/ConnectionsSectionRenderer`. Its templateIds are `minimal`, `compact`, `compact-new`, `editorial`, `editorial-new`, `spotlight`, `banner`, `banner-new`, `badge`, `classic`, `classic-new`, plus one unknown id. Use a filled fixture with email, phone, website, address, linkedin and whatsapp, and an empty one. Add `homepagePreview:true` as an extra prop set.
- [ ] T007 With user authorization, run `npx vitest run tests/section-renderer-parity.test.ts` in `app/` to write the snapshots, and commit them. If a renderer cannot render in Node, for example because of a native-only import, remove its cases, note it in `specs/002-workspace-reorganization/baseline.md`, and use the manual check for that story instead.
- [ ] T008 Before touching any code, record baseline results for the manual checklists "Contact review" and "Card editor" in [quickstart.md § Phase 2 checks](quickstart.md#phase-2-checks) to `specs/002-workspace-reorganization/baseline.md`, with user authorization for device or emulator use.

**Checkpoint**: Phase 1 is committed, the snapshots are recorded and the manual baselines are recorded.

---

## Phase 3: US1 — API shared helpers (B1, B2) ✅ implemented

**Goal**: API code that was repeated across domains now exists once (research A1–A5, A7).
**Independent test**: the API typecheck has only the known errors, and `npm run test:local` gives the same results as the baseline. `scanner.test.ts` checks the request body and data URL.

- [x] T009 [P] [US1] Create `api/shared/vcard.ts` with `escapeVcardValue` moved from `api/sharing/services/sharing.service.ts`. Keep `export { escapeVcardValue } from '../../shared/vcard.js'` in the sharing service.
- [x] T010 [P] [US1] Point the import in `api/wallet/services/google-wallet.service.ts` at `../../shared/vcard.js`
- [x] T011 [P] [US1] Create `api/src/rate-limit.ts` with `createRateLimiter(limit, message)`. Its options are `windowMs:60_000`, `standardHeaders:'draft-8'`, `legacyHeaders:false`, `message:{message}`.
- [x] T012 [US1] Replace the 5 inline `rateLimit({...})` calls in `api/src/app.ts` with `createRateLimiter`. Keep the limits (`authRateLimitMax??20`, `profileCopyRateLimitMax??10`, `30`, `300`, `scannerRateLimitMax??20`), the messages and the middleware order.
- [x] T013 [P] [US1] Create `api/scanner/utils/reader-shared.ts` with `ROTATION_FOR_DIRECTION`, `TextDirection`, `CARD_READER_MODEL`, `CARD_BOUNDS_JSON_SCHEMA` and `toImageDataUrl`
- [x] T014 [P] [US1] Create `api/shared/openai.ts` with `OpenAiClientOptions` and `createChatCompletionClient(options)`. The body is passed as a thunk so that errors while building it are still caught by the caller's try/catch.
- [x] T015 [US1] Use `reader-shared` and `shared/openai` in `api/scanner/services/openai-card-reader.service.ts`, re-exporting `CARD_READER_MODEL`, and in `api/scanner/services/openai-badge-reader.service.ts`
- [x] T016 [US1] Use `createChatCompletionClient` in `api/onboarding/services/openai-profile-copywriter.service.ts`, keeping its log names and error messages
- [ ] T017 [US1] With authorization, run `npm run test:local` in `api/` and compare with the baseline from T002

---

## Phase 4: US2 — App shared helpers (B3, B4) ✅ implemented

**Goal**: app code that was repeated across features now exists once (research P1–P3).
**Independent test**: the app typecheck has only the known errors, and the storage keys and scanner image outputs match the old code.

- [x] T018 [P] [US2] Create `app/utils/normalizeTitleKey.ts`: `value.toLowerCase().replace(/[^a-z0-9]/g, '')`
- [x] T019 [US2] Use `normalizeTitleKey` in `app/common/ui/SocialMediaIcon.tsx`, `app/pages/addCard/Components/AddContactSheet.tsx`, `app/pages/addCard/Components/QuickAddContacts.tsx`, `app/pages/addCard/Hooks/useAddCard.ts`, `app/pages/editView/Components/CardSectionEditor.tsx` and `app/pages/profile/Services/profileConnections.ts`, keeping the callers' `|| 'custom'` fallbacks
- [x] T020 [P] [US2] Add `userScopedKey(key)` to `app/services/api/session.ts`. It returns `` `${key}:${userId}` `` when signed in and `key` otherwise.
- [x] T021 [US2] Replace the local key builders with `userScopedKey` in `app/pages/cards/Services/cardsService.ts`, `app/pages/contacts/Services/eventNamesService.ts`, `app/pages/onboarding/Services/onboardingService.ts` and `app/pages/profile/Services/profileService.ts`
- [x] T022 [P] [US2] Create `app/pages/scanner/Utils/scanImage.ts` with `WORKING_MAX_EDGE=1600`, `READER_MAX_EDGE=1280`, `STORED_QUALITY=0.8`, `CROP_PADDING=0.02`, `Size`, `resizeFor`, `render`, `orientedSize`, `cropToBounds` and `straightenOnDevice`
- [x] T023 [US2] Use `scanImage` in `app/pages/scanner/Services/cardReaderService.ts` and `app/pages/scanner/Services/badgeReaderService.ts`

---

## Phase 5: US3 — App file moves (B5) ✅ implemented

**Goal**: feature files live in their owner's standard subfolder (research P4–P7).
**Independent test**: `rg "pages/badgeScanner|cards/cardSectionLayout|editView/editViewConstants|profile/Utils/initials" app` returns nothing (verified 2026-11-26).

- [x] T024 [P] [US3] Move `app/pages/badgeScanner/Components/EventNamePicker.tsx` → `app/pages/scanner/Components/EventNamePicker.tsx` and `app/pages/badgeScanner/Hooks/useEventNameSuggestions.ts` → `app/pages/scanner/Hooks/useEventNameSuggestions.ts`, and update `app/pages/scanner/Components/BadgeEventSheet.tsx`
- [x] T025 [P] [US3] Move `app/pages/cards/cardSectionLayout.ts` → `app/pages/cards/Utils/cardSectionLayout.ts`, and update `app/pages/cards/Templates/sections/IdentitySectionRenderer.tsx` and `app/pages/fullCard/Components/CardDetailView.tsx`
- [x] T026 [P] [US3] Move `app/pages/editView/editViewConstants.ts` → `app/pages/editView/Config/editViewConstants.ts`, and update `EditModeBar.tsx`, `SectionPickerButton.tsx` and `SectionPickerModal.tsx` in `app/pages/editView/Components/`
- [x] T027 [P] [US3] Delete `app/pages/profile/Utils/initials.ts` and point `app/pages/profile/Components/ProfileHero.tsx` at `@/utils/initials`

---

## Phase 6: US4 — Text-limit drift guard (B6) ✅ implemented

**Goal**: the API and app copies of the text limits cannot drift apart without a failing test (research A11).
**Independent test**: the test passes now, and changing one value in either file makes it fail.

- [x] T028 [US4] Create `app/tests/text-limits-parity.test.ts`. It asserts that `CARD_TEXT_LIMITS` and `CONTACT_TEXT_LIMITS` from `@/utils/cardTextLayout` deep-equal those from `../../api/shared/card-text-limits`.
- [ ] T029 [US4] With authorization, run `npx vitest run tests/text-limits-parity.test.ts` in `app/` and record the result

**Checkpoint (Phase 1 of plan)**: US1–US4 are complete, and B7 is covered by T017, T029 and T067.

---

## Phase 7: US5 — Split `ProfessionalSectionRenderer` (B9)

**Goal**: `app/pages/cards/Templates/sections/ProfessionalSectionRenderer.tsx` (1,561 lines) becomes an orchestrator under 120 lines, plus focused files.
**Independent test**: the T005 snapshots are unchanged and the typecheck passes.
**Depends on**: T005 and T007.

Current line map: props type `:25-38`, `SharedPieceProps` `:39-44`, pieces `:45-319`, main component `:320`, metrics `:332-493`, branches `classic :496`, `classic-new :614`, `spotlight && !inFixedCardSlot :751`, `banner :862`, `banner-new :1017`, `badge :1117`, `badge-new :1239`, `spotlight-new :1333`, fallback (Enterprise Split) `:1437-end`.

- [x] T030 [US5] Create `app/pages/cards/Templates/sections/professional/professional.types.ts`. Move `Props` and `SharedPieceProps` there and export them. Define `ProfessionalLayoutProps` as the original `Props` plus the return type of `useProfessionalLayoutMetrics`.
- [x] T031 [US5] Create `app/pages/cards/Templates/sections/professional/ProfessionalPieces.tsx`. Move `ProfessionalName`, `ProfessionalRole`, `ProfessionalTagline` and `ProfessionalTaglineFooter` (`:45-319`) there unchanged and import them back.
- [x] T032 [US5] Create `app/pages/cards/Templates/sections/professional/useProfessionalLayoutMetrics.ts`. Move lines `:332-493` into `useProfessionalLayoutMetrics(props)`: the `useWindowDimensions` call, the `companyFocusMeasuredHeight` state, `getVal`, and every computed value through `executiveRoleFontSize`. Return them all, including `setCompanyFocusMeasuredHeight`, `shared` and `inFixedCardSlot`. Call it as the first statement of `ProfessionalSectionRenderer`.
- [x] T033 [P] [US5] Create `app/pages/cards/Templates/sections/professional/layouts/ClassicLayout.tsx` from the body of the `classic` branch (`:496-612`), with props `ProfessionalLayoutProps` and no hooks
- [x] T034 [P] [US5] Create `app/pages/cards/Templates/sections/professional/layouts/ClassicNewLayout.tsx` from the `classic-new` branch (`:614-748`)
- [x] T035 [P] [US5] Create `app/pages/cards/Templates/sections/professional/layouts/SpotlightLayout.tsx` from the `spotlight` branch (`:751-860`)
- [x] T036 [P] [US5] Create `app/pages/cards/Templates/sections/professional/layouts/BannerLayout.tsx` from the `banner` branch (`:862-1015`). It uses `setCompanyFocusMeasuredHeight` from its props in `onLayout`.
- [x] T037 [P] [US5] Create `app/pages/cards/Templates/sections/professional/layouts/BannerNewLayout.tsx` from the `banner-new` branch (`:1017-1115`)
- [x] T038 [P] [US5] Create `app/pages/cards/Templates/sections/professional/layouts/BadgeLayout.tsx` from the `badge` branch (`:1117-1237`)
- [x] T039 [P] [US5] Create `app/pages/cards/Templates/sections/professional/layouts/BadgeNewLayout.tsx` from the `badge-new` branch (`:1239-1331`)
- [x] T040 [P] [US5] Create `app/pages/cards/Templates/sections/professional/layouts/SpotlightNewLayout.tsx` from the `spotlight-new` branch (`:1333-1436`)
- [x] T041 [P] [US5] Create `app/pages/cards/Templates/sections/professional/layouts/EnterpriseSplitLayout.tsx` from the fallback (`:1437-end`)
- [x] T042 [US5] Rewrite the body of `ProfessionalSectionRenderer` in `app/pages/cards/Templates/sections/ProfessionalSectionRenderer.tsx` to call the hook, then keep the same `if` chain in the same order: `classic`, `classic-new`, `spotlight && !metrics.inFixedCardSlot`, `banner`, `banner-new`, `badge`, `badge-new`, `spotlight-new`, then fallback. Each branch returns `<XLayout {...props} {...metrics} />`. Keep the exported name and signature unchanged.
- [ ] T043 [US5] Run `npx tsc --noEmit -p .` in `app/`. With authorization, run `npx vitest run tests/section-renderer-parity.test.ts`. Both must be unchanged from the baseline. Then commit as B9.

---

## Phase 8: US6 — Split `ConnectionsSectionRenderer` (B10)

**Goal**: `app/pages/cards/Templates/sections/ConnectionsSectionRenderer.tsx` (1,475 lines) becomes an orchestrator under 120 lines, plus focused files.
**Independent test**: the T006 snapshots are unchanged and the typecheck passes. Save contact, share and link opening still call `saveDirectlyToNativeContacts`, `Share.share` and `Linking.openURL` with the same arguments.
**Depends on**: T006 and T007. Can run in parallel with US5, since the files are different.

Current line map: `Props :35-58`, `ConnectionPresentation :59-63`, helpers `:64-186` (`SOCIAL_NAMES`, `isEmail`, `isPhone`, `getConnectionLabel`, `getConnectionPresentation`, `FontAwesome6Name`, `getConnectionIconName`, `getChannelGradient`), icons `ConnectionIcon :148`, `ChannelSquircleIcon :187-227`, main `:228`, metrics `:244-282`, handlers `:284-341` and `:409-417`, `renderDock :343-359`, `renderGrid :361-405`, early return `:407`, `renderCopy :419-469`, branches `minimal :472`, `compact-new :549`, `compact :644`, `editorial-new :742`, `editorial :849`, `spotlight :930`, `banner-new :1058`, `banner :1160`, `badge :1262` (with `renderDockTile :1264`), `classic-new :1346`, fallback `classic :1445-end`.

- [x] T044 [P] [US6] Create `app/pages/cards/Templates/sections/connections/connectionPresentation.ts`. Move `SOCIAL_NAMES`, `isEmail`, `isPhone`, `getConnectionLabel`, `getConnectionPresentation`, `FontAwesome6Name`, `getConnectionIconName` and `getChannelGradient` there unchanged.
- [x] T045 [P] [US6] Create `app/pages/cards/Templates/sections/connections/ConnectionIcons.tsx` with `ConnectionIcon` and `ChannelSquircleIcon` moved unchanged
- [x] T046 [P] [US6] Create `app/pages/cards/Templates/sections/connections/connections.types.ts` with `Props`, `ConnectionPresentation` and `ConnectionsLayoutProps`. The layout props are the original props plus metrics, actions and the bound render components.
- [x] T047 [US6] Create `app/pages/cards/Templates/sections/connections/useConnectionsLayoutMetrics.ts`. Move `:244-282` there, from `boxed` through `fillIconSize`, including `useWindowDimensions`, `fields` and `fontFamily`/`letterSpacing`.
- [x] T048 [US6] Create `app/pages/cards/Templates/sections/connections/connectionActions.ts` with the plain function `createConnectionActions({ fields, cardMetadata, onSaveContact, onShareCard, interactiveActions })`. It returns `handleSaveContact`, `handleShareCard`, `interactiveActionUrl` and `handlePress`, with bodies moved unchanged from `:284-341` and `:409-417`.
- [x] T049 [US6] Create `ConnectionsGrid.tsx` (from `renderGrid`, taking `fillSlot` as a prop), `ConnectionCopy.tsx` (from `renderCopy`, taking `fillSlot`, `densePreview`, `compactHomepagePreview`, `compact`, `fontFamily` and `letterSpacing` as props) and `ConnectionsDock.tsx` (from `renderDock`, returning `null` when `!fullCardView`), all in `app/pages/cards/Templates/sections/connections/`
- [x] T050 [P] [US6] Create these files under `app/pages/cards/Templates/sections/connections/layouts/`, one per branch body, with no hooks: `MinimalLayout.tsx`, `CompactNewLayout.tsx`, `CompactLayout.tsx`, `EditorialNewLayout.tsx`, `EditorialLayout.tsx`, `SpotlightLayout.tsx`, `BannerNewLayout.tsx`, `BannerLayout.tsx`, `BadgeLayout.tsx` (include `renderDockTile`) and `ClassicNewLayout.tsx`. Inside them, replace calls to `renderGrid(...)`, `renderCopy(...)` and `renderDock()` with `<ConnectionsGrid …/>`, `<ConnectionCopy …/>` and `<ConnectionsDock …/>`.
- [x] T051 [P] [US6] Create `app/pages/cards/Templates/sections/connections/layouts/ClassicLayout.tsx` from the fallback (`:1445-end`)
- [x] T052 [US6] Rewrite the body of `ConnectionsSectionRenderer` in `app/pages/cards/Templates/sections/ConnectionsSectionRenderer.tsx` to call the metrics hook, then `createConnectionActions`. Keep `if (!fields.length) return null;` right after the metrics, as today, then keep the same `if` order: `minimal`, `compact-new`, `compact`, `editorial-new`, `editorial`, `spotlight`, `banner-new`, `banner`, `badge`, `classic-new`, then fallback. Keep the exported name and signature unchanged.
- [ ] T053 [US6] Run `npx tsc --noEmit -p .` in `app/`. With authorization, run the parity snapshots. Both must be unchanged from the baseline. Then commit as B10.

---

## Phase 9: US7 — Split `ContactReview` (B11)

**Goal**: `app/pages/contacts/Components/ContactReview.tsx` (949 lines) becomes an orchestrator under 120 lines.
**Independent test**: the typecheck passes and the "Contact review" manual checklist in [quickstart.md](quickstart.md#phase-2-checks) matches the T008 baseline.
**Depends on**: T008. It is independent of US5 and US6.

Current line map: config and helpers `:59-191` (`AutofillIcon`, types `ContactFieldKey`/`ContactFormValues`/`ReviewNotice`/`FieldConfig`, `FIELDS`, `CONTACT_FIELD_LIMITS`, `EMPTY_CONTACT_FORM`, `EMAIL_PATTERN`, `AUTOFILL_NOTICE`, `fitContactForm`, `AUTOFILL_KEYS`, `fillEmptyFields`, `normalizedText`, `normalizedPhone`, `findDuplicateContact`, `getAvatarBgColor`), `ContactReviewProps :130-156`, main `:193`, state and handlers `:210-415`, JSX `:418-end` with regions: duplicate banner `:429`, hero `:437-564`, notices `:565-584`, contact methods `:587-727`, work `:728-772`, address `:773-811`, notes `:812-839`, card photo with overlays and spinner `:840-970`, bottom actions `:971-end`.

- [x] T054 [US7] Create `app/pages/contacts/Utils/contactForm.ts` and move `:61-191` there unchanged (everything except `AutofillIcon` and `ContactReviewProps`). In `app/pages/contacts/Components/ContactReview.tsx`, add `export { EMPTY_CONTACT_FORM, AUTOFILL_NOTICE, fillEmptyFields, findDuplicateContact } from '../Utils/contactForm'` and `export type { ContactFieldKey, ContactFormValues, ReviewNotice } from '../Utils/contactForm'`, so that `app/pages/contacts/NewContactPage.tsx` and `app/pages/contacts/ContactDetailPage.tsx` stay unchanged.
- [x] T055 [US7] Create `app/pages/contacts/Hooks/useContactReview.ts` with `useContactReview(props)`. Move `:210-415` there in the same order: every `useState`, `useCardCapture`, `useCardReader`, `formRef` with its `useEffect`, `duplicateContact` `useMemo`, the `openViewer` gesture, and every handler (`handleSaveToPhoneContacts`, `setField`, `replaceCard`, `rotate`, `toggleCrop`, `validate`, `save`, `replaceDuplicate`, `confirmDelete`, `openLink`). Keep `replaceDuplicate` as a hoisted `async function`, because `save` calls it before its definition. Also move the derived values `initials`, `avatarBg`, `cleanedPhone`, `cleanedSecondaryPhone`, `cleanedEmail`, `cleanedWebsite` and `formattedWebsiteUrl`. Return everything, and call it first in `ContactReview`.
- [x] T056 [P] [US7] Create `ContactHeroHeader.tsx` (`:437-564`), `ContactNotices.tsx` (`:565-584`), `ContactMethodsGroup.tsx` (`:587-727`), `ContactWorkGroup.tsx` (`:728-772`), `ContactAddressGroup.tsx` (`:773-811`), `ContactNotesGroup.tsx` (`:812-839`), `ContactCardPhoto.tsx` (`:840-970`) and `ContactReviewActions.tsx` (`:971` to the end of the actions block) in `app/pages/contacts/Components/contactReview/`. Each takes the values it uses from the `useContactReview` result as props and has no hooks.
- [x] T057 [US7] Rewrite the JSX of `ContactReview` in `app/pages/contacts/Components/ContactReview.tsx`. Keep `KeyboardAvoidingView`, `ScrollView`, the duplicate banner and any modals at their current positions, and render the 8 region components in the original order.
- [ ] T058 [US7] Run `npx tsc --noEmit -p .` in `app/`. With authorization, run the "Contact review" manual checklist and compare it with the T008 baseline. Then commit as B11.

---

## Phase 10: US8 — Split `CardSectionEditor` (B12)

**Goal**: `app/pages/editView/Components/CardSectionEditor.tsx` (1,715 lines now) becomes an orchestrator under 250 lines.
**Independent test**: the typecheck passes and the "Card editor" manual checklist matches the T008 baseline. State such as an open identity image picker, an open tag menu or a typed custom-field search must still be there after switching sections.
**Depends on**: T008 and T019, which already changed this file. Do it last.

Current line map: constants `:65-135` (`SECTIONS`, `IdentityImageField`, `ProfessionalNameField`, `PROFESSIONAL_NAME_FIELDS`, `PROFESSIONAL_NAME_CHARACTER_LIMIT`, `PROFESSIONAL_NAME_PART_LIMITS`, `CARD_TAG_ICONS`, `AVAILABLE_CONNECTION_FIELDS`, `IDENTITY_IMAGE_OPTIONS`), `CardEditorFieldGroup :137-188`, `EditorInput :189-258`, `CONNECTION_ROW_DRAG_STEP :259`, `DraggableConnectionRow :261-391`, main `:392`, state `:450-471`, name budget `:481-507`, connection logic `:511-609`, `renderIdentityImageField :612`, `compactIdentityContent :679`, `identityContent :756`, `compactProfessionalContent :791`, `professionalContent :901`, `bioContent :1047`, `connectionsContent :1074`, `activeContent :1335`, connection field helpers `:1354-1373`, `wireframeForm :1374-1628`, `editZone :1629`, final return `:1691-end`.

- [x] T059 [US8] Create `app/pages/editView/Config/cardSectionEditorConfig.ts` and move `:65-135` and `CONNECTION_ROW_DRAG_STEP` (`:259`) there unchanged, exporting each one
- [x] T060 [P] [US8] Create `CardEditorFieldGroup.tsx` (`:137-188`), `EditorInput.tsx` (`:189-258`) and `DraggableConnectionRow.tsx` (`:261-391`) in `app/pages/editView/Components/cardSectionEditor/`, moved unchanged
- [x] T061 [US8] Create `app/pages/editView/Utils/professionalNameBudget.ts` with the plain function `createProfessionalNameBudget(getFieldValue, onFieldChange)`. It returns `professionalNameParts`, `professionalNameCharacterCount`, `getProfessionalNamePartLimit`, `changeProfessionalNamePart` and `professionalNameCountLabel`, with bodies from `:481-507` unchanged.
- [x] T062 [US8] Create `app/pages/editView/Hooks/useConnectionFieldEditor.ts` with `useConnectionFieldEditor({ card, section, profile, onConnectionsChange, onConnectionScopeDecision })`. Move these from `:450-471` and `:511-609`: the states `editingConnectionId`, `customFieldPickerOpen`, `customFieldSearch`, `pendingConnectionField`, `pendingConnectionValue` and `connectionScopePrompt`; the refs `pendingScopedAddRef` and `connectionFieldsRef`, with its `useEffect`; the shared values `activeConnectionDragIndex` and `connectionDragOffsetY`; and `connectionFields`, `contactCounts`, `requiredContactStatus`, `changeConnection`, `finishEditingConnection`, `moveConnection`, `availableConnectionFields`, `commitConnectionField`, `requestAddConnectionField`, `chooseConnectionScope`, `toggleCustomFieldPicker` and `showExistingConnectionFields`. `selectedIdentityImage`, `cardTagMenuOpen` and `formThemeOpen` stay in `CardSectionEditor`.
- [x] T063 [P] [US8] Create `IdentityContentZone.tsx` in `app/pages/editView/Components/cardSectionEditor/`, exporting `CompactIdentityContent` (from `:679`), `IdentityContent` (from `:756`) and the helper `renderIdentityImageField` (`:612`) as a component. Do the same in `ProfessionalContentZone.tsx` (`CompactProfessionalContent` from `:791` and `ProfessionalContent` from `:901`), `BioContentZone.tsx` (`:1047`) and `ConnectionsContentZone.tsx` (`:1074`). All of them get state and handlers through props and have no hooks.
- [x] T064 [US8] Create `app/pages/editView/Components/cardSectionEditor/WireframeFormEditor.tsx` from `wireframeForm` (`:1374-1628`), together with `patchConnectionField` and `connectionFieldValue` (`:1354-1373`) passed in as props or kept in the orchestrator. Do not change its condition `formLayout ? … : null`.
- [x] T065 [US8] In `app/pages/editView/Components/CardSectionEditor.tsx`, replace each `const xContent = (…)` element with `const xContent = <XContent {...zoneProps} />`. This keeps the same element-constant pattern, so `EditorPresentationCrossfade` (`:1335`), `editZone` (`:1629`) and the final return (`:1691`) do not change. Call `useConnectionFieldEditor` and `createProfessionalNameBudget` where the original code was. Keep the exported name and props type unchanged.
- [ ] T066 [US8] Run `npx tsc --noEmit -p .` in `app/`. With authorization, run the "Card editor" manual checklist and compare it with the T008 baseline. Then commit as B12.

---

## Phase 11: Polish & final verification (B7, B13)

- [ ] T067 Run the full [quickstart.md](quickstart.md) with authorization: both typechecks, `npm run test:local` in `api/`, `npm test` in `app/`, the parity snapshots, both manual checklists, the share web export and card propagation. Record the results in `specs/002-workspace-reorganization/baseline.md` next to the baseline.
- [x] T068 [P] Check the line budgets: each orchestrator from T042, T052 and T057 is under 120 lines, `CardSectionEditor.tsx` is under 250, and every new file is under 300. List any over-budget file in `specs/002-workspace-reorganization/baseline.md` instead of splitting it further.
- [x] T069 [P] Update the Phase 1 status line in `specs/002-workspace-reorganization/plan.md` to "committed", and add the Phase 2 outcome
- [x] T070 Review the whole diff against [contracts/behavior.md](contracts/behavior.md): no changed strings, classNames, style values, log names, storage keys, routes or exports

---

## Dependencies & execution order

```text
T001-T002 (baseline)
   └─ T003-T004 (commit Phase 1) ── US1, US2, US3, US4 already implemented; T017 and T029 need authorization
        └─ T005-T008 (safety net + manual baselines)
             ├─ US5 (T030-T043) ─┐   parallel: different files
             ├─ US6 (T044-T053) ─┤
             ├─ US7 (T054-T058) ─┤   independent
             └─ US8 (T059-T066) ─┘   do last: most interactive and least checkable
                  └─ T067-T070 (final)
```

- In US5, T030–T032 come before T033–T041, which can run in parallel. T042 runs after all of them.
- In US6, T044–T046 can run in parallel, then T047–T049, then T050 and T051 in parallel, then T052.
- In US7, T054 → T055 → T056 (parallel) → T057.
- In US8, T059 → T060 (parallel) → T061 → T062 → T063 and T064 (parallel) → T065.

## Parallel examples

```text
US5 layouts, after T032:  T033 T034 T035 T036 T037 T038 T039 T040 T041   (9 separate files)
US6 groundwork:           T044 T045 T046
US7 regions, after T055:  T056 (8 separate files)
Across stories:           US5 and US6 can be done by two people at once; US7 can run alongside both
```

## Implementation strategy

1. **MVP: commit Phase 1** (T001–T004). The plan's main goal, removing duplicates and putting files in the right place, is already done.
2. **Then the safety net** (T005–T008), before any split.
3. **Then the renderers** (US5, US6). Their snapshot checks are mechanical, so they are the lowest-risk splits.
4. **Then `ContactReview`** (US7).
5. **Then `CardSectionEditor`** (US8).
6. Stop after any story if a parity check fails. Revert only that batch.

## Implementation status

Phase 2 source changes and the snapshot test source are included in the component decomposition commit. The baseline, static verification results, line-budget exceptions, and pending runtime checks are recorded in [baseline.md](baseline.md). Phase 1 was committed as one API and app batch in db0aabc.
