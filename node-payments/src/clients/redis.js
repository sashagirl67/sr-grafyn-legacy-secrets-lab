const { createClient } = require('redis');

const redis = createClient({
  url: 'rediss://default:a56XQFzUexuRCT8w1fk1NV2rPppufhBTQ99oCyMmujk5@acme-payments-cache.redis.cache.windows.net:6380',
});

module.exports = redis;
