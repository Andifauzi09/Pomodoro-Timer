const { app ,BrowserWindow } = require("electron")

const createWindow = () => {
    const win = new BrowserWindow({
        height: 800,
        width: 600
    })

    win.loadFile("index.html");
}

app.whenReady().then(() => {
    createWindow();
})