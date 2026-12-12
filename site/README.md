# Il sito del corso

Sito statico costruito con [Astro](https://astro.build) e pubblicato su GitHub Pages.
I notebook restano nelle cartelle del repository: il sito li indicizza e li collega.

## Provarlo sul proprio computer

```bash
cd site
npm install
npm run dev
```

Il sito si apre su `http://localhost:4321/corso_python_ai_data_science/`.

## Pubblicarlo

1. Nel repository, apri **Settings → Pages** e in **Source** scegli **GitHub Actions**.
2. Ogni push su `main` che tocca la cartella `site/` ricostruisce e pubblica il sito
   (workflow in `.github/workflows/pages.yml`).

L'indirizzo sarà `https://gzileni.github.io/corso_python_ai_data_science/`.
Per un dominio personalizzato imposta `SITE_URL` e `SITE_BASE="/"` nel workflow,
oppure cambia i valori in `astro.config.mjs`.

## Dove si cambiano le cose

- Le lezioni del percorso «Per tutti» stanno in `src/content/per-tutti/*.md`.
- L'indice del corso tecnico sta in `src/data/corso.ts`.
- Colori, caratteri e spaziature stanno in `src/styles/global.css`.
- Il nome del sito e il repository collegato stanno in `src/lib/site.ts`.
- La home sta in `src/pages/index.astro`.

## Aggiungere una lezione «Per tutti»

Crea un file in `src/content/per-tutti/`, per esempio `09-titolo-della-lezione.md`.
Il numero iniziale serve solo a tenere in ordine i file: l'indirizzo della pagina sarà
`/per-tutti/titolo-della-lezione/`.

In testa al file vanno i dati della lezione:

```yaml
---
numero: 9
titolo: "Titolo della lezione"
sommario: "Una frase che dice di che cosa parla."
durataVideo: 3
nelVideo:
  - "Prima scena del video."
  - "Seconda scena."
  - "Terza scena."
parole:
  - termine: "Parola"
    significato: "Che cosa vuol dire, in una riga."
domande:
  - "Una domanda aperta per la classe?"
approfondimenti:
  - "1_python_base/2_lists.ipynb"
---
```

Sotto, il testo in Markdown. Le sezioni usate finora sono `## L'idea` e `## Prova tu`.
I percorsi in `approfondimenti` devono essere notebook presenti in `src/data/corso.ts`.

## Pubblicare un video

Finché una lezione non ha un video, la pagina mostra «Video in preparazione» e la scaletta.
Quando il video è pronto ci sono due modi.

**File nel repository.** Copia l'MP4 in `public/video/` e aggiungi una riga ai dati della lezione:

```yaml
video: "video/02-algoritmo.mp4"
```

GitHub rifiuta i file sopra i 100 MB e un sito Pages non dovrebbe superare 1 GB:
per video di due o tre minuti a 1080p conviene restare sotto i 30 MB l'uno.

**Video ospitato altrove.** Usa l'indirizzo «embed» del servizio:

```yaml
videoEmbed: "https://www.youtube-nocookie.com/embed/CODICE"
```

In questo caso la pagina carica contenuti da un altro sito: aggiorna la frase sulla privacy
nella pagina `src/pages/docenti.astro`.

## Aggiungere un notebook al corso tecnico

Aggiungi una riga nel gruppo giusto di `src/data/corso.ts`:

```ts
{ titolo: 'Titolo della lezione', file: '1_python_base/nome_file.ipynb' },
```

I link «Leggi» (GitHub) e «Esegui in Colab» vengono creati da soli.
