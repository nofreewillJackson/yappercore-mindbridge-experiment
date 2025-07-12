#!/usr/bin/env bash
set -euo pipefail

read -rp "Ticket ID (e.g. SCRUM-1234): " TID_RAW
TICKET=$(echo "$TID_RAW" | tr '[:lower:]' '[:upper:]')

while true; do
  read -rp "Short description: " DESC

  CLEAN=$(echo "$DESC" \
          | tr '[:upper:]' '[:lower:]' \
          | tr -cs 'a-z0-9' '-' \
          | sed 's/--*/-/g; s/^-//; s/-$//')

  if ((${#CLEAN} <= 40)); then
    SLUG="$CLEAN"
    break
  fi

  TRUNC=${CLEAN:0:40}
  echo -e "\nSlug >40 chars. Proposed truncated slug:"
  echo "  $TRUNC"
  read -rp "Use truncated slug? [y/N] " yn
  case $yn in
    [Yy]* ) SLUG="$TRUNC"; break ;;
    * ) echo "Please enter a shorter description."; ;;
  esac
done

[ -z "$SLUG" ] && SLUG=untitled
DATE=$(date +"%Y-%m-%d")
FILE="docs/adr/${DATE}-${TICKET}-${SLUG}.md"

cp docs/adr/00-ADR-TEMPLATE.md "$FILE"

TITLE=$(echo "$DESC" | sed 's/.*/\u&/')
tmp=$(mktemp)
sed -e "s/ADR TITLE/$TITLE/" \
    -e "s/TICKET_ID/$TICKET/" \
    -e "s/YYYY-MM-DD/$DATE/"  \
    "$FILE" > "$tmp" && mv "$tmp" "$FILE"

echo "✅  ADR scaffolded at $FILE"
