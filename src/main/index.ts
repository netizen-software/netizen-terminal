import { app, BrowserWindow, Menu } from "electron";
import { registerTerminalIpc, stopTerminal } from "./terminal";
import { createMainWindow } from "./window";

const gotSingleInstanceLock = app.requestSingleInstanceLock();

if (!gotSingleInstanceLock) {
  app.quit();
} else {
  app.whenReady().then(() => {
    Menu.setApplicationMenu(null);
    registerTerminalIpc();
    createMainWindow();
  });

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createMainWindow();
    }
  });

  app.on("before-quit", stopTerminal);

  app.on("window-all-closed", () => {
    app.quit();
  });
}
