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

## Com'è organizzato

Il sito ha un solo percorso, il corso, fatto di otto lezioni. Ogni lezione segue gli stessi cinque
passi: video, idea, attività con carta e penna, parte al computer da eseguire nella pagina, domande.
La pagina «I notebook» spiega Colab e Jupyter ed elenca tutti i notebook per argomento.

## Dove si cambiano le cose

- Le lezioni stanno in `src/content/lezioni/*.md`.
- I cinque passi di una lezione e l'elenco dei libri stanno in `src/data/libri.ts`.
- L'indice di tutti i notebook, con i titoli, sta in `src/data/corso.ts`.
- Colori, caratteri e spaziature stanno in `src/styles/global.css`.
- Il nome del sito e il repository collegato stanno in `src/lib/site.ts`.
- La home sta in `src/pages/index.astro`, l'indice del corso in `src/pages/corso/index.astro`.

## Aggiungere una lezione

Crea un file in `src/content/lezioni/`, per esempio `09-titolo-della-lezione.md`.
Il numero iniziale serve solo a tenere in ordine i file: l'indirizzo della pagina sarà
`/corso/titolo-della-lezione/`.

In testa al file vanno i dati della lezione:

```yaml
---
numero: 9
titolo: "Titolo della lezione"
sommario: "Una frase che dice di che cosa parla."
durataVideo: 3
video: "video/09-titolo.mp4"
nelVideo:
  - "Prima scena del video."
  - "Seconda scena."
parole:
  - termine: "Parola"
    significato: "Che cosa vuol dire, in una riga."
domande:
  - "Una domanda aperta?"
pratica:
  - "1_python_base/2_lists.ipynb"
oltre:
  - "1_python_base/3_tuples.ipynb"
libri:
  - libro: "pythonlearn"
    dove: "Capitolo 8, «Elenchi»"
---
```

Sotto, il testo in Markdown, con tre sezioni in quest'ordine: `## L'idea`, `## Prova tu`, `## Al computer`.
La sezione «Al computer» spiega l'idea della lezione con piccoli esempi di Python, uno per sottotitolo
(`###`). Dopo ogni esempio, un blocco `text` riporta quello che il programma scrive: va verificato
eseguendo il codice. La sezione si chiude con le «Parole che ritroverai a informatica». La pagina aggiunge
da sola, subito sotto, l'elenco dei notebook.

### Le celle eseguibili

Ogni blocco ` ```python ` della lezione diventa una cella con i tasti «Esegui» e «Modifica»: il codice
gira nel browser con [Pyodide](https://pyodide.org) 0.27.7 (`src/components/Laboratorio.astro`,
`public/laboratorio-worker.js`). Il nucleo di Pyodide è copiato in `public/pyodide/0.27.7/`, con licenza,
provenienza e impronte SHA-256 nel README della cartella. Se la copia locale non si carica, il worker usa
jsDelivr. I pacchetti come pandas arrivano sempre da jsDelivr. Regole per chi scrive una lezione:

- Le celle di una pagina condividono le variabili e vengono eseguite in ordine, come in un notebook.
- Il blocco ` ```text ` che segue una cella è l'uscita attesa: viene sostituito da quella vera.
- Niente file, niente rete, niente `input()`. Librerie: quella standard, più numpy, pandas, matplotlib
  e scikit-learn, che Pyodide scarica quando incontra l'`import`.
- Una cella che disegna con matplotlib termina con `plt.show()` e non ha il blocco `text`.
- Un blocco ` ```py ` è codice solo da leggere (per esempio una chiamata che richiede una chiave API).
- Un invito a sperimentare si scrive come citazione: `> **Prova tu.** …`.
- Un blocco con l'attributo `data-verifica` controlla il risultato dopo l'esecuzione. Lo usano i sedici
  esercizi di `src/data/python-umanistico.ts`, dove è spiegato come scrivere la regola.

- `pratica` sono i notebook da eseguire, `oltre` quelli facoltativi. Devono essere presenti in
  `src/data/corso.ts`. Un notebook sta al massimo in una lezione; quelli più avanzati non stanno in
  nessuna e si trovano solo nell'elenco completo della pagina «I notebook».
- `libri` usa le sigle definite in `src/data/libri.ts`. I libri sono solo citati come letture consigliate:
  il testo delle lezioni va scritto da capo, senza riportarne passi.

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
nella pagina `src/pages/corso/index.astro`.

## Creare un video animato

I video delle lezioni sono animazioni senza voce, con il testo a schermo, scritte in HTML e CSS
nella cartella `video/`. Ogni video è una pagina (`video/01-dato.html`) che usa lo stile comune
`video/stile.css`, con gli stessi colori e caratteri del sito.

Una pagina è fatta di scene, e ogni elemento dichiara il secondo in cui entra:

```html
<section class="scena" style="--da: 7s; --a: 35s">
  <p class="frase e" style="--t: 8.4s">Entra al secondo 8,4 e resta fino alla fine della scena.</p>
  <p class="frase lampo" style="--t: 22s; --f: 28s">Entra al secondo 22 ed esce al 28.</p>
</section>
```

La durata totale, in secondi, va scritta due volte sul contenitore: `data-durata="134"` e `--durata: 134s`.
Una frase deve restare a schermo almeno quattro o cinque secondi: in classe si legge insieme.

Per vedere l'anteprima apri la pagina nel browser: spazio mette in pausa, le frecce saltano di 5 secondi,
`?t=60` parte dal secondo 60. Per esportare servono Google Chrome e `ffmpeg`:

```bash
cd video
npm install
node rendi.mjs 01-dato --foto 5,30,60   # fotogrammi di controllo in video/prove/
./foglio.sh 01-dato 5,30,60              # gli stessi fotogrammi riuniti in una sola immagine
node rendi.mjs 01-dato                  # crea public/video/01-dato.mp4
```

L'MP4 esportato va salvato nel repository insieme alla pagina che lo genera. Poi collega il video alla
lezione come descritto sopra.

## Aggiungere un notebook al corso tecnico

Aggiungi una riga nel gruppo giusto di `src/data/corso.ts`:

```ts
{ titolo: 'Titolo della lezione', file: '1_python_base/nome_file.ipynb' },
```

I link «Leggi» (GitHub) e «Esegui in Colab» vengono creati da soli.
