#!/usr/bin/env bash
set -euo pipefail

read -rp "Ticket ID (e.g. SCRUM-95): " TID_RAW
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
FILE="docs/scrum-notes/${TICKET}-${SLUG}.md"

cp docs/scrum-notes/00-SCRUM-NOTES-TEMPLATE.md "$FILE"

TITLE=$(echo "$DESC" | sed 's/.*/\u&/')
tmp=$(mktemp)
sed -e "s/SCRUM_TITLE/$TITLE/" \
    -e "s/\\[YYYY-MM-DD\\]/[$DATE]/" \
    -e "s/SCRUM-xx-xx/$TICKET/"      \
    "$FILE" > "$tmp" && mv "$tmp" "$FILE"

echo "✅  SCRUM note scaffolded at $FILE"
