# GitHub User Search (Vite + React + TS)

A responsive search UI for GitHub users built with Vite, React 18, TypeScript, and Tailwind CSS.

## Quick start

-   Install: npm i
-   Dev: npm run dev
-   Build: npm run build
-   Preview: npm run preview

Optional (higher API rate limits):

-   Create a .env.local in the project root with:
    VITE_GITHUB_TOKEN=ghp_your_token_here
-   Restart the dev server after adding the env file.

## Optimizations: what, how, and why

1. Debounced search

-   What: Delay firing a search until the user pauses typing.
-   How: [`useDebounce`](src/hooks/useDebounce.ts) returns a debounced value used by [`App`](src/App.tsx).
-   Helps: Cuts redundant requests and UI churn while typing; smoother UX and lower API usage.

2. Abort in-flight requests

-   What: Cancel the previous network request when a new search starts.
-   How: [`GitHubService.searchUsers`](src/services/github.ts) uses a shared AbortController to abort the prior fetch before issuing a new one.
-   Helps: Prevents race conditions where slower responses overwrite newer results; saves bandwidth.

3. Result caching by query

-   What: Avoid refetching identical queries during the session.
-   How: In-memory Map cache in [`GitHubService.searchUsers`](src/services/github.ts) keyed by normalized query.
-   Helps: Instant results on repeat queries; fewer network calls.

4. Normalized and trimmed queries with early return

-   What: Clean up input and skip network calls for empty searches.
-   How: `trim()` in [`App`](src/App.tsx) and normalization in [`GitHubService.searchUsers`](src/services/github.ts) via a private normalize function.
-   Helps: Eliminates unnecessary fetches and state updates.

5. GitHub token support and rate-limit messaging

-   What: Optional token to raise rate limits and clearer rate-limit errors.
-   How: Reads `import.meta.env.VITE_GITHUB_TOKEN` in [`GitHubService.searchUsers`](src/services/github.ts) to set Authorization. On 403, uses `X-RateLimit-Reset` to show reset time.
-   Helps: Fewer 403s on heavy usage; better feedback when limits are hit.

6. Reusable, accessible search input

-   What: Centralized search field with loading indicator and clear button.
-   How: [`SearchInput`](src/components/SearchInput.tsx) used in [`App`](src/App.tsx).
-   Helps: Less duplication, consistent UX, clearer interactions.

7. Memoized user cards

-   What: Skip re-rendering unchanged user rows.
-   How: [`UserCard`](src/components/UserCard.tsx) is wrapped with `React.memo`.
-   Helps: Smoother list rendering, especially with many items.

8. Lazy-loaded avatars

-   What: Defer offscreen image loading.
-   How: `loading="lazy"` on avatar images in [`UserCard`](src/components/UserCard.tsx).
-   Helps: Faster initial paint and reduced data usage.

9. Lightweight loading and error UI

-   What: Minimal spinner and error display that don’t shift layout.
-   How: [`LoadingSpinner`](src/components/LoadinSpinner.tsx) and [`ErrorMessage`](src/components/ErrorMessage.tsx).
-   Helps: Keeps layout stable and readable on slow networks or errors.

10. Tailwind JIT with tight scan

-   What: Restrict Tailwind’s content scan to project files.
-   How: [tailwind.config.js](tailwind.config.js) scans only `index.html` and `src/**/*.{js,ts,jsx,tsx}`.
-   Helps: Smaller CSS output and faster builds.

11. Modern Vite setup and strict TypeScript

-   What: Fast dev server, HMR, and strict type checking.
-   How: [vite.config.ts](vite.config.ts), [tsconfig.app.json](tsconfig.app.json), and [tsconfig.node.json](tsconfig.node.json).
-   Helps: Faster iteration, early bug detection, and better DX.

12. PostCSS Autoprefixer

-   What: Automatic vendor prefixes in CSS.
-   How: [postcss.config.js](postcss.config.js) with `autoprefixer`.
-   Helps: Better cross-browser compatibility without manual prefixes.

## Key files

-   App logic: [`App`](src/App.tsx)
-   API layer: [`GitHubService.searchUsers`](src/services/github.ts)
-   Debounce hook: [`useDebounce`](src/hooks/useDebounce.ts)
-   UI components: [`SearchInput`](src/components/SearchInput.tsx), [`UserCard`](src/components/UserCard.tsx), [`LoadingSpinner`](src/components/LoadinSpinner.tsx), [`ErrorMessage`](src/components/ErrorMessage.tsx)

## Environment

-   Optional: set VITE_GITHUB_TOKEN in .env.local to increase GitHub API rate limits.
-   .env.local is ignored by Git to keep tokens private
