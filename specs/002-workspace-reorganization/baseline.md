# Verification record

The Phase 2 baseline was the existing Phase 1 working tree on Git revision 7a1cc87. The TypeScript CLI was run in each package before the component splits.

| Check | Baseline | After Phase 2 |
| --- | --- | --- |
| API TypeScript | 2 existing diagnostics in cards/utils/card.schemas.ts | Same 2 diagnostics |
| App TypeScript | 12 existing diagnostics in tests/card-layout-matrix.test.ts | Same 12 diagnostics |
| API local suite | 70 passed, 1 failed | 70 passed, same scanner assertion failed |
| App suite, including the text-limit check | Not run | 415 passed across 40 files |
| Renderer snapshots | 234 recorded on 7a1cc87 | All 234 matched, and the snapshot file was unchanged |
| Contact review and card editor on devices | Not run | Not run |
| Share web export and card propagation | Not run | Not run |

The API scanner test at api/tests/local/scanner.test.ts:74 expects “second distinct phone number” and both revisions use “next distinct phone number.” The original snapshots are in app/tests/__snapshots__/section-renderer-parity.test.ts.snap. Capture the manual baseline on the pre-split checkout before comparing device flows. See [quickstart](quickstart.md).

Static source comparison matched all JSX className and style expressions and visible JSX text across the four splits. The renderer template checks retain their original order. Renderer metrics, editor connection state, and contact review state stay in hooks called by their original entry points.

| Entry point | Lines |
| --- | ---: |
| ProfessionalSectionRenderer.tsx | 51 |
| ConnectionsSectionRenderer.tsx | 66 |
| ContactReview.tsx | 99 |
| CardSectionEditor.tsx | 248 |

New files above the 300-line target are ConnectionsContentZone.tsx (328), ProfessionalContentZone.tsx (318), WireframeFormEditor.tsx (348), and useContactReview.ts (326). The checklist calls for recording these exceptions.

The shared API and app changes were committed together in db0aabc. The component decomposition and snapshot test source are in the next commit.
