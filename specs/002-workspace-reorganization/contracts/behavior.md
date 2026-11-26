# Behavior compatibility contract

| Boundary | Contract |
| --- | --- |
| API HTTP | Preserve methods, URLs, payloads, status and error bodies, headers, authentication, OAuth callbacks, and redirects. Use `api/src/app.ts`, `api/src/openapi.ts`, and mounted routers as the baseline. |
| Express order | Preserve share web assets and their security middleware, then the existing global middleware order. Keep the scanner 8 MB parser ahead of the global 1 MB parser and keep 404 and error handling last. Preserve per-route rate limit options and independent limiter instances. |
| App navigation | Preserve filenames and route segments under `app/app`, layouts, deep links, parameters, redirects and web metadata exports. |
| App rendering and data | Preserve saved field limits and derived presentation, session transitions, request serialization, offline behavior and cache invalidation. |
| Cross-surface artifacts | Preserve public share and QR destinations, download behavior, wallet identifiers, vCard escaping and current card content. |
| Shared helper extraction | A shared helper returns exactly what the inline code did. OpenAI request bodies keep the same keys, key order and data URL. Log event names, HTTP status codes and user messages stay with each caller. User-scoped AsyncStorage key strings are unchanged. |
| Component decomposition | Each split component keeps its export name and file path. The same props give the same rendered tree, apart from component wrappers that add no host elements. State keeps the same lifetime: switching editor section or card layout must not reset state that survived the switch before. The order of template matching is unchanged. No memoization is added, and classNames and styles are unchanged. |
| Build and runtime | Preserve API start and build entry points, Docker build context, `@/` alias, Metro and NativeWind resolution, Tailwind source globs, native modules and widget integration. |
