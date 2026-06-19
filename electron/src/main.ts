import { app, BrowserWindow } from "electron";
app.commandLine.appendSwitch("js-flags", "--max-old-space-size=1024");

app.commandLine.appendSwitch("disable-site-isolation-trials");
if (!app.isPackaged) {
  await import("dotenv/config");
}

import Main from "./windows/main.window.js";
//import { AuthHandler } from "./handlers/auth.handler.js";
import { startApiHealthMonitor } from "./services/auth/apiHealthMonitor.js";
import { bootstrapAuth } from "./auth/bootstrapAuth.js";


app.whenReady().then(async () => {
  Main();

  startApiHealthMonitor();
  bootstrapAuth();

});

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    Main();
  }
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("before-quit", async () => { });