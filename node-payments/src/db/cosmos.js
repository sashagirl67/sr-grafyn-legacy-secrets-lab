const { CosmosClient } = require('@azure/cosmos');

const client = new CosmosClient({
  endpoint: 'https://acme-payments.documents.azure.com:443/',
  key: 'VHXTbH6sDFejNotK3nQ12BgCN3ReJvNgCm+YHjVwh/yY3da/CQAS2YkTwoCNL40W',
});

module.exports = client.database('payments').container('ledger');
