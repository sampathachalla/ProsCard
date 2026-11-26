# Validation quickstart

Run these checks only when explicitly authorized under the repository instructions. Capture the same cases on the starting revision and after each affected batch. Use isolated local fixtures and installed package dependencies.

| Check | Command or scenario | Expected result |
| --- | --- | --- |
| API static wiring | From `api/`, run `npm run typecheck` | Existing entry points and imports resolve. |
| API local behavior | From `api/`, run `npm run test:local` | Existing validation, card, scanner, wallet and errors checks retain baseline results. |
| API routes | From `api/`, run `npm run test:integration` using the prerequisites in `api/tests/README.md` | Route registration, statuses, validation, and auth retain baseline results. |
| App behavior | From `app/`, run `npm test` | Discovered Vitest cases retain baseline results. The default config includes `tests/**/*.test.ts`. Account for any relevant colocated tests separately. |
| Share web export | From `app/`, run `npm run build:share` in an isolated checkout if authorized. It writes `api/web`. | The built site and its assets resolve at the same public share URLs. |
| Card propagation | With authorized app and browser access, update one card, update an account-wide field, then open the list, editor, share QR and public link, vCard, wallet and widget where supported. Repeat using existing saved data. | The selected and eligible cards update as before, with the same fallback and display behavior. |
| Duplicate helper parity | Compare before and after with empty and mixed-case titles, punctuation and non-ASCII text, and vCard values with separators, backslashes and newlines. If scanner is touched, include invalid inputs, timeout and valid card/badge results. | Outputs, errors and side effects match the baseline. |
| Rate limits (B1) | Review the `api/src/app.ts` diff. Integration tests cover the auth limiter. | Each mounted router keeps its own limiter, with the same limit and message and the same position in the middleware chain. |
| OpenAI request shape (B2) | From `api/`, run `npm run test:local`. `scanner.test.ts` asserts the sent body and data URL. | The sent JSON and data URL are unchanged. Timeouts map to 504 and other failures to 502, with the same messages. |
| Storage keys (B3) | Compare `userScopedKey(k)` with the old inline result, both signed in and signed out. | The strings are identical, so data cached on devices before the change still loads. |
| Moved files (B5) | `rg "pages/badgeScanner|cards/cardSectionLayout|editView/editViewConstants|profile/Utils/initials" app`, then the typecheck | No stale import paths, and the typecheck passes. |
| Text-limit drift (B6) | From `app/`, run `npx vitest run tests/text-limits-parity.test.ts` | It passes. Changing one value in either file makes it fail. |

## Phase 2 checks

| Check | Command or scenario | Expected result |
| --- | --- | --- |
| Renderer parity (B8–B10) | From `app/`, run `npx vitest run tests/section-renderer-parity.test.ts` | Snapshots recorded in B8 are unchanged after B9 and B10. |
| Line budgets | Count lines in each orchestrator and in the new files | Each orchestrator is under 120 lines (`CardSectionEditor` under 250), and every new file is under 300. |
| Contact review, manual (B11) | On Android and iOS: <br>• Create from scan<br>• Create from badge<br>• Open an existing contact in view and edit modes<br>• Trigger the duplicate banner and replace (Android)<br>• Rescan or upload the photo<br>• Rotate the photo<br>• Toggle the crop<br>• Double-tap to open the viewer<br>• Save to phone contacts<br>• Delete<br>• Submit with an empty name and with a bad email | Same screens, alerts, messages and saved data as the baseline. |
| Card editor, manual (B12) | In the editor: <br>• Open the identity image picker, switch section, then switch back<br>• Type a name at the 32-character budget<br>• Add a connection whose value conflicts with a saved one, choosing each scope<br>• Drag-reorder connections<br>• Open the custom field search<br>• Use form layout steps 1 and 2<br>• Trigger the card-tag-required error | Same behavior as the baseline, including state still being there after switching sections. |

Use [behavior contracts](contracts/behavior.md) to review each diff. Record commands and observed outcomes. Mark checks without execution as “not run.”
