# Antonio Mancini Archive

A scholarly static website dedicated to **Antonio Mancini (1852-1930)**, featuring his biography, works, technical innovations, and primary source archives.

## Project Structure

```text
website/
├── index.html           # Home & Overview
├── biography.html       # Chronological life story
├── works.html           # Gallery of major paintings
├── technique.html       # Analysis of the "graticola" method
├── archive.html         # Interactive primary source repository
├── bibliography.html    # Scholarly resources
├── css/style.css        # Main styles & Lightbox UI
├── js/archive.js        # Multi-image Lightbox & Language Switcher
└── documents/           # Archival transcriptions & images
```

## Key Features

- **Interactive Archive:** High-resolution documents with diplomatic transcriptions and academic translations.
- **Dual Language Support:** On-the-fly switching between English and Italian for all archival documents.
- **Technical Analysis:** In-depth study of Mancini's material experimentation.
- **Scholarly Credits:** All archival materials are credited to the **Rijksprentenkabinet, Rijksmuseum Amsterdam**.

## Deployment

As a static site, it can be deployed to any modern host:

1.  **GitHub Pages:** Push to repository; it will auto-detect the `CNAME` for `antoniomancini.com`.
2.  **Netlify:** Drag and drop the root folder or connect via GitHub for continuous deployment.
3.  **Local Testing:** Run `python3 -m http.server 8000` and visit `localhost:8000`.

## Design Standards

- **Typography:** Georgia serif for academic authority.
- **Palette:** Navy (`#2c3e50`), Saddle Brown (`#8b4513`), and Gold (`#c9a063`).

---
**Status:** Feature-complete. Archive supports multi-image viewing and contextual EN/IT language toggling.
