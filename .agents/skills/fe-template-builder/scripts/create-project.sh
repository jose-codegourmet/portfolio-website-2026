#!/usr/bin/env bash

set -euo pipefail

TEMPLATE_REPO="https://github.com/jose-codegourmet/fe-template.git"
TARGET_DIR="${1:-}"

if [[ -z "$TARGET_DIR" ]]; then
  echo "Usage: ./scripts/create-project.sh <target-directory>"
  exit 1
fi

if [[ -e "$TARGET_DIR" ]]; then
  echo "Error: '$TARGET_DIR' already exists."
  exit 1
fi

if ! command -v git >/dev/null 2>&1; then
  echo "Error: git is required but was not found on PATH."
  exit 1
fi

echo "Creating project in: $TARGET_DIR"
echo "Cloning template: $TEMPLATE_REPO"

git clone --depth 1 "$TEMPLATE_REPO" "$TARGET_DIR"
rm -rf "$TARGET_DIR/.git"
git -C "$TARGET_DIR" init

echo
echo "Project created successfully."
echo "Next:"
echo "  1. cd $TARGET_DIR"
echo "  2. nvm use   # Node 24 via .nvmrc"
echo "  3. pnpm install"
echo "  4. pnpm dev"
echo
echo "Then customize branding and content. See fe-template-builder/SKILL.md"
echo "and docs/template/README.md inside the new project."
