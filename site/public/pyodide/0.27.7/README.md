# Pyodide 0.27.7, copia locale

Questa cartella contiene il minimo che serve per far girare Python nel browser senza scaricarlo da `cdn.jsdelivr.net`. Il worker `site/public/laboratorio-worker.js` la usa per prima. Passa al CDN solo se questi file non si caricano.

## Provenienza

- Pacchetto npm `pyodide@0.27.7`, scaricato con `npm pack pyodide@0.27.7` il 14 dicembre 2026.
- Integrità del pacchetto dichiarata dal registro npm e ricalcolata sul file scaricato:
  `sha512-RUSVJlhQdfWfgO9hVHCiXoG+nVZQRS5D9FzgpLJ/VcgGBLSAKoPL8kTiOikxbHQm1kRISeWUBdulEgO26qpSRA==`
- I cinque file sono copiati dal pacchetto senza modifiche. Gli stessi file scaricati da `https://cdn.jsdelivr.net/pyodide/v0.27.7/full/` hanno le stesse impronte SHA-256.
- `LICENSE` viene dal repository `pyodide/pyodide`, etichetta `0.27.7`.

## Impronte SHA-256

|File|Byte|SHA-256|
|---|---|---|
|`pyodide.js`|14913|`b4cb23a53aba19c221659b9fb40a2f18281d685691dc06647fb0afd0681baf98`|
|`pyodide.asm.js`|1255688|`6b4c90de5b7172873f04f21884d0e9d2274e305fe32116558fe3e4fbe3618d51`|
|`pyodide.asm.wasm`|10105545|`a50dd1843f805a0b7c45b61037ee0d7b26dfe85efe0e18ef95a34ad24e401f5f`|
|`python_stdlib.zip`|2360737|`16611534726e5d8ac2bd8f926410b2dcb8d6f49aa24913463533b457a2115c16`|
|`pyodide-lock.json`|112205|`9c45b916001a750f4102fc287494f3eab215909c7535c626a20db80fd6333e2c`|

Per controllare: `shasum -a 256 *` in questa cartella.

## Che cosa non c'è

I pacchetti come pandas, matplotlib e scikit-learn non sono copiati qui. Le otto lezioni li scaricano ancora da `cdn.jsdelivr.net`: il worker legge `pyodide-lock.json` da questa cartella e indica per ogni pacchetto l'indirizzo completo sul CDN. I sedici esercizi di *Python per chi ama le lettere* usano solo la libreria standard e funzionano anche con il CDN bloccato.

## Aggiornare

1. `npm pack pyodide@<versione>` e confronto dell'integrità con `npm view pyodide@<versione> dist.integrity`.
2. Copia dei cinque file in una cartella nuova `site/public/pyodide/<versione>/`, con `LICENSE` della stessa versione.
3. Aggiornamento di `VERSIONE` in `site/public/laboratorio-worker.js` e di questa tabella.
4. Rimozione della cartella della versione precedente.

## Licenza

Pyodide è distribuito con la Mozilla Public License 2.0, il cui testo è nel file `LICENSE`. Il codice sorgente è su https://github.com/pyodide/pyodide.
