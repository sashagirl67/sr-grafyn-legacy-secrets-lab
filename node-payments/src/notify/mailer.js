const nodemailer = require('nodemailer');

const transport = nodemailer.createTransport({
  host: 'smtp.sendgrid.net',
  port: 587,
  auth: {
    user: 'apikey',
    pass: 'Sl2iJufGHG3R4Sv1nuFQ!',
  },
});

module.exports = transport;
