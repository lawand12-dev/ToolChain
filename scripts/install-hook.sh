#!/bin/sh
# ToolChain 3-second firewall installer (zero Node / zero Cargo required).
# Usage: curl -fsSL https://toolchain.run/install.sh | sh
set -eu

RELEASE_BASE="${TOOLCHAIN_RELEASE_URL:-https://github.com/lawand12-dev/ToolChain/releases/download/catalog-latest}"
BIN_DIR="${TOOLCHAIN_BIN_DIR:-$HOME/.local/bin}"
DATA_DIR="${XDG_DATA_HOME:-$HOME/.local/share}/toolchain"

OS="$(uname -s | tr '[:upper:]' '[:lower:]')"
ARCH="$(uname -m)"

case "${OS}/${ARCH}" in
  linux/x86_64|linux/amd64) ASSET="toolchain-hook-linux-x86_64" ;;
  darwin/arm64|darwin/aarch64) ASSET="toolchain-hook-darwin-arm64" ;;
  *)
    echo "error: no prebuilt toolchain-hook binary for ${OS}/${ARCH}" >&2
    echo "build locally with: cargo install --path apps/toolchain-hook" >&2
    exit 1
    ;;
esac

sha256_file() {
  if command -v sha256sum >/dev/null 2>&1; then
    sha256sum "$1" | awk '{print $1}'
  elif command -v shasum >/dev/null 2>&1; then
    shasum -a 256 "$1" | awk '{print $1}'
  else
    echo "error: sha256sum or shasum is required to verify downloads" >&2
    exit 1
  fi
}

TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

echo "Fetching SHA256SUMS from ${RELEASE_BASE}..."
curl -fsSL "${RELEASE_BASE}/SHA256SUMS" -o "${TMP_DIR}/SHA256SUMS"

expected_sum() {
  awk -v f="$1" '$2 == f { print $1; exit }' "${TMP_DIR}/SHA256SUMS"
}

verify_and_install() {
  NAME="$1"
  DEST="$2"
  MODE="$3"
  EXPECTED="$(expected_sum "$NAME")"
  if [ -z "$EXPECTED" ]; then
    echo "error: SHA256SUMS has no entry for ${NAME}; refusing unverified install" >&2
    exit 1
  fi
  echo "Downloading ${NAME}..."
  curl -fsSL "${RELEASE_BASE}/${NAME}" -o "${TMP_DIR}/${NAME}"
  ACTUAL="$(sha256_file "${TMP_DIR}/${NAME}")"
  if [ "$ACTUAL" != "$EXPECTED" ]; then
    echo "error: checksum mismatch for ${NAME} (expected ${EXPECTED}, got ${ACTUAL})" >&2
    exit 1
  fi
  mkdir -p "$(dirname "$DEST")"
  mv "${TMP_DIR}/${NAME}" "$DEST"
  chmod "$MODE" "$DEST"
}

verify_and_install "$ASSET" "${BIN_DIR}/toolchain-hook" 0755
verify_and_install "firewall.sqlite" "${DATA_DIR}/firewall.sqlite" 0644

echo ""
echo "Installed ToolChain firewall:"
echo "  binary: ${BIN_DIR}/toolchain-hook"
echo "  db:     ${DATA_DIR}/firewall.sqlite"
echo ""
echo "Ensure ${BIN_DIR} is on PATH and set:"
echo "  export TOOLCHAIN_FIREWALL_DB=\"${DATA_DIR}/firewall.sqlite\""
echo "Wire Claude Code or Cursor hooks via:"
echo "  npx -p @toolchain-run/catalog-cli catalog init --agent claude --hooks --write"
