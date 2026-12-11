#!/usr/bin/env bash
set -euo pipefail
STAMP=$(date +%F)
pg_dump -h billing-db.prod.internal -U billing_app billing \
  | gzip > /backups/billing-$STAMP.sql.gz
