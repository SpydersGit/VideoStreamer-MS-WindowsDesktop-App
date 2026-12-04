let electron = require("electron");
let path = require("path");
// src/main/index.ts
var BACKGROUND = "#0b0b0f";
function createWindow() {
	const mainWindow = new electron.BrowserWindow({
		width: 1280,
		height: 800,
		minWidth: 640,
		minHeight: 400,
		title: "StreamHub",
		backgroundColor: BACKGROUND,
		show: false,
		autoHideMenuBar: true,
		webPreferences: {
			preload: (0, path.join)(__dirname, "../preload/index.js"),
			contextIsolation: true,
			nodeIntegration: false,
			sandbox: true
		}
	});
	mainWindow.once("ready-to-show", () => mainWindow.show());
	mainWindow.webContents.setWindowOpenHandler(({ url }) => {
		electron.shell.openExternal(url);
		return { action: "deny" };
	});
	const devUrl = process.env["ELECTRON_RENDERER_URL"];
	if (!electron.app.isPackaged && devUrl) mainWindow.loadURL(devUrl);
	else mainWindow.loadFile((0, path.join)(__dirname, "../renderer/index.html"));
}
electron.app.whenReady().then(() => {
	electron.app.setAppUserModelId("com.joshuagraham.streamhub");
	createWindow();
	electron.app.on("activate", () => {
		if (electron.BrowserWindow.getAllWindows().length === 0) createWindow();
	});
});
electron.app.on("window-all-closed", () => {
	if (process.platform !== "darwin") electron.app.quit();
});
