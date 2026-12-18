# Product & Inventory Management Portal

A responsive product and inventory management portal built with **Next.js (App Router)**, **React**, **TypeScript (Strict Mode)**, **Redux Toolkit + RTK Query**, **React Hook Form + Yup**, and **pure Tailwind CSS**, powered by the [DummyJSON Products API](https://dummyjson.com/docs/products).

---

## Links

- **Live Demo (Vercel):** `https://product-and-inventory-management-po.vercel.app/products`
- **GitHub Repository:** `https://github.com/RadenAchmadBobbyS/PRODUCT-AND-INVENTORY-MANAGEMENT-PORTAL`

---

## Preview

| Inventory Directory (`/products`) | Multi-Step Product Wizard (`/products/new`) |
| --- | --- |
| ![Inventory Directory](./public/screenshots/inventory-directory.png) | ![Product Wizard](./public/screenshots/product-wizard.png) |

| Optimistic Rollback & Retry Toast | Mobile Filter Drawer |
| --- | --- |
| ![Optimistic Rollback](./public/screenshots/optimistic-rollback.png) | ![Mobile Filter Drawer](./public/screenshots/mobile-filter-drawer.png) |

---

## Features

- **Inventory Directory (`/products`)**
  - **3-Way State Sync**: Synchronizes search, category, sort, and page number across URL query parameters, Redux Toolkit state, and RTK Query cache—preserving exact view state on refresh or link sharing.
  - **Debounced Search & Dynamic Filtering**: Debounces search input by `300ms`, loads categories dynamically from DummyJSON, and supports combined search, category filtering, sorting, and pagination.
  - **Optimistic Mutations & Rollback**: Updates and deletes reflect immediately in the UI. A simulated `20%` failure rate automatically rolls back cached data, marks affected items as `Restored`, and displays an error toast with a **Retry** action.
  - **Responsive Pure Tailwind UI**: Table/card view toggle, loading skeletons, empty states, edit drawer, delete confirmation dialog, and mobile slide-out filter drawer.
- **Product Detail (`/products/[id]`)**
  - Displays full specifications, pricing, stock status, and supports optimistic edit/delete actions.
- **Multi-Step Product Wizard (`/products/new`)**
  - **Basic Info**: Validates title (`3–100` chars), brand, API-loaded category, and description (`min 20` chars).
  - **Pricing, Stock & Dynamic SKUs**: Validates pricing and stock bounds, previews effective discounted price, and manages dynamic variations via `useFieldArray` with `SKU-XXX-0000` format enforcement and duplicate SKU rejection.
  - **Shipping & Conditional Rules**: Uses `yup.when` to require hazardous disclaimer acknowledgment and shipping notes (`min 10` chars) whenever fragile handling is enabled.
  - **Review & Draft Persistence**: Interactive step summary with **Edit** shortcuts and automatic Redux + `localStorage` draft recovery (`"Resume saved product draft?"`).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router) & React 19 |
| Language | TypeScript (`strict: true`, `noImplicitAny: true`, zero `any`) |
| State & API | Redux Toolkit & RTK Query |
| Forms & Validation | React Hook Form, `@hookform/resolvers/yup`, Yup |
| Styling | Pure Tailwind CSS v4 & `lucide-react` |
| Testing | Vitest, React Testing Library, Mock Service Worker (MSW) |

---

## Project Structure

```text
src/
├── app/                 # App Router layouts, routes (/products, /products/new, /products/[id]), loading & error boundaries
├── components/          # Reusable pure Tailwind UI primitives and dashboard shell layout
├── features/
│   ├── products/        # Inventory API endpoints, optimistic mutations, filters, and product views
│   └── product-wizard/  # Multi-step onboarding wizard, Yup schemas, draft persistence, and submission flow
├── hooks/               # Shared React hooks (useDebounce)
├── lib/                 # Base RTK Query API, resilient mutation wrapper, Yup helpers, formatting, constants
├── providers/           # Redux StoreProvider
├── store/               # Store configuration and toast slice
└── test/                # MSW server/handlers, fixtures, unit tests, and integration tests
```

---

## Local Setup & Commands

### Prerequisites
- Node.js `20+`
- npm `10+`

### Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env.local

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser (redirects to `/products`).

### Run Tests & Build

```bash
# Run unit and integration tests
npm run test

# Run tests with coverage report (> 80% threshold)
npm run test:coverage

# Type-check and lint
npm run typecheck
npm run lint

# Create production build
npm run build
```

---

## Architecture & Technical Rationale

### 1. Race Condition Handling
> *How did you handle potential race conditions when a user types rapidly into the search input while asynchronous API requests are in flight?*

Rapid typing is protected at two layers:
- **300ms Input Debounce**: `useProductsQueryState` keeps typing responsive via local draft state while debouncing (`useDebounce`) updates to the URL and Redux filter state by `300ms`, preventing redundant requests on every keystroke.
- **Argument-Keyed Cache Isolation**: RTK Query keys each request by its exact serialized arguments (`query`, `limit`, `skip`, `sortBy`, `order`). If an older in-flight response (e.g., `q=ph`) resolves after a newer request (`q=phone`), RTK Query writes it only to the older cache key while the UI stays subscribed exclusively to the latest query key—so stale responses never overwrite newer results.

### 2. State Distribution Boundaries
> *What was your architectural reasoning for separating state between Redux Toolkit, API Cache, and React Hook Form?*

Each category of state lives where its lifecycle fits best:
- **RTK Query API Cache**: Owns server-derived data (product lists, search results, categories, product details), request deduplication, cache tag invalidation, and optimistic cache patches.
- **Redux Toolkit Slices**: Owns shared client/UI state across components—URL-synced filters and view mode (`productsFilter`), in-flight/rollback badges (`productsMutation`), wizard step & saved draft metadata (`productWizard`), and the toast notification queue (`toast`).
- **React Hook Form**: Owns high-frequency ephemeral input state, dirty/touched flags, field-level Yup validation, and `useFieldArray` items during editing, avoiding Redux dispatches on every keystroke until step navigation, debounced autosave, or submission.

### 3. Re-render Optimization
> *What specific techniques or React patterns did you apply to prevent unnecessary re-renders in the dynamic SKU variations field array (`useFieldArray`)?*

- **Uncontrolled Inputs & Stable Keys**: Variation rows use React Hook Form's `register` instead of subscribing the parent step to the full array via `watch('variations')`, and iterate with stable `field.id` keys from `useFieldArray`.
- **Memoized Row Components**: Each variation row is rendered via `React.memo` (`SkuVariationRow`), receiving memoized `useCallback` handlers and only its own slice of validation errors.
- **Isolated Subscriptions**: Live discounted price calculation is isolated in `PricingSummary` using `useWatch` scoped strictly to `price` and `discountPercentage`, so editing pricing does not re-render variation rows.

### 4. Resilience Strategy
> *How did you implement state rollback for optimistic updates when API calls fail?*

- **Simulated Failure Injection**: Update and delete mutations route through `executeResilientMutation`, which simulates a `20%` network failure rate even when DummyJSON responds with `200 OK`.
- **Multi-Cache Optimistic Patching**: Inside RTK Query's `onQueryStarted`, all active cached queries (`getProducts`, `searchProducts`, `getProductsByCategory`, and `getProduct`) are patched immediately while storing their `undo()` patch handles and marking the item as pending in `productsMutation`.
- **Automatic Rollback & Retry**: If `queryFulfilled` rejects, `undoCachePatches` atomically restores every affected cache entry to its previous snapshot, `productsMutation` marks the item as `Restored`, and `toast` displays an error notification with a **Retry** button carrying the original mutation payload.
