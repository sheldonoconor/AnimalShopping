# Animal Shopping

A React + TypeScript + Vite application that fetches a list of animals from a mock API and lets users add up to three unique-species animals to a shopping cart.

---

## Running Locally

**Prerequisites:** Node.js 22.12 and npm (or pnpm/yarn).

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

```bash
# Run tests
npm test

# Type-check + production build
npm run build
```

---

## Thought Process

### What the assignment asked for

- Fetch animals from a mock REST endpoint and render them in a responsive grid.
- Allow users to add animals to a cart with three constraints: no duplicate individual, no duplicate species, cart capped at 3 items.
- Show a cart summary with a total price.

---

### Key decisions and tradeoffs

#### Virtualized grid (`react-window`)

The mock API returns a small list today, but a product grid can easily grow into hundreds of items. I chose `react-window`'s `Grid` to render only the visible cells rather than a full DOM list, which keeps frame rates smooth regardless of catalog size. The tradeoff is added complexity: the grid requires fixed, pre-known cell dimensions and a `ResizeObserver`-backed hook (`useResizeObserver`) to pass the container's pixel dimensions into the windowed component. For a list under ~50 items, a simple CSS grid would be simpler and equally fast; I accepted the extra wiring in exchange for headroom.

#### Column count derived from a custom hook (`useGridLayout`)

Rather than hardcoding breakpoints, `useGridLayout` computes column count and width from the live container width and a single `CARD_MIN_WIDTH` constant. This means the layout responds continuously to any container resize (sidebar expanding, window dragging) without a set of brittle `@media` rules tied to viewport width. The one cost is that both the hook and the grid must be re-keyed on column-count change to force `react-window` to discard its stale cell measurements.

#### Cart state kept local to `useAnimalCart`

Cart logic is purely client-side and scoped to one session, so a custom hook with `useState` is the right tool — no global store, no context. The hook maintains two parallel lookup objects (`addedAnimals` by id, `addedSpecies` by name) alongside the cart array. This makes the O(1) duplicate checks trivial and keeps `getAnimalStatus` a pure derivation. The small duplication of state (cart array + two maps) is intentional: it avoids scanning the array on every render.

#### `useFetch` implemented from scratch rather than a library

The fetch needs are simple: one URL, one request, display loading/error/data states. Bringing in SWR or React Query for a single endpoint would be over-engineering. The hook uses the "state-during-render" pattern (comparing `url` to `prevUrl`) to reset state synchronously before the effect fires, avoiding a stale-data flash when the URL changes. For a real app with multiple endpoints, cache invalidation, pagination, or optimistic updates, I would reach for SWR.

#### MUI used selectively, custom wrappers for the rest

The assignment provided a design direction that called for card-based UI and popovers. I used MUI's `Popover` and `Tooltip` where the interaction complexity (focus trapping, positioning, accessibility) would take significant time to build correctly. All other components (`Card`, `Button`, `Typography`, etc.) are thin wrappers around semantic HTML styled with CSS custom properties so the visual identity can be adjusted from one place in `index.css`. This avoids locking the entire layout into MUI's box-model opinions while still getting battle-tested behavior for the complex interactive parts.

#### `AnimalStatus` as a discriminated string union

Instead of computing `canAdd` and `tooltipText` inline at render time, `getAnimalStatus` maps an animal to one of four statuses (`available`, `added`, `speciesExists`, `cartFull`). `AnimalCard` then looks up rendering config from a static `STATUS_CONFIG` map. This separates the "what state is this animal in?" logic (testable in isolation) from the "how should it look?" concern, and makes adding a new state a one-line change.

---

### What I would do next with more time

1. **Remove animal from cart.** The add-only flow is a notable UX gap; users should be able to undo adds. This requires surfacing a remove action in `CartItem` and adding `removeAnimal` to `useAnimalCart`.

2. **Persist cart to `localStorage`.** A page refresh currently empties the cart. A small effect in `useAnimalCart` to hydrate from and write to `localStorage` would make the session feel more reliable.

3. **Checkout flow.** Right now the cart summary has no action. A "Checkout" button leading to an order confirmation step (even a mocked one) would complete the shopping experience.

4. **Pagination or infinite scroll.** The mock API returns all items in one shot. If the catalog grew, the app should either paginate the API call or implement infinite scroll within the virtualized grid so the initial payload stays small.

5. **Error boundary + retry.** The current error state is a static message with no recovery path. A retry button that re-calls `useFetch` and a React error boundary around the grid would make failures recoverable without a full page reload.

6. **Skeleton loading.** The loading state shows a spinner. Rendering skeleton cards (gray placeholder shapes in a grid) would make the perceived load time feel shorter and eliminate the layout shift when real cards appear.

7. **Accessibility.** The cart popover needs `aria-live` announcements when items are added. The grid cells need appropriate `role` and focus management so keyboard users can navigate the catalog without a mouse.

8. **End-to-end tests.** Unit tests cover hooks and utilities. A Playwright or Cypress test covering the add-to-cart flow end-to-end would catch regressions that unit tests miss, especially the `react-window` virtualization behavior.

## AI Usage

### Tools used

Claude and Gemini.

### How I prompted

I used Claude and Gemini to help debug why `react-window` was not rendering anything. I described the issue I was experiencing, asked what issues in my implementation could cause this, and was informed that the `height` prop needed to be an exact value rather than a percentage.

### Where AI fell short

N/A