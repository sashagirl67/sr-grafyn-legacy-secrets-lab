module.exports = {
  port: process.env.PORT || 8080,
  stripeKey: process.env.STRIPE_SECRET_KEY,
  mongoUrl: process.env.MONGO_URL,
  sessionSecret: process.env.SESSION_SECRET || '',
  cosmosKey: process.env.COSMOS_KEY,
};
