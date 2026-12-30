#!/bin/bash
# One-off per session: packages and the free voice (Kokoro, Apache 2.0).
set -e; cd "$(dirname "$0")"
npm install --silent --no-audit --no-fund
pip install -q --break-system-packages sherpa-onnx soundfile scipy numpy 2>&1 | grep -iE '^error' || true
if [ ! -f .voice/kokoro-multi-lang-v1_0/model.onnx ]; then mkdir -p .voice; curl -fsSL -o .voice/k.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_0.tar.bz2; tar xjf .voice/k.tar.bz2 -C .voice; rm .voice/k.tar.bz2; fi
echo ready
