# Nobutraslator 🌍
**Traduttore PDF, libri e manga con AI — by Nobu**

## Come creare il .exe

### Requisiti
- **Node.js** (v18+): https://nodejs.org
- **API Key Anthropic**: https://console.anthropic.com

### Build (Windows)
1. Scarica/copia questa cartella sul tuo PC
2. Fai doppio clic su **BUILD_WINDOWS.bat**
3. Attendi il completamento (scarica Electron ~150MB la prima volta)
4. Trovi il file `.exe` nella cartella `dist/`

### Oppure manualmente
```
npm install
npm run build
```

## Funzionalità
- 📄 **PDF / Libri** — traduzione a blocchi, nessun limite di dimensione
- 🖼️ **Manga / Immagini** — AI Vision legge le nuvolette
- 🌍 **35 lingue** disponibili
- ⬇️ **Export** TXT, PDF e CBZ
- 🔑 **API Key** salvata localmente

## API Key
L'app usa l'API di Anthropic (Claude).  
Ottieni la tua API Key su: https://console.anthropic.com  
La key viene salvata localmente sul tuo PC.
