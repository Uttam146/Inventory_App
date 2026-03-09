const { app, BrowserWindow } = require("electron");
const { spawn } = require("child_process");
const path = require("path");

app.commandLine.appendSwitch("no-sandbox");
app.commandLine.appendSwitch("disable-setuid-sandbox");

app.commandLine.appendSwitch("ozone-platform", "x11");

let backendProcess;

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      contextIsolation: true,
      sandbox: false,
    },
  });

  win.loadFile(path.join(__dirname, "frontend/dist/index.html"));
}

app.whenReady().then(() => {
  backendProcess = spawn("node", ["backend/server.js"], {
    stdio: "inherit",
  });

  setTimeout(createWindow, 3000);
});

app.on("window-all-closed", () => {
  if (backendProcess) backendProcess.kill();
  app.quit();
});
