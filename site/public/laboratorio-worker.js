/* Python nel browser: esegue le celle delle lezioni dentro un worker, così la pagina non si blocca. */

// Pyodide è copiato nel sito, in pyodide/<versione>/ accanto a questo file (vedi il README della cartella).
// L'indirizzo si calcola a partire dal worker, quindi rispetta la sottocartella di GitHub Pages.
// Se la copia locale non si carica, il worker prova il CDN.
const VERSIONE = '0.27.7';
const LOCALE = new URL(`pyodide/${VERSIONE}/`, self.location.href).href;
const CDN = `https://cdn.jsdelivr.net/pyodide/v${VERSIONE}/full/`;

const FIGURE = `
import sys as _sys, json as _json
_figure = []
if 'matplotlib.pyplot' in _sys.modules:
    import io as _io, base64 as _b64
    import matplotlib.pyplot as _plt
    for _n in _plt.get_fignums():
        _buf = _io.BytesIO()
        _plt.figure(_n).savefig(_buf, format='png', dpi=110, bbox_inches='tight')
        _figure.append(_b64.b64encode(_buf.getvalue()).decode())
    _plt.close('all')
_json.dumps(_figure)
`;

// Il controllo delle soluzioni vive in un modulo a parte, così non aggiunge nomi alla sessione dello studente.
const VERIFICA = `
import re as _re

def norm(testo):
    return " ".join(str(testo).split()).lower()

def numeri(testo):
    return [float(n) for n in _re.findall(r"-?\\d+(?:[.,]\\d+)?", str(testo).replace(",", "."))]

def vicino(a, b, tolleranza=0.01):
    return abs(a - b) <= tolleranza

def giusto(testo):
    return ("giusto", testo)

def plausibile(testo):
    return ("plausibile", "Risposta plausibile, confrontala con il compagno. " + testo)

def suggerimento(testo):
    return ("suggerimento", testo)

def partenza(testo="Premi «Modifica» e prova la consegna «Ora tocca a te»."):
    return ("partenza", "Questo è il risultato del codice di partenza. " + testo)

def verifica(regola, uscita, codice, originale, g):
    ambiente = {
        "g": {k: v for k, v in dict(g).items() if not k.startswith("__")},
        "uscita": uscita,
        "righe": [r.strip() for r in uscita.splitlines() if r.strip()],
        "codice": codice,
        "invariato": norm(codice) == norm(originale),
        "norm": norm, "numeri": numeri, "vicino": vicino, "re": _re,
        "giusto": giusto, "plausibile": plausibile,
        "suggerimento": suggerimento, "partenza": partenza,
    }
    try:
        exec(regola, ambiente)
        esito = ambiente.get("esito")
    except Exception:
        esito = None
    if not esito:
        esito = suggerimento(
            "Non riesco a controllare il risultato: forse hai cambiato il nome di una variabile. "
            "Confronta il tuo codice con quello di partenza."
        )
    return list(esito)
`;

// I pacchetti (pandas, matplotlib…) non sono copiati nel sito: il file dei pacchetti locale
// viene riscritto in memoria perché ogni pacchetto punti al CDN.
const pacchettiDalCdn = async () => {
  const risposta = await fetch(LOCALE + 'pyodide-lock.json');
  if (!risposta.ok) throw new Error(`pyodide-lock.json: ${risposta.status}`);
  const lock = await risposta.json();
  for (const pacchetto of Object.values(lock.packages)) pacchetto.file_name = CDN + pacchetto.file_name;
  return URL.createObjectURL(new Blob([JSON.stringify(lock)], { type: 'application/json' }));
};

const carica = async () => {
  try {
    importScripts(LOCALE + 'pyodide.js');
    return await loadPyodide({ indexURL: LOCALE, lockFileURL: await pacchettiDalCdn() });
  } catch (errore) {
    console.warn('Copia locale di Python non disponibile, provo il CDN.', errore);
    self.postMessage({ tipo: 'stato', testo: 'Provo un’altra strada per accendere Python…' });
    importScripts(CDN + 'pyodide.js');
    return await loadPyodide({ indexURL: CDN });
  }
};

const pronto = (async () => {
  self.postMessage({ tipo: 'stato', testo: 'Accendo Python: la prima volta servono alcuni secondi…' });
  let py;
  try {
    py = await carica();
  } catch (errore) {
    console.error(errore);
    throw new Error('Non riesco a caricare Python. Controlla la connessione e ricarica la pagina.');
  }
  py.runPython("import os, warnings\nos.environ['MPLBACKEND'] = 'AGG'\nwarnings.filterwarnings('ignore')");
  py.runPython(
    `import sys as _sys, types as _types\n_m = _types.ModuleType('_corso_verifica')\nexec(${JSON.stringify(VERIFICA)}, _m.__dict__)\n_sys.modules['_corso_verifica'] = _m\ndel _sys, _types, _m`,
  );
  return py;
})();

self.onmessage = async (evento) => {
  const { id, codice, verifica } = evento.data;
  let uscita = '';
  const scrivi = (testo) => {
    uscita += testo + '\n';
    self.postMessage({ tipo: 'testo', id, testo: testo + '\n' });
  };
  try {
    const py = await pronto;
    py.setStdout({ batched: scrivi });
    py.setStderr({ batched: scrivi });
    if (/^\s*(import|from)\s/m.test(codice)) {
      self.postMessage({ tipo: 'stato', testo: 'Preparo le librerie…' });
      const mancanti = [];
      await py.loadPackagesFromImports(codice, { messageCallback: () => {}, errorCallback: (m) => mancanti.push(m) });
      if (mancanti.length) {
        console.warn(mancanti.join('\n'));
        throw new Error(
          'Non riesco a scaricare le librerie di questa cella. Arrivano da cdn.jsdelivr.net: se la rete della scuola blocca quel sito, chiedi di autorizzarlo.',
        );
      }
    }
    self.postMessage({ tipo: 'stato', testo: 'Eseguo…' });
    const valore = await py.runPythonAsync(codice);
    if (valore !== undefined && valore !== null) {
      let html = null;
      if (valore && typeof valore === 'object' && '_repr_html_' in valore) {
        try { html = valore._repr_html_(); } catch (_) { html = null; }
      }
      if (html) self.postMessage({ tipo: 'tabella', id, html });
      else {
        const repr = py.globals.get('repr');
        scrivi(repr(valore));
        repr.destroy();
      }
      if (valore && valore.destroy) valore.destroy();
    }
    for (const dati of JSON.parse(py.runPython(FIGURE))) self.postMessage({ tipo: 'figura', id, dati });
    if (verifica) {
      const controlla = py.pyimport('_corso_verifica').verifica;
      const esito = controlla(verifica.regola, uscita, codice, verifica.originale, py.globals);
      const [tipo, testo] = esito.toJs();
      esito.destroy();
      controlla.destroy();
      self.postMessage({ tipo: 'verifica', id, esito: tipo, testo });
    }
  } catch (errore) {
    self.postMessage({ tipo: 'errore', id, testo: String((errore && errore.message) || errore) });
  }
  self.postMessage({ tipo: 'fine', id });
};
