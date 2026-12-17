# Vintmarie

Vintmarie is an educational vintage-clothing storefront created as a frontend
development group project. It presents curated second-hand clothing with
product details such as size, measurements, condition, and price.

## Features and user flow

- Browse products, search the catalogue, filter by category or sale, and view
  product details.
- Add items to a cart and complete a demo checkout to see an order confirmation.
- Register or sign in to save favorites and view account details and order
  history. Favorites are tied to the signed-in username.
- Guest checkout is also available.

This is a frontend-only demo: it has no server, real payment processing, or
secure authentication. Accounts and orders are stored in the browser's
`localStorage`; account credentials are not encrypted. Favorites and order
history are also browser-local and are not shared across devices. The cart is
held in memory and clears when the page is reloaded.

[![Architecture diagram](https://gitdiagram.com/diagram-badge.svg)](https://gitdiagram.com/fyrgi/vintmarie?utm_source=readme&utm_medium=badge)

## Getting started

Use Node.js `^20.19.0` or `>=22.12.0` and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Useful project commands:

```sh
npm run lint       # Check source with ESLint
npm run build      # Create a production build in dist/
npm run preview    # Preview the production build locally
```

## GitHub Pages

The production base path is configured for the repository name `vintmarie`.
The current `npm run deploy` command builds the app and publishes `dist/` to a
separate `gh-pages` branch. To use it, set **Settings → Pages → Deploy from a
branch** to `gh-pages` and `/ (root)`.

The planned release flow is to merge `dev` into `main`. That is separate from
the current deploy command: `npm run deploy` does **not** publish from `main`.
For Pages to deploy directly from `main`, configure Pages to use `/docs` and
set the Vite build output to `docs/`, or add a workflow triggered by pushes to
`main`. The site base and route fallback also assume the repository path is
`/vintmarie/`.

## Working from a fork

1. Fork the repository on GitHub, then clone your fork and install
   dependencies with `npm install`.
2. For local work, create a feature branch, run `npm run dev`, and open a pull
   request against the upstream project if you want to contribute changes.
3. If deploying under a differently named repository, update the Vite `base`
   in `vite.config.js` and the `/vintmarie/` paths in `public/404.html` and
   `index.html` to match that repository's Pages URL.
4. To keep your fork current, add the original repository as an `upstream`
   remote, fetch it, and merge or rebase its `main` branch into your fork.

## Project background and contributors

Vintmarie is a student frontend-development project developed by:

- [Anastasiya Lakhmakova](https://github.com/alakhmakova/)
- [Ida-Sofie Karlsson](https://github.com/IdaSofieKarlsson)
- [Ilkcan Sahan](https://github.com/Infernaliia)
- [Johannes Hernehult](https://github.com/johannes-hernehult)
- [Rositsa Nikolova](https://github.com/fyrgi)

under the lead of Ömer F. Sözcü within the course AI-driven frontend development course at
Lexicon Malmö 2026
