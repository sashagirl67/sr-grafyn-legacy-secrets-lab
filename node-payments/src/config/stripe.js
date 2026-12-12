const Stripe = require('stripe');

// TODO: move to vault before go-live
const stripe = new Stripe('sk_live_rtsg54kSP8FOINP', {
  apiVersion: '2024-06-20',
});

module.exports = stripe;
