#!/usr/bin/env bash

ADR_DIR="docs/adr"
DIAGRAM_DIR="docs/assets/diagrams"

cd "$ADR_DIR"
mapfile -t files < <(ls -1t *.md 2>/dev/null)
cd - > /dev/null

if [ ${#files[@]} -eq 0 ]; then
  echo "Error: No ADR files found in '$ADR_DIR'."
  exit 1
fi

echo "Please select the ADR you want to create a diagram for:"
i=1
for file in "${files[@]}"; do
  echo "  $i) $file"
  i=$((i+1))
done

printf "Enter the number of the ADR: "
read adr_choice

if ! [[ "$adr_choice" =~ ^[0-9]+$ ]] || [ "$adr_choice" -lt 1 ] || [ "$adr_choice" -gt ${#files[@]} ]; then
    echo "Error: Invalid selection."
    exit 1
fi

selected_adr=${files[$adr_choice-1]}

printf "Enter a short, descriptive name for the diagram (e.g., 'proposed-workflow'): "
read diagram_name

# Michael's suggestion
diagram_name="${diagram_name// /-}"

if [ -z "$diagram_name" ]; then
    echo "Error: Diagram name cannot be empty."
    exit 1
fi

ticket_id=$(echo "$selected_adr" | grep -o 'SCRUM-[0-9]\+')

if [ -z "$ticket_id" ]; then
    echo "Error: Could not find a 'SCRUM-XX' ID in the selected ADR filename."
    exit 1
fi

new_file_name="adr-${ticket_id}-${diagram_name}.excalidraw.svg"
full_path="${DIAGRAM_DIR}/${new_file_name}"

mkdir -p "$DIAGRAM_DIR"


touch "$full_path"

echo ""
echo "Success!"
echo "Created new blank diagram at:"
echo "$full_path"