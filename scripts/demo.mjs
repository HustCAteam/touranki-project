#!/usr/bin/env node
// Orchestrates installed, independent sibling repositories; imports no game source.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:net";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const root = fileURLToPath(new URL("../../", import.meta.url));
const serverDir = resolve(root, "touranki-server");
const webDir = resolve(root, "touranki-web");
const production = process.argv.includes("--production");
const serverPort = Number(process.env.TOURANKI_SERVER_PORT ?? 8787);
const webPort = Number(process.env.TOURANKI_WEB_PORT ?? 5173);
for (const [label, port] of [["server", serverPort], ["web", webPort]]) {
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error(`Invalid ${label} port`);
  const probe = createServer();
  await new Promise((resolve, reject) => { probe.once("error", () => reject(new Error(`端口 ${port} 已占用；请关闭旧 Demo 或设置 TOURANKI_SERVER_PORT / TOURANKI_WEB_PORT。`))); probe.listen(port, "127.0.0.1", resolve); });
  await new Promise(resolve => probe.close(resolve));
}
for (const path of [resolve(serverDir, "node_modules/tsx"), resolve(webDir, "node_modules/vite")]) {
  if (!existsSync(path)) throw new Error(`缺少依赖：${path}。请先按 docs/DEMO.md 安装。`);
}
if (production && !existsSync(resolve(webDir, "dist/index.html"))) throw new Error("请先在 touranki-web 执行 pnpm build。");
const children = [];
let stopping = false;
function stop(code = 0) {
  if (stopping) return;
  stopping = true; process.exitCode = code;
  for (const child of children) child.kill("SIGTERM");
}
function launch(cwd, args, env) {
  const child = spawn(process.execPath, args, { cwd, stdio: "inherit", env: { ...process.env, ...env } });
  children.push(child);
  child.on("error", error => { console.error(error.message); stop(1); });
  child.on("exit", code => { if (!stopping) stop(code ?? 1); });
  return child;
}
process.on("SIGINT", () => stop()); process.on("SIGTERM", () => stop());
launch(serverDir, ["--import", "tsx", "src/index.ts"], { TOURANKI_SERVER_HOST: "127.0.0.1", TOURANKI_SERVER_PORT: String(serverPort), TOURANKI_WEB_ORIGIN: `http://127.0.0.1:${webPort}` });
launch(webDir, ["node_modules/vite/bin/vite.js", ...(production ? ["preview"] : []), "--host", "127.0.0.1", "--port", String(webPort), "--strictPort"], { TOURANKI_SERVER_URL: `http://127.0.0.1:${serverPort}` });
console.log(`\n雾夜结界 · ${production ? "生产构建预览" : "开发模式"}\n打开 http://127.0.0.1:${webPort}，按 Ctrl+C 同时停止前后端。\n`);
