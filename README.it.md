<div align="center">

<img src="assets/icon.png" width="110" alt="Icona di Nobutraslator">

# Nobutraslator

**Traduci libri, documenti e pagine manga con Claude.**
Apri un file, scegli la lingua, salvi il risultato in TXT, PDF o CBZ.

[English](README.md) · **Italiano**

[**⬇ Scarica per Windows**](../../releases/latest) · [Come si usa](#come-si-usa) · [La API Key](#1-procurati-una-api-key)

![Versione](https://img.shields.io/badge/versione-2.0.1-7c6ff7)
![Electron](https://img.shields.io/badge/Electron-28-47848F?logo=electron&logoColor=white)
![Piattaforma](https://img.shields.io/badge/piattaforma-Windows%2010%2F11-444)
![AI](https://img.shields.io/badge/AI-Claude-D97757)

<img src="docs/screenshots/book.jpg" width="860" alt="Un PDF inglese tradotto in italiano (testo di esempio)">

</div>

---

## Cos'è

Nobutraslator legge un libro o un documento intero, lo divide in blocchi, fa tradurre ogni blocco a Claude e rimette insieme il risultato. Per manga e fumetti invia l'**immagine** di ogni pagina: l'AI legge nuvolette, narrazione ed effetti sonori e scrive la traduzione.

Funziona con la **tua API Key di Anthropic**: nessun abbonamento a quest'app e nessun server in mezzo.

## Cosa sa fare

| | |
|---|---|
| 📕 **Documenti e libri** | PDF, EPUB, DOCX, TXT, Markdown, HTML, e i sottotitoli SRT, ASS e VTT letti come semplice testo. |
| 🖼️ **Manga e fumetti** | Pagine JPG, PNG e WebP, anche tante insieme, oppure un CBZ/ZIP intero. |
| 🌍 **34 lingue** | Con il riconoscimento automatico della lingua originale. |
| 📏 **Blocchi a scelta** | Da 800 a 5000 parole: quelli piccoli fanno vedere prima l'avanzamento, quelli grandi danno più contesto all'AI. |
| ⏳ **Avanzamento** | Blocco in corso, tempo stimato e un pulsante per annullare. |
| 💾 **Esporta** | TXT, PDF e CBZ. Per le pagine a immagini il CBZ mostra la pagina originale con la traduzione accanto. |
| 🕘 **Cronologia** | Le ultime 8 traduzioni, finché non chiudi l'app. |

<div align="center">
<img src="docs/screenshots/manga.jpg" width="430" alt="Due pagine di fumetto tradotte (esempio)"> <img src="docs/screenshots/manga-export.jpg" width="430" alt="Pagina del CBZ esportato: originale a sinistra, traduzione a destra">
</div>

## Scaricare e installare

1. Scarica **`Nobutraslator-Setup-2.0.1.exe`** dalla pagina **[Releases](../../releases/latest)** e aprilo.
2. Non ha la firma digitale, quindi Windows può mostrare *«PC protetto da Windows»*: clicca **Ulteriori informazioni → Esegui comunque**.
3. Scegli **Solo per me** (non serve la password di amministratore), poi la cartella, e hai finito. Trovi l'icona sul desktop.

> Hai già la versione 2.0.0? Installa questa sopra: la 2.0.0 non riesce più a tradurre, vedi le [note della release](../../releases/latest).

## Come si usa

### 1. Procurati una API Key
Entra su [platform.claude.com](https://platform.claude.com), crea una chiave e aggiungi un po' di credito. L'API si paga a consumo ed è separata dall'abbonamento a Claude. Libri lunghi e pagine a immagini costano di più: prova prima con un file corto e controlla la spesa su quel sito.

### 2. Incollala nell'app
In basso a sinistra, sotto **API Key Anthropic**. Si fa una volta sola: l'app la ricorda.

### 3. Apri un file
- **Testo** per libri, documenti e CBZ: un file alla volta.
- **Manga/Img** per le pagine a immagini: puoi selezionarne tante insieme.

Trascina il file nel riquadro o premi **Sfoglia file…**.

### 4. Scegli le lingue e traduci
Indica la lingua originale (o lascia il riconoscimento automatico), quella di arrivo, e premi **Traduci →**.

### 5. Salva
Usa **TXT**, **PDF** o **CBZ** in alto a destra, oppure copia il testo.

<div align="center">
<img src="docs/screenshots/start.jpg" width="700" alt="L'app al primo avvio">
</div>

## Da sapere

- **L'impaginazione non resta.** Ottieni il testo tradotto, non la grafica, i caratteri o le figure dell'originale. Le nuvolette dei manga non vengono ridisegnate.
- **Il PDF esportato supporta solo i caratteri dell'Europa occidentale.** Per giapponese, cinese, coreano, russo, arabo, greco e altri alfabeti esporta in **TXT** o **CBZ**: nel PDF uscirebbero sbagliati.
- **I PDF scansionati non hanno testo da leggere.** Trasforma le pagine in immagini e usa *Manga/Img*.
- I sottotitoli vengono tradotti come testo: controlla i tempi prima di usare il file.
- Nel CBZ una traduzione molto lunga accanto alla pagina può essere tagliata in fondo; il TXT è sempre completo.

## Se qualcosa non va

| Problema | Cosa fare |
|---|---|
| *Inserisci la tua API Key* | Incolla la chiave in basso a sinistra. |
| *invalid x-api-key* | La chiave è sbagliata o è stata revocata: creane una nuova. |
| Un messaggio su credito o limiti | Aggiungi credito, oppure aspetta un minuto e riprova. |
| *Nessun testo trovato* | Il file non ha testo leggibile, probabilmente è una scansione: usa la modalità immagini. |
| La traduzione si ferma a metà | Se un blocco fallisce si ferma tutta la traduzione. Riprova con blocchi più piccoli. |

## Privacy

Il testo o le immagini che traduci vanno dal tuo PC direttamente ad Anthropic, e da nessun'altra parte. La chiave sta nella memoria locale dell'app, non cifrata, in `%APPDATA%\nobutraslator`: chi può usare il tuo account di Windows potrebbe leggerla.

Traduci solo opere che hai il diritto di usare.

## Avviare dal sorgente

Serve [Node.js](https://nodejs.org/) 18 o più recente.

```bash
npm install
npm start          # la avvia
npm run build      # installer in dist/ (o doppio clic su BUILD_WINDOWS.bat)
```

| File | Cosa fa |
|---|---|
| `main.js` | finestra, menu, estrazione del testo da ogni formato, apertura e salvataggio dei file |
| `preload.js` | il collegamento tra la finestra e il sistema |
| `src/index.html` | interfaccia, chiamate a Claude, esportazione |
| `src/libs/` | jsPDF e JSZip |

Il modello è `claude-sonnet-5-5`; per cambiarlo cerca quel nome in `src/index.html`.

## Crediti

[pdf-parse](https://www.npmjs.com/package/pdf-parse), [mammoth](https://github.com/mwilliamson/mammoth.js), [epub2](https://www.npmjs.com/package/epub2), [JSZip](https://stuk.github.io/jszip/), [jsPDF](https://github.com/parallax/jsPDF). Progetto indipendente, non affiliato ad Anthropic.

---

<div align="center">
<sub>© 2026 Nobuscimmia. Tutti i diritti riservati.</sub>
</div>
