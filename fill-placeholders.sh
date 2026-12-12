#!/bin/sh
# Fill README placeholders once the GitHub owner and referral code are known:
#   ./fill-placeholders.sh <github-owner> <referral-code>
set -eu
OWNER="${1:?usage: ./fill-placeholders.sh <github-owner> <referral-code>}"
REF="${2:?usage: ./fill-placeholders.sh <github-owner> <referral-code>}"
sed -i "s/__GITHUB_OWNER__/${OWNER}/g; s/__REFERRAL_CODE__/${REF}/g" README.md
echo "README.md filled for ${OWNER}"
grep -n "make.fun/badge" README.md | head -5
