# Gisele Ganne

An online shop for a jewellery brand: browse the collections, add pieces to a cart, sign in with email or Google and pay by card.

**React 18 · TypeScript · Redux-Saga · Firebase · Stripe · Netlify Functions · styled-components · Vite · Vitest**

![Home page with the Crusade collection](docs/screenshots/home.jpg)

| Collection | Product | Product on a phone |
| --- | --- | --- |
| ![A collection page](docs/screenshots/collection.jpg) | ![A product page](docs/screenshots/product.jpg) | ![Product page on a phone](docs/screenshots/phone-product.jpg) |

## Worth a look in the code

- **Prices the browser can't change.** Checkout sends only product ids and quantities. The payment function prices the order from the catalogue in Firestore and refuses unknown products and bad quantities. See [create-payment-intent.js](netlify/functions/create-payment-intent/create-payment-intent.js) and [its tests](netlify/functions/create-payment-intent/__tests__/order-total.test.js).
- **Side effects kept out of the components.** Loading the catalogue and the sign-in flows run as Redux sagas, so components only dispatch actions and read state. See [user.saga.ts](src/store/user/user.saga.ts).
- **Product cards that work with a keyboard and a screen reader.** The whole card is clickable through one link on the name, with the Add to cart button kept above it. See [product-card.styles.tsx](src/components/product-card/product-card.styles.tsx).
- **Brought up to date.** Moved from Create React App to Vite, upgraded to React Router 7 and Firebase 13, and brought the security audit from 98 issues down to 4.

## Run it locally

You need Node.js 20.19 or later.

```sh
npm install
npm run dev     # http://localhost:5173
npm test        # Vitest and React Testing Library
```

Payments need Stripe test keys in a `.env` file (`VITE_STRIPE_PUBLISHABLE_KEY` and `STRIPE_SECRET_KEY`), and `npx netlify-cli dev` in place of `npm run dev` to serve the payment function. Pay with the card number `4242 4242 4242 4242`, any future date and any CVC.
