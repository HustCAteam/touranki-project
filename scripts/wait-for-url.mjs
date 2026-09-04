#!/usr/bin/env node

const target = process.argv[2];
if (!target) throw new Error("Usage: wait-for-url.mjs <url>");

const deadline = Date.now() + 30_000;
let lastError;

while (Date.now() < deadline) {
  try {
    const response = await fetch(target);
    if (response.ok) process.exit(0);
    lastError = new Error(`HTTP ${response.status}`);
  } catch (error) {
    lastError = error;
  }
  await new Promise((resolve) => setTimeout(resolve, 200));
}

throw new Error(`Timed out waiting for ${target}: ${String(lastError)}`);
