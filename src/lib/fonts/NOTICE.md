# Bundled fonts

Three typefaces are self-hosted in this repository so the site has no third-party
runtime dependency (no CDN request, no external tracking, nothing to break if a
font host changes). Each is licensed under the SIL Open Font License, Version 1.1,
the full text of which is in `OFL.txt` in this directory.

| File | Family | Copyright |
|---|---|---|
| `archivo-variable-latin.woff2` | Archivo (variable: width + weight) | Copyright 2019 The Archivo Project Authors (https://github.com/Omnibus-Type/Archivo) |
| `source-serif-4-variable-latin.woff2` | Source Serif 4 (variable: optical size + weight) | Copyright 2014–2023 Adobe (http://www.adobe.com/), with Reserved Font Name 'Source' |
| `ibm-plex-mono-500-latin.woff2` | IBM Plex Mono, weight 500 | Copyright 2017 IBM Corp. with Reserved Font Name "Plex" |

All three files are the Latin subset as distributed by Google Fonts. Text outside
the Latin range falls back to the system stacks declared in `src/app.css`.
