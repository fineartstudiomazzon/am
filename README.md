# Antonio Mancini Archive Website

A comprehensive, scholarly static HTML website dedicated to **Antonio Mancini (1852-1930)**, the Italian Verismo painter and technical innovator.

## Website Structure

```
website/
├── index.html           # Home page with introduction and overview
├── biography.html       # Detailed chronological biography
├── works.html           # Gallery of major works in museums
├── technique.html       # Technical innovations (graticola, materials)
├── archive.html         # NEW: Primary sources and scholarly correspondence
├── bibliography.html    # Scholarly resources and research
├── CNAME                # Custom domain configuration (antoniomancini.com)
├── README.md            # This file
├── css/
│   └── style.css        # Main stylesheet (including Lightbox styles)
├── documents/           # Archival transcriptions, analyses, and PNGs
├── images/              # Site assets and primary artwork images
└── js/
    └── archive.js       # Lightbox functionality for the Archive page
```

## Pages Overview

### 1. Home (index.html)
- Introduction and significance of Mancini's work.
- Key achievements timeline (1864-1929).

### 2. Biography (biography.html)
- Full chronological life story from birth to legacy.
- Deep dive into his friendship with John Singer Sargent and Dutch patronage.

### 3. Works (works.html)
- Curated gallery of paintings in major international museums.
- High-resolution images and provenance details.

### 4. Technique (technique.html)
- Technical breakdown of the *graticola* (grid) method.
- Analysis of material experimentation and impasto evolution.

### 5. Archive (archive.html) - *New Feature*
- **Primary Sources:** Diplomatic transcriptions and scholarly translations of key letters.
- **Mancini Network:** Correspondence involving Jozef Israëls, Thérèse Schwartze, and H.W. Mesdag.
- **Interactive Lightbox:** Clicking archival items opens an overlay with detailed analysis and transcriptions.
- **Credits:** All archival PNGs credited to the **Rijksmuseum, Amsterdam**.

### 6. Bibliography (bibliography.html)
- Comprehensive list of monographs, catalogs, and articles.

## How to Post / Deploy

Since this is a static site, it can be hosted on any modern web platform.

### Option 1: GitHub Pages (Recommended)
1. Push this repository to a GitHub account.
2. In the repository **Settings** → **Pages**:
   - Set the source to the `main` (or `master`) branch.
   - GitHub will detect the `CNAME` file and automatically configure `antoniomancini.com`.
   - Ensure "HTTPS" is enforced.

### Option 2: Netlify (Recommended for ease of use)

There are two main ways to deploy to Netlify:

#### Method A: Netlify Drop (Quickest)
1. Log in to your [Netlify Dashboard](https://app.netlify.com/).
2. Drag and drop the entire `website/` folder directly into the **"Drag and drop your site folder here"** area.
3. Your site will be live on a temporary URL (e.g., `random-name.netlify.app`).

#### Method B: GitHub Integration (Continuous Deployment)
1. Push your code to a GitHub repository.
2. On Netlify, click **"Add new site"** → **"Import an existing project"**.
3. Connect your GitHub account and select this repository.
4. Set the "Base directory" to `.` (the root) and leave the "Build command" empty.
5. Every time you push to GitHub, Netlify will automatically update the website.

#### Configuring the Custom Domain (antoniomancini.com)
1. In your Netlify site dashboard, go to **"Domain settings"** → **"Add custom domain"**.
2. Enter `antoniomancini.com`.
3. Netlify will detect the existing `CNAME` and provide DNS records (usually 4 Name Servers).
4. Go to your domain registrar (where you bought the domain) and update the **Name Servers** to the ones provided by Netlify.
5. **Wait for propagation:** It can take up to 24 hours for the new domain to point to Netlify.
6. Enable **IPv6** and **Automatic TLS (SSL)** in the Netlify settings to ensure the site is secure (HTTPS).

### Option 3: Traditional FTP/SFTP
1. Upload the entire contents of the `website/` folder to your web server's root directory (e.g., `public_html`).

## Local Development & Testing

### View Locally
Double-click `index.html` or use a local server:
```bash
python3 -m http.server 8000
```

### Lightbox Testing
The Archive page requires `js/archive.js` and `css/style.css` to be present. Ensure JavaScript is enabled in your browser to view the interactive analysis.

## Content & Design

- **Typography:** Georgia serif for an academic, authoritative feel.
- **Color Palette:**
  - Primary: `#2c3e50` (Dark Navy)
  - Secondary: `#8b4513` (Saddle Brown)
  - Accent: `#c9a063` (Gold)
- **Archive Credits:** Archival materials are sourced from the **Rijksprentenkabinet, Rijksmuseum Amsterdam**.

---
**Status:** Substantially complete. Archive feature implemented with interactive lightbox and academic translations. Ready for deployment to `antoniomancini.com`.
