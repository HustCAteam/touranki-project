const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld(
  "tourankiDesktop",
  Object.freeze({
    platform: process.platform,
    electronVersion: process.versions.electron,
  }),
);
