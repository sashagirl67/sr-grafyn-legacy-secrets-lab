const OpenAI = require('openai');
const { DefaultAzureCredential } = require('@azure/identity');
const { SecretClient } = require('@azure/keyvault-secrets');

const vaultUrl = process.env.AZURE_KEYVAULT_URL || 'https://sr-grafyn-test-kv.vault.azure.net/';
const secretClient = new SecretClient(vaultUrl, new DefaultAzureCredential());

async function createClient() {
  const secret = await secretClient.getSecret('sr-test-reporting-openai-key');
  return new OpenAI({ apiKey: secret.value });
}

async function summarize(rows) {
  const client = await createClient();
  const res = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'Summarize these daily reporting figures in three sentences.' },
      { role: 'user', content: JSON.stringify(rows) },
    ],
  });
  return res.choices[0].message.content;
}

module.exports = { summarize };
