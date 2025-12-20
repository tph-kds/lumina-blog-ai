#!/bin/bash
echo "🔍 Checking dependencies..."
command -v node >/dev/null 2>&1 || { echo >&2 "❌ Node.js is required."; exit 1; }
command -v go >/dev/null 2>&1 || { echo >&2 "❌ Go is required."; exit 1; }
command -v python3 >/dev/null 2>&1 || { echo >&2 "❌ Python 3 is required."; exit 1; }
echo "✅ All dependencies found. Run 'make install' to setup."
