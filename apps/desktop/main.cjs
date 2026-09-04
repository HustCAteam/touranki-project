const path = require("node:path");
const { app, BrowserWindow, session } = require("electron");

const DEFAULT_RENDERER_URL = "http://127.0.0.1:5173";
const ALLOWED_DEV_HOSTS = new Set(["127.0.0.1", "localhost"]);

app.enableSandbox();

function rendererUrl() {
  if (app.isPackaged) {
    throw new Error("Packaged renderer protocol is deferred to APP-001");
  }
  const url = new URL(process.env.TOURANKI_WEB_URL ?? DEFAULT_RENDERER_URL);
  if (url.protocol !== "http:" || !ALLOWED_DEV_HOSTS.has(url.hostname)) {
    throw new Error("Development renderer must use local HTTP content");
  }
  return url;
}

function createWindow() {
  const allowedUrl = rendererUrl();
  const window = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 960,
    minHeight: 640,
    backgroundColor: "#100d18",
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
    },
  });

  window.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  window.webContents.on("will-navigate", (event, target) => {
    if (new URL(target).origin !== allowedUrl.origin) event.preventDefault();
  });
  window.once("ready-to-show", () => window.show());
  void window.loadURL(allowedUrl.href);
}

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_webContents, _permission, callback) => {
    callback(false);
  });
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
