/* Python nel browser: esegue le celle delle lezioni dentro un worker, così la pagina non si blocca. */
importScripts('https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js');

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

const pronto = (async () => {
  self.postMessage({ tipo: 'stato', testo: 'Accendo Python: la prima volta servono alcuni secondi…' });
  const py = await loadPyodide();
  py.runPython("import os, warnings\nos.environ['MPLBACKEND'] = 'AGG'\nwarnings.filterwarnings('ignore')");
  return py;
})();

self.onmessage = async (evento) => {
  const { id, codice } = evento.data;
  const scrivi = (testo) => self.postMessage({ tipo: 'testo', id, testo: testo + '\n' });
  try {
    const py = await pronto;
    py.setStdout({ batched: scrivi });
    py.setStderr({ batched: scrivi });
    if (/^\s*(import|from)\s/m.test(codice)) {
      self.postMessage({ tipo: 'stato', testo: 'Preparo le librerie…' });
      await py.loadPackagesFromImports(codice, { messageCallback: () => {}, errorCallback: () => {} });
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
  } catch (errore) {
    self.postMessage({ tipo: 'errore', id, testo: String((errore && errore.message) || errore) });
  }
  self.postMessage({ tipo: 'fine', id });
};
