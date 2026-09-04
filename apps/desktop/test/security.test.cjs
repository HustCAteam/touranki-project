const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const main = readFileSync(path.join(__dirname, "..", "main.cjs"), "utf8");
const preload = readFileSync(path.join(__dirname, "..", "preload.cjs"), "utf8");

test("renderer security controls remain explicit", () => {
  assert.match(main, /contextIsolation:\s*true/);
  assert.match(main, /nodeIntegration:\s*false/);
  assert.match(main, /sandbox:\s*true/);
  assert.match(main, /webSecurity:\s*true/);
  assert.match(main, /setPermissionRequestHandler/);
  assert.match(main, /setWindowOpenHandler/);
});

test("preload exposes metadata rather than raw IPC", () => {
  assert.match(preload, /contextBridge\.exposeInMainWorld/);
  assert.doesNotMatch(preload, /ipcRenderer/);
  assert.doesNotMatch(preload, /shell\./);
});
