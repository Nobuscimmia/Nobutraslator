const { app, BrowserWindow, ipcMain, dialog, shell, Menu } = require('electron');
const path = require('path');
const fs = require('fs');
const os = require('os');

let win;

function createWindow() {
  win = new BrowserWindow({
    width: 1200, height: 820, minWidth: 900, minHeight: 650,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false },
    title: 'Nobutraslator', backgroundColor: '#0f0f13', show: false,
    icon: path.join(__dirname, 'assets', 'icon.png')
  });
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
  win.once('ready-to-show', () => win.show());

  const menu = Menu.buildFromTemplate([
    { label: 'Nobutraslator', submenu: [
      { label: 'Informazioni', click: () => dialog.showMessageBox(win, { title: 'Nobutraslator', message: 'Nobutraslator v' + app.getVersion() + '\nby Nobu\n\nTraduttore PDF, EPUB, DOCX, TXT, CBZ, HTML con AI.' }) },
      { type: 'separator' }, { label: 'Esci', role: 'quit' }
    ]},
    { label: 'File', submenu: [
      { label: 'Apri file...', accelerator: 'CmdOrCtrl+O', click: () => win.webContents.executeJavaScript('openNativeFile()') },
      { label: 'Apri Immagini/Manga...', accelerator: 'CmdOrCtrl+Shift+O', click: () => win.webContents.executeJavaScript('openNativeImages()') },
      { type: 'separator' },
      { label: 'Impostazioni API...', accelerator: 'CmdOrCtrl+,', click: () => win.webContents.executeJavaScript('showSettings()') }
    ]},
    { label: 'Modifica', submenu: [
      { role: 'undo', label: 'Annulla' }, { role: 'redo', label: 'Ripristina' },
      { type: 'separator' }, { role: 'copy', label: 'Copia' }, { role: 'paste', label: 'Incolla' }, { role: 'selectAll', label: 'Seleziona tutto' }
    ]},
    { label: 'Visualizza', submenu: [
      { role: 'reload' }, { role: 'toggleDevTools' }, { type: 'separator' },
      { role: 'resetZoom' }, { role: 'zoomIn' }, { role: 'zoomOut' }, { type: 'separator' }, { role: 'togglefullscreen' }
    ]}
  ]);
  Menu.setApplicationMenu(menu);
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });

// ── Extract text from any supported format ────────────────────────────────────
ipcMain.handle('extract-text', async (event, { base64, filename }) => {
  const ext = path.extname(filename).toLowerCase();
  const buffer = Buffer.from(base64, 'base64');

  try {
    // PDF
    if (ext === '.pdf') {
      const pdfParse = require('pdf-parse');
      const data = await pdfParse(buffer);
      return { success: true, text: data.text, pages: data.numpages, format: 'PDF' };
    }

    // Plain text
    if (['.txt', '.md', '.srt', '.ass', '.vtt', '.csv'].includes(ext)) {
      const text = buffer.toString('utf-8');
      return { success: true, text, pages: 1, format: ext.slice(1).toUpperCase() };
    }

    // HTML / XML
    if (['.html', '.htm', '.xml'].includes(ext)) {
      const raw = buffer.toString('utf-8');
      const text = raw.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
                      .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
                      .replace(/<[^>]+>/g, ' ')
                      .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
                      .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
                      .replace(/&quot;/g, '"')
                      .replace(/\s{2,}/g, '\n').trim();
      return { success: true, text, pages: 1, format: 'HTML' };
    }

    // DOCX
    if (ext === '.docx') {
      const mammoth = require('mammoth');
      const result = await mammoth.extractRawText({ buffer });
      return { success: true, text: result.value, pages: 1, format: 'DOCX' };
    }

    // EPUB
    if (ext === '.epub') {
      const text = await extractEpub(buffer);
      return { success: true, text, pages: 1, format: 'EPUB' };
    }

    // CBZ (images ZIP — return image list for Vision mode)
    if (['.cbz', '.zip'].includes(ext)) {
      const JSZip = require('jszip');
      const zip = await JSZip.loadAsync(buffer);
      const imgFiles = Object.keys(zip.files)
        .filter(n => /\.(jpg|jpeg|png|webp|gif)$/i.test(n))
        .sort();
      if (!imgFiles.length) return { success: false, error: 'Nessuna immagine trovata nel CBZ.' };
      const images = [];
      for (const name of imgFiles) {
        const data = await zip.files[name].async('base64');
        const ext2 = path.extname(name).toLowerCase();
        const mime = ext2 === '.png' ? 'image/png' : ext2 === '.webp' ? 'image/webp' : ext2 === '.gif' ? 'image/gif' : 'image/jpeg';
        images.push({ name, b64: data, mime });
      }
      return { success: true, text: null, images, format: 'CBZ', pages: images.length };
    }

    return { success: false, error: `Formato non supportato: ${ext}` };

  } catch (err) {
    return { success: false, error: err.message };
  }
});

