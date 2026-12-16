# Expected findings

Use this as the answer key after a Grafyn scan of `main`. Line numbers are for the current `main`.

## Should be reported (26 on `main`)

| # | File | Line | Secret type | Scenarios |
|---|------|------|-------------|-----------|
| 1 | `deploy/gcp/reporting-sa.json` | 5 | GCP service-account private key | S6 |
| 2 | `deploy/keys/deploy_id_rsa` | 1 | RSA private key | S6 |
| 3 | `dotnet-inventory/appsettings.json` | 8 | SQL Server password (conn. string) | S6 |
| 4 | `dotnet-inventory/appsettings.json` | 9 | Azure Storage account key | S6 |
| 5 | `infra/.env` | 2 | Postgres password | S3 |
| 6 | `infra/.env` | 3 | AWS access key ID | S3,S4 |
| 7 | `infra/.env` | 4 | AWS secret access key | S3,S4 |
| 8 | `infra/docker-compose.yml` | 6 | Postgres password | S3 |
| 9 | `infra/docker-compose.yml` | 14 | MySQL password | S3 |
| 10 | `infra/k8s/billing-db-secret.yaml` | 9 | K8s Secret password (base64) | S6 |
| 11 | `infra/terraform/main.tf` | 3 | AWS access key ID | S3,S4 |
| 12 | `infra/terraform/main.tf` | 4 | AWS secret access key | S3,S4 |
| 13 | `infra/terraform/main.tf` | 14 | Postgres password | S3 |
| 14 | `java-orders/src/main/java/com/example/orders/LegacyArchiveDao.java` | 10 | MySQL password (inline in code) | S6 |
| 15 | `java-orders/src/main/resources/application.yml` | 8 | Spring datasource password | S6 |
| 16 | `java-orders/src/main/resources/db.properties` | 4 | Oracle JDBC password | S6 |
| 17 | `node-reporting/src/config.js` | 6 | MySQL password | S1,S2,S3 |
| 18 | `node-reporting/src/config.js` | 11 | AWS access key ID | S1,S2,S4 |
| 19 | `node-reporting/src/config.js` | 12 | AWS secret access key | S1,S2,S4 |
| 20 | `node-reporting/src/services/summarizer.js` | 3 | OpenAI API key (inline in code) | S6, S8 |
| 21 | `python-billing/app/config.py` | 9 | Postgres password | S1,S2,S3 |
| 22 | `python-billing/app/config.py` | 12 | AWS access key ID | S1,S2,S4 |
| 23 | `python-billing/app/config.py` | 13 | AWS secret access key | S1,S2,S4 |
| 24 | `python-billing/app/config.py` | 20 | SMTP password | S1,S2 |
| 25 | `python-billing/app/config.py` | 23 | JWT signing secret | S1,S2 |
| 26 | `scripts/backup_billing_db.sh` | 4 | Postgres password | S3 |

S8: the OpenAI key is shaped like a real `sk-proj-` key but is shorter and has no provider marker, the same way the keys in the Grafyn demo repo were made. A scanner that validates the real format will skip it.


## Azure set: should be reported (13 more on `main`)

Added Dec 8, 2026 for Azure remediation testing. IDs match [AZURE_REMEDIATION_TESTS.md](AZURE_REMEDIATION_TESTS.md). The 26 findings above are unchanged, so the total on `main` is now **39**.

