const { app, BrowserWindow, ipcMain, dialog, Menu, Notification } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true, 
      nodeIntegration: false
    }
  });

  mainWindow.loadFile('index.html');
}


ipcMain.handle('open-file', async () => {
  const { canceled, filePaths } = await dialog.showOpenDialog(mainWindow, {
    properties: ['openFile'],
    filters: [{ name: 'Texte', extensions: ['txt'] }]
  });
  if (canceled) return null;
  
  const content = fs.readFileSync(filePaths[0], 'utf8');
  return { content, filePath: filePaths[0] };
});


ipcMain.handle('save-file', async (event, { content, filePath }) => {
  let targetPath = filePath;
  if (!targetPath) {
    const { canceled, filePath: savePath } = await dialog.showSaveDialog(mainWindow);
    if (canceled) return null;
    targetPath = savePath;
  }
  fs.writeFileSync(targetPath, content);
  
 
  new Notification({ title: 'Succès', body: 'Fichier sauvegardé !' }).show();
  return targetPath;
});

app.whenReady().then(createWindow);