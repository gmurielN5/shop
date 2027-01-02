# Gisele Ganne

An online shop for a jewellery brand, built with React, TypeScript, Redux and Firebase. Browse three collections, open each piece, fill a cart that is kept between visits, sign in with email or Google and pay by card with Stripe.

![Home page with the Crusade collection](docs/screenshots/home.jpg)

| Collection | Product | Product on a phone |
| --- | --- | --- |
| ![A collection page](docs/screenshots/collection.jpg) | ![A product page](docs/screenshots/product.jpg) | ![Product page on a phone](docs/screenshots/phone-product.jpg) |

## Features

- **Collections:** a home page leading into each collection, and a page per collection
- **Product pages:** a large photo, the description and price, and more pieces from the same collection
- **Cart:** a dropdown from the header and a checkout page to change quantities, kept when the page is reloaded
- **Accounts:** sign up and sign in with email and password, or with Google
- **Payments:** card payments with Stripe. The server prices the order from the catalogue, so a price changed in the browser is never charged
- **Accessible product cards:** the whole card is clickable through one link, with the Add to cart button kept above it for keyboard and screen reader users
- **Responsive layout** for desktop and mobile, and a service worker so the app opens offline

## Tech stack

| | |
| --- | --- |
| **Client** | React 18, TypeScript, React Router 7, styled-components, Vite |
| **State** | Redux, with Redux-Saga for side effects, Reselect and Redux Persist |
| **Backend** | Firebase Authentication and Firestore, a Netlify Function for payments |
| **Payments** | Stripe |
| **Tests** | Vitest and React Testing Library |
| **Checks** | ESLint and the TypeScript compiler |

## Getting started

You need Node.js 20.19 or later. The products come from Firestore, so there is no database to set up.

```sh
npm install
npm run dev
```

The app opens on http://localhost:5173.

**Payments** need Stripe test keys. Create a `.env` file in the project root:

```
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

Then run `npx netlify-cli dev` in place of `npm run dev`, so the payment function is served too. Pay with the card number `4242 4242 4242 4242`, any future date and any CVC.

## Tests

```sh
npm test -- --run
npm run lint
```

The tests cover the pages, cart, navigation, reducers and selectors. The payment function's tests check that it charges the catalogue's prices whatever the browser sends, and refuses unknown products and invalid quantities.

## Project structure

```
src
├── routes/         One folder per page: home, shop, collection, product, checkout, sign in
├── components/     Product cards, cart, forms, payment form and other building blocks
├── store/          Redux state for the cart, catalogue and user, with sagas and selectors
├── hooks/          Shared React hooks
├── data/           The collections
├── utils/          Firebase, Stripe and formatting helpers
└── theme.ts        Colours, fonts, spacing and breakpoints

netlify/functions
└── create-payment-intent/   Prices the order and creates the Stripe payment
```
