import { loadStripe } from '@stripe/stripe-js';

const publishableKey = process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY;

export const isStripeConfigured = Boolean(publishableKey);

export const isStripeTestMode = Boolean(
  publishableKey?.startsWith('pk_test_')
);

export const stripePromise = publishableKey
  ? loadStripe(publishableKey)
  : null;
