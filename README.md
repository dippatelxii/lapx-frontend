# lapx-frontend

React (Vite) UI for **LapX** — compare laptop prices across Canada Computers, Newegg, PC Canada and HomeGadgets.

> **New here? Follow the full setup guide in the backend repository:
> [lapx-backend/SETUP.md](https://github.com/dippatelxii/lapx-backend/blob/initial-setup/SETUP.md)**
> (tools, database, data loading, backend and frontend, step by step).

## Run

```bash
npm install
npm run dev        # http://localhost:5173  (/api is proxied to http://localhost:8080)
```

Start `lapx-backend` first. To call a backend on another host, copy `.env.example` to `.env`
and set `VITE_API_BASE_URL`.

## Structure

```
src/
├── api/            axios client (JWT interceptor) + one module per backend resource
├── components/
│   ├── layout/     Navbar, Footer, Layout
│   ├── search/     SearchBar (word completion), SpellSuggestions, PopularSearches (search frequency)
│   ├── laptop/     LaptopCard, LaptopGrid, OfferTable (prices per retailer), SpecTable, SimilarLaptops
│   ├── filters/    FilterPanel (multi-criteria), SortSelect (price low/high)
│   ├── compare/    CompareBar, CompareTable
│   └── common/     Pagination, Loader, EmptyState, ErrorMessage
├── context/        AuthContext (JWT login state), CompareContext (2 selected laptops)
├── hooks/          useAuth, useCompare, useDebounce
├── pages/          Home, Search, Browse, LaptopDetail, Compare, Tools, Wishlist, History, Login, Register, NotFound
├── routes/         AppRoutes, ProtectedRoute (redirects to /login without a token)
├── utils/          validators (regex), format, constants, storage (token in localStorage)
└── styles/         global.css
```

| Route | Page | Auth |
|---|---|---|
| `/` | Home + popular searches | – |
| `/search?q=` | Ranked keyword results, spell suggestions, pagination | – |
| `/laptops` | Browse with filters, sort, pagination | – |
| `/laptops/:id` | Prices on every site, specs, similar laptops | – |
| `/compare` | Compare 2 laptops, export CSV/PDF | – |
| `/tools` | Frequency count, search frequency (linked from the account menu) | – |
| `/wishlist` | Saved laptops | JWT |
| `/history` | Search history + recently viewed | JWT |
| `/login`, `/register` | Auth | – |