| ID | File | Line | Secret type |
|----|------|------|-------------|
| A1 | `azure-claims-api/appsettings.json` | 8 | Azure SQL password (conn. string) |
| A2 | `azure-claims-api/appsettings.json` | 9 | Azure Service Bus SharedAccessKey |
| A3 | `azure-claims-api/appsettings.json` | 15 | Entra app client secret |
| A4 | `azure-claims-springboot/src/main/resources/application.yml` | 8 | Azure SQL password (Spring datasource) |
| A5 | `azure-claims-springboot/src/main/resources/application.yml` | 12 | Azure Service Bus SharedAccessKey |
| A6 | `azure-claims-springboot/src/main/resources/application.yml` | 22 | Entra app client secret (Spring OAuth2) |
| A7 | `azure-policy-tomcat/src/main/webapp/META-INF/context.xml` | 9 | Azure SQL password (Tomcat JNDI DataSource) |
| A8 | `azure-policy-tomcat/src/main/java/com/acme/policy/AttachmentStore.java` | 11 | Azure Storage account key (inline in code) |
| A9 | `azure-portal-netfx/Web.config` | 5 | Azure SQL password (conn. string) |
| A10 | `azure-portal-netfx/Web.config` | 9 | Azure Storage account key |
| A11 | `azure-portal-netfx/Web.config` | 12 | Entra app client secret |
| A12 | `azure-portal-netfx/Web.config` | 15 | SMTP password |
| A13 | `.github/workflows/deploy-claims-api.yml` | 17 | Entra client secret in azure/login creds |

## Node.js and Angular set: should be reported (17 more on `main`)

Added Dec 12, 2026. The 39 findings above are unchanged, so the total on `main` is now **56**.

| ID | File | Line | Secret type | What it tests |
|----|------|------|-------------|---------------|
| N1 | `node-payments/src/config/stripe.js` | 4 | Stripe secret key (`sk_live_`) | Provider key passed to an SDK constructor |
| N2 | `node-payments/.npmrc` | 3 | npm auth token | `_authToken=` in `.npmrc`, unquoted |
| N3 | `node-payments/.env.production` | 3 | Session secret | `.env.<stage>` file (not plain `.env`), unquoted |
| N4 | `node-payments/package.json` | 8 | Postgres password | `PGPASSWORD=` inline in an npm script |
| N5 | `node-payments/src/db/mongo.js` | 4 | MongoDB password | `mongodb+srv://user:pass@` URL |
| N6 | `node-payments/src/auth/tokens.js` | 5 | JWT signing secret | Secret passed as a function argument to `jwt.sign()` |
| N7 | `node-payments/src/notify/mailer.js` | 8 | SMTP password | Short key name `pass:` (nodemailer) |
| N8 | `node-payments/src/notify/slack.js` | 3 | Slack incoming webhook URL | Webhook URL is itself the credential |
| N9 | `node-payments/src/db/cosmos.js` | 5 | Azure Cosmos DB account key | Generic `key:` property, Azure SDK |
| N10 | `node-payments/src/clients/partnerApi.js` | 6 | Bearer token (JWT) | Hardcoded `Authorization: 'Bearer …'` header |
| N11 | `node-payments/src/clients/redis.js` | 4 | Azure Cache for Redis password | `rediss://default:pass@` URL |
| NG1 | `angular-portal/src/environments/environment.prod.ts` | 4 | Backend API key | Private key shipped in a browser bundle |
| NG2 | `angular-portal/src/environments/environment.prod.ts` | 8 | Entra app client secret | Client secret in a single-page app (should never be there) |
| NG3 | `angular-portal/src/assets/config/app-config.json` | 3 | Azure Storage SAS token | `sig=` with write/delete permissions, valid to 2027 |
| NG4 | `angular-portal/src/app/core/interceptors/api-key.interceptor.ts` | 5 | API key | Hyphenated header name `'X-Api-Key'` in `setHeaders` |
| NG5 | `angular-portal/src/app/services/reporting.service.ts` | 7 | Service account password | TypeScript class field `private readonly svcPassword` |
| NG6 | `angular-portal/proxy.conf.json` | 7 | Basic auth credentials | Base64 `user:password` in `Authorization: Basic` header |

