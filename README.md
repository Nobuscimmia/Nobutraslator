<div align="center">

<img src="assets/icon.png" width="110" alt="Nobutraslator icon">

# Nobutraslator

**Translate books, documents and manga pages with Claude.**
Open a file, pick the language, save the result as TXT, PDF or CBZ.

**English** · [Italiano](README.it.md)

[**⬇ Download for Windows**](../../releases/latest) · [How to use it](#how-to-use-it) · [The API key](#1-get-an-api-key)

![Version](https://img.shields.io/badge/version-2.0.1-7c6ff7)
![Electron](https://img.shields.io/badge/Electron-28-47848F?logo=electron&logoColor=white)
![Platform](https://img.shields.io/badge/platform-Windows%2010%2F11-444)
![AI](https://img.shields.io/badge/AI-Claude-D97757)

<img src="docs/screenshots/book.jpg" width="860" alt="An English PDF translated into Italian (example text)">

</div>

---

## What it is

Nobutraslator reads a whole book or document, splits it into blocks, has each block translated by Claude and puts the result back together. For manga and comics it sends the **image** of each page: the AI reads balloons, narration and sound effects and writes the translation.

It works with **your own Anthropic API key**, so there is no subscription to this app and no server in between. The interface is in Italian.

## Features

| | |
|---|---|
| 📕 **Documents and books** | PDF, EPUB, DOCX, TXT, Markdown, HTML, and SRT, ASS and VTT subtitles read as plain text. |
| 🖼️ **Manga and comics** | JPG, PNG and WebP pages, several at once, or a whole CBZ/ZIP. |
| 🌍 **34 languages** | With automatic detection of the original language. |
| 📏 **Blocks you choose** | From 800 to 5000 words: small ones show progress sooner, large ones give the AI more context. |
| ⏳ **Progress** | Current block, estimated time left and a button to cancel. |
| 💾 **Export** | TXT, PDF and CBZ. For image pages the CBZ shows the original page with its translation beside it. |
| 🕘 **Session history** | The last 8 translations, until you close the app. |

<div align="center">
<img src="docs/screenshots/manga.jpg" width="430" alt="Two comic pages translated (example)"> <img src="docs/screenshots/manga-export.jpg" width="430" alt="Exported CBZ page: original on the left, translation on the right">
</div>

## Download & install

1. Download **`Nobutraslator-Setup-2.0.1.exe`** from the **[Releases](../../releases/latest)** page and open it.
2. It is not code-signed, so Windows may show *"Windows protected your PC"*: click **More info → Run anyway**.
3. Choose **Only for me** (no administrator password needed), then the folder, then finish. You will find the icon on the desktop.

> Already have version 2.0.0? Install this one over it: 2.0.0 can no longer translate, see the [release notes](../../releases/latest).

## How to use it

### 1. Get an API key
Sign in to [platform.claude.com](https://platform.claude.com), create a key and add some credit. The API is pay-as-you-go and separate from a Claude subscription. Long books and image pages cost more: try a short file first and check the spending on that site.

### 2. Paste it in the app
At the bottom left, under **API Key Anthropic**. You do it only once: the app remembers it.

### 3. Open a file
- **Testo** (*Text*) for books, documents and CBZ: one file at a time.
- **Manga/Img** for image pages: you can select many together.

Drag the file onto the box or press **Sfoglia file…** (*Browse*).

### 4. Choose the languages and translate
Pick the original language (or leave the automatic detection), the target language, and press **Traduci →**.

### 5. Save
Use **TXT**, **PDF** or **CBZ** at the top right, or copy the text.

<div align="center">
<img src="docs/screenshots/start.jpg" width="700" alt="The app at first start">
</div>

## Good to know

- **Formatting is not kept.** You get the translated text, not the original layout, fonts or pictures. The balloons on manga pages are not redrawn.
- **PDF export only supports Western European characters.** For Japanese, Chinese, Korean, Russian, Arabic, Greek and other alphabets export to **TXT** or **CBZ**: in the PDF they would come out wrong.
- **Scanned PDFs have no text to read.** Turn the pages into images and use *Manga/Img*.
- Subtitles are translated as text: check the timings before using the file.
- In the CBZ, a very long translation beside a page can be cut at the bottom; the TXT is always complete.

## If something goes wrong

| Problem | What to do |
|---|---|
| *Inserisci la tua API Key* | Paste your key at the bottom left. |
| *invalid x-api-key* | The key is wrong or was revoked: create a new one. |
| A message about credit or rate limits | Add credit, or wait a minute and try again. |
| *Nessun testo trovato* | The file has no readable text, probably a scan: use the image mode. |
| The translation stops halfway | If a block fails the whole translation stops. Try again with a smaller block size. |

## Privacy

The text or images you translate go from your PC straight to Anthropic, and nowhere else. The key is kept in the app's local storage, not encrypted, in `%APPDATA%\nobutraslator`: anyone who can use your Windows account could read it.

Translate only works you have the right to use.

## Running from source

You need [Node.js](https://nodejs.org/) 18 or later.

```bash
npm install
npm start          # run it
npm run build      # installer in dist/ (or double-click BUILD_WINDOWS.bat)
```

| File | What it does |
|---|---|
| `main.js` | window, menus, text extraction from each format, open and save dialogs |
| `preload.js` | the bridge between the window and the system |
| `src/index.html` | interface, calls to Claude, export |
| `src/libs/` | jsPDF and JSZip |

The model is `claude-sonnet-5-5`; to change it, look for that name in `src/index.html`.

## Credits

[pdf-parse](https://www.npmjs.com/package/pdf-parse), [mammoth](https://github.com/mwilliamson/mammoth.js), [epub2](https://www.npmjs.com/package/epub2), [JSZip](https://stuk.github.io/jszip/), [jsPDF](https://github.com/parallax/jsPDF). Independent project, not affiliated with Anthropic.

---

<div align="center">
<sub>© 2026 Nobuscimmia. All rights reserved.</sub>
</div>
