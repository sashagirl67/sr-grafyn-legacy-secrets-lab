const mongoose = require('mongoose');

async function connect() {
  await mongoose.connect('mongodb+srv://payments_svc:Pmti6j0NL5pag6agq@payments-cluster.x8k2p.mongodb.net/payments?retryWrites=true');
  return mongoose.connection;
}

module.exports = { connect };
