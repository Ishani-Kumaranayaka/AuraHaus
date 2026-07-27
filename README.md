# Aura Rose — Organic Cosmetics SPA

A data-driven Single Page Application built for **CS3404: GUI Programming — Mini Project**.
Aura Rose is a beauty e-commerce storefront powered by [DummyJSON](https://dummyjson.com),
built with Vue 3 (Composition API), TypeScript, Vite, and Tailwind CSS.

## Features

- **Catalogue** — products pulled live from DummyJSON's `beauty`, `fragrances`, and
  `skin-care` categories (`/products/category/:category`).
- **Search & Filter** — full-text search (`/products/search`) plus category filter chips.
- **Product Detail** — dynamic route (`/product/:id`) with image gallery, quantity picker,
  stock status, and reviews.
- **Shopping Cart** — global cart state (Pinia) with quantity controls, subtotal/shipping/total,
  and persistence across reloads via `localStorage`.
- **Authentication Simulation** — login against DummyJSON's `/auth/login`, storing the
  returned JWT (`accessToken`) in `localStorage` and reflecting login state in the navbar.
- **Wishlist** — heart-toggle favourites, also persisted locally.
- **Fully Responsive** — mobile hamburger nav + search, horizontal-scroll product rails on
  small screens, grid layout from tablet up — matching the Figma prototype's mobile frames.

## Tech Stack

| Layer       | Choice                                  |
|-------------|------------------------------------------|
| Framework   | Vue 3 (`<script setup>`, Composition API) |
| Language    | TypeScript (strict, no `any`)             |
| Build tool  | Vite                                      |
| Styling     | Tailwind CSS v4                           |
| Routing     | Vue Router 4                              |
| State       | Pinia (cart / auth / wishlist stores)     |
| HTTP        | Axios                                     |
| Data source | [DummyJSON](https://dummyjson.com)        |

## Getting Started

```bash
npm install
npm run dev       # start local dev server at http://localhost:5173
npm run build      # type-check + production build to /dist
npm run preview    # preview the production build
```

No environment variables or API keys are required — DummyJSON is a free public API.

### Demo login

The DummyJSON auth endpoint requires one of its seeded test accounts. Use:

```
username: emilys
password: emilyspass
```

(A "Use demo account" button on the Login page fills this in for you.)

## Project Structure

```
src/
├── api/            # Axios client + typed endpoint functions (products, auth)
├── components/
│   ├── layout/      # NavBar, SiteFooter
│   ├── product/      # ProductCard, ProductRail, HeroBanner, CategoryFilter
│   └── ui/          # AppIcon, StarRating (small reusable primitives)
├── composables/     # useCatalogue — shared, cached product fetch
├── router/          # Vue Router route table
├── stores/          # Pinia stores: cart, auth, wishlist
├── types/           # Strict TypeScript interfaces for API data
└── views/           # HomeView, ProductDetailView, CartView, LoginView, NotFoundView
```

See `Report.pdf` for a full component-hierarchy diagram and feature list.

## Notes on the DummyJSON API

DummyJSON only returns one category per request, so `fetchCatalogue()` fires three parallel
requests (`beauty`, `fragrances`, `skin-care`) and merges the results into a single in-memory
catalogue, cached at the composable level so navigating between pages doesn't refetch.
