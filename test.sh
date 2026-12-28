#!/bin/sh
set -eu
cd "$(dirname "$0")"
node tests/browser.mjs
