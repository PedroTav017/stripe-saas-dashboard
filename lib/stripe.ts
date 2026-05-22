import Stripe from 'stripe';

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock_key', {
  apiVersion: '2026-04-22.dahlia',
  appInfo: {
    name: 'Cosmic Data Terminal',
    version: '0.1.0',
  },
});
