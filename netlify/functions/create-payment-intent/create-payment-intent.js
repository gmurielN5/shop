require('dotenv').config();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { initializeApp } = require('firebase/app');
const {
  collection,
  getDocs,
  getFirestore,
} = require('firebase/firestore/lite');

const { getOrderTotal, OrderError } = require('./order-total');

const db = getFirestore(
  initializeApp({
    apiKey: 'AIzaSyB5MQRT-pbTxFatRgNn_zaKTO6baSJ8obI',
    projectId: 'shop-10ca5',
    appId: '1:789944121382:web:83fea7623c2feca6918ee7',
  })
);

const getPrices = async () => {
  const snapshot = await getDocs(collection(db, 'collections'));
  const prices = new Map();
  for (const collectionDoc of snapshot.docs) {
    for (const item of collectionDoc.data().items ?? []) {
      prices.set(item.id, item.price);
    }
  }
  return prices;
};

const respond = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return respond(405, { error: 'Use POST.' });
  }

  try {
    const { items } = JSON.parse(event.body || '{}');
    const amount = getOrderTotal(items, await getPrices());

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'gbp',
      payment_method_types: ['card'],
    });

    return respond(200, {
      clientSecret: paymentIntent.client_secret,
      amount,
    });
  } catch (error) {
    if (error instanceof OrderError || error instanceof SyntaxError) {
      return respond(400, { error: error.message });
    }
    console.error(error);
    return respond(500, { error: 'The payment could not be started.' });
  }
};