// EPUB extractor helper
async function extractEpub(buffer) {
  const tmp = path.join(os.tmpdir(), 'nobu_epub_' + Date.now() + '.epub');
  fs.writeFileSync(tmp, buffer);
  try {
    const epub = require('epub2');
    return await new Promise((resolve, reject) => {
      const book = new epub.EPub(tmp, '', '');
      book.on('end', async () => {
        const chapters = book.flow || [];
        const texts = [];
        for (const ch of chapters) {
          await new Promise(res => {
            book.getChapter(ch.id, (err, text) => {
              if (!err && text) {
                const clean = text.replace(/<[^>]+>/g, ' ').replace(/\s{2,}/g, '\n').trim();
                if (clean) texts.push(clean);
              }
              res();
            });
          });
        }
        resolve(texts.join('\n\n'));
      });
      book.on('error', reject);
      book.parse();
    });
  } finally {
    try { fs.unlinkSync(tmp); } catch (e) {}
  }
}

// ── Open file dialog ──────────────────────────────────────────────────────────
ipcMain.handle('open-file', async (event, { multiple, type }) => {
  let filters;
  if (type === 'text') {
    filters = [
      { name: 'Tutti i formati supportati', extensions: ['pdf','epub','docx','txt','md','html','htm','cbz','zip','srt','ass','vtt'] },
      { name: 'PDF', extensions: ['pdf'] },
      { name: 'EPUB', extensions: ['epub'] },
      { name: 'Word DOCX', extensions: ['docx'] },
      { name: 'Testo', extensions: ['txt','md','srt','vtt','ass'] },
      { name: 'HTML', extensions: ['html','htm'] },
      { name: 'CBZ/ZIP', extensions: ['cbz','zip'] },
      { name: 'Tutti i file', extensions: ['*'] }
    ];
  } else {
    filters = [
      { name: 'Immagini', extensions: ['jpg','jpeg','png','webp'] },
      { name: 'Tutti i file', extensions: ['*'] }
    ];
  }
  const result = await dialog.showOpenDialog(win, {
    properties: multiple ? ['openFile', 'multiSelections'] : ['openFile'],
    filters
  });
  if (result.canceled || !result.filePaths.length) return null;
  const mimeMap = { '.pdf':'application/pdf','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp' };
  return result.filePaths.map(fp => {
    const buf = fs.readFileSync(fp);
    const ext = path.extname(fp).toLowerCase();
    return { name: path.basename(fp), data: buf.toString('base64'), size: buf.length, mime: mimeMap[ext] || 'application/octet-stream' };
  });
});

// ── Save file ─────────────────────────────────────────────────────────────────
ipcMain.handle('save-file', async (event, { defaultName, ext, data }) => {
  const filterMap = {
    txt: [{ name: 'Testo', extensions: ['txt'] }],
    pdf: [{ name: 'PDF', extensions: ['pdf'] }],
    cbz: [{ name: 'Comic Book Archive', extensions: ['cbz'] }]
  };
  const result = await dialog.showSaveDialog(win, {
    defaultPath: path.join(os.homedir(), 'Downloads', defaultName),
    filters: filterMap[ext] || [{ name: 'File', extensions: [ext] }]
  });
  if (result.canceled || !result.filePath) return null;
  fs.writeFileSync(result.filePath, Buffer.from(data, 'base64'));
  return result.filePath;
});

ipcMain.handle('show-file', async (event, fp) => { shell.showItemInFolder(fp); });
