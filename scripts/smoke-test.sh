#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-http://localhost:3000}"

echo "Checking AttendTrack at ${BASE_URL}"
curl --fail --silent --show-error "${BASE_URL}/api/health"
echo
curl --fail --silent --show-error "${BASE_URL}/api/classes"
echo
curl --fail --silent --show-error "${BASE_URL}/api/students"
echo
echo "Smoke tests passed."