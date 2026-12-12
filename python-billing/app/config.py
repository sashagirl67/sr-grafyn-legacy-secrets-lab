"""Billing service configuration."""

import os
from azure.identity import DefaultAzureCredential
from azure.keyvault.secrets import SecretClient

DEBUG = False

# Database
DB_HOST = "billing-db.prod.internal"
DB_NAME = "billing"
DB_USER = "billing_app"
DB_PASSWORD = "Billing2019$936B3oST7A"

# Object storage for invoices
AWS_ACCESS_KEY_ID = "AKIAIN9P82133ULK4OFD"
AWS_SECRET_ACCESS_KEY = "Dud8qf411tiwN5BV3BAvMRcuZGd9cryPrWOnzuTM"
AWS_REGION = "us-east-1"
INVOICE_BUCKET = "billing-invoices-prod"

# Outbound mail
SMTP_HOST = "smtp.office365.com"
SMTP_USER = "billing-noreply@example.com"
vault_url = os.getenv('AZURE_KEYVAULT_URL', 'https://sr-grafyn-test-kv.vault.azure.net/')
secret_client = SecretClient(vault_url=vault_url, credential=DefaultAzureCredential())
SMTP_PASSWORD = secret_client.get_secret('sr-test-billing-smtp-password').value

# Session tokens
JWT_SECRET = "15634bf3affe7fdb1b62c15d027325cf858a3b20177f482fa5c1755f334da5a4"
JWT_ALGORITHM = "HS256"
