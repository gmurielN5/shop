# Gisele Ganne shop

An e-commerce shop for a jewellery brand, built as a portfolio project.

Visitors can browse three collections, add pieces to a cart that persists between visits, create an account or sign in with Google, and pay by card.

## Built with

- **React 18** and **TypeScript**
- **Redux** with **Redux-Saga** for state and side effects, **Reselect** for memoised selectors and **Redux Persist** for the cart
- **Firebase** for authentication and the product catalogue (Firestore)
- **Stripe** for card payments, through a Netlify serverless function
- **styled-components** for styling
- **Vite** for the dev server and build, with a Workbox service worker for offline support
- **Vitest** and **React Testing Library** for tests, **ESLint** for linting

## Run it locally

You need Node.js 20.19 or later. The repo's `.nvmrc` pins Node 24.

```bash
npm install
npm run dev
```

The app then runs at http://localhost:5173.

### Payments

Card payments need Stripe keys. Without them, the shop still works but checkout says payments are switched off. Create a `.env` file in the project root with your Stripe **test** keys:

```
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

Checkout calls a serverless function in `netlify/functions`, which `npm run dev` doesn't serve. To try a payment, run the app through the Netlify CLI instead:

```bash
npx netlify-cli dev
```

With test keys, use card number `4242 4242 4242 4242`, any future expiry date and any CVC.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check, then build for production into `build/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the tests in watch mode (`npm test -- --run` runs them once) |
| `npm run lint` | Lint the project |