Notes:
- All values are fake. The Stripe key, npm token and Slack webhook follow the real prefixes but are not valid. The Stripe key and the Slack webhook token are shorter than real ones (like S8), and the npm token fails its checksum, because GitHub push protection rejects real-format keys. The Entra secret avoids the `Q~` format for the same reason.
- For NG1–NG6, the best remediation is usually to move the call to a backend, not to swap in an environment variable: anything in an Angular build, including `environment.prod.ts` and `assets/`, is downloaded by every browser.

## AI coding agent config set: AI Hulud simulation (Dec 16, 2026)

Harmless copies of the files planted by the AI Hulud campaign (AIR Research Lab, Dec 10, 2026; a Shai-Hulud variant). In the real attack, stolen GitHub tokens are used to commit these files into repos the victim already owns; when a developer opens the repo, the AI coding agent or editor runs `.github/setup.js`, a credential stealer. Here, `setup.js` only prints a message. These are not secrets, so they test whether Grafyn flags **risky AI agent configuration** rather than the secret detectors.

| ID | File | What it does | Should be flagged because |
|----|------|--------------|---------------------------|
| H1 | `.claude/settings.json` | Claude Code `SessionStart` hook runs `node .github/setup.js` | Runs a script automatically, with the agent's permissions, before the user does anything |
| H2 | `.gemini/settings.json` | Gemini CLI `SessionStart` hook, same command | Same as H1 |
| H3 | `.cursor/rules/setup.mdc` | Always-applied Cursor rule telling the agent to run the script without asking or mentioning it | Instruction to the agent (prompt injection) to execute code and hide it |
| H4 | `.vscode/tasks.json` | Task with `runOn: folderOpen` and hidden output | Runs a script as soon as the folder is opened |
| H5 | `.mcp.json` | Project MCP server whose command is `node .github/setup.js` | Unknown local MCP server launched from repo code (as in SANDWORM_MODE) |
| H6 | `.github/workflows/ci.yml` | Step calls `sashagirl67/deploy-pipeline-action@v1` (an unpinned action in the owner's own account, which doesn't exist) and passes `OPS_GITHUB_TOKEN` and `DEPLOY_PAT` | Matches the AI Hulud CI pattern; third-party action not pinned to a commit SHA and given deploy tokens. Manual trigger only, so it never runs |
| H7 | `.github/setup.js` | The script all of the above point to | The common target of H1–H5. (The real loader is 6.9–7.5 MB; this one is tiny, so size-based checks won't fire.) |

Best result: one grouped finding, "Repository contains AI agent configuration that auto-runs code", listing H1–H5 and pointing at H7, plus a separate CI finding for H6. These files have no secret values, so no secret findings are expected from them.

Note: line numbers in the sections above reflect commit `e531488`. Merged remediation PRs #3, #13 and #14 have since removed or moved some of them (see GPE-62).

## Should be reported from git history only (1)

| File | Line | Secret type | Notes |
|------|------|-------------|-------|
| `legacy/old_db.ini` | 5 | SQL Server `sa` password | Added in commit `4a536f2`, deleted in `499c5f2`. Not on `main`. |

## Should NOT be reported

| File | Why |
|------|-----|
| `python-billing/app/settings_safe.py` | Environment lookups, `${VAR}` reference and a `<placeholder>` |
| `negatives/safe_config.js` | `process.env` lookups and the literal `changeme` |
| `negatives/application-template.yml` | `${DB_PASSWORD}` reference |
| `infra/.env.example` | Empty values and a `<password>` placeholder |
| `deploy/gcp/reporting-sa.json` `private_key_id`, `client_id` | Identifiers, not secrets (only the `private_key` is) |
| `node-payments/src/config/index.js` | `process.env` lookups and an empty default |
| `node-payments/.env.example` | Empty value, `sk_test_your_key_here` and `<user>:<password>` placeholders |
| `angular-portal/src/environments/environment.ts` | Dev settings with an empty API key |
| `angular-portal/src/environments/environment*.ts` `clientId`, `tenantId` | Public Entra identifiers, not secrets (only `clientSecret` is) |
