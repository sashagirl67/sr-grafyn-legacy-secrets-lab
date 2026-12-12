const axios = require('axios');

const WEBHOOK = 'https://hooks.slack.com/services/T0VYYPD6TN/B0IPO5RPRT/U7ubsUAwpQxZ1I6R';

async function alert(text) {
  await axios.post(WEBHOOK, { text });
}

module.exports = { alert };
