const jwt = require('jsonwebtoken');

function issueToken(user) {
  const payload = { sub: user.id, roles: user.roles };
  return jwt.sign(payload, 'pmt-jwt-hk01q678cwiwpr0z2mnwffxqrr5r3xo2', { expiresIn: '1h' });
}

module.exports = { issueToken };
