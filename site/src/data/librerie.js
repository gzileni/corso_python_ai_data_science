// Le librerie Python usate nelle lezioni, con il collegamento al sito ufficiale.
// `moduli` sono i nomi che compaiono dopo `import` o `from`; `nomi` quelli usati nel testo.
// Nel testo delle lezioni la prima citazione di una libreria è un collegamento scritto a mano in Markdown.

const DOC = 'https://docs.python.org/it/3/library/';

export const LIBRERIE = [
  {
    nome: 'pandas',
    moduli: ['pandas'],
    nomi: ['pandas'],
    url: 'https://pandas.pydata.org/',
    cosa: 'Per lavorare con le tabelle di dati: leggerle, filtrarle, riassumerle.',
  },
  {
    nome: 'NumPy',
    moduli: ['numpy'],
    nomi: ['numpy'],
    url: 'https://numpy.org/',
    cosa: 'Per fare calcoli veloci su grandi elenchi di numeri.',
  },
  {
    nome: 'Matplotlib',
    moduli: ['matplotlib'],
    nomi: ['matplotlib'],
    url: 'https://matplotlib.org/',
    cosa: 'Per disegnare grafici: barre, linee, punti.',
  },
  {
    nome: 'scikit-learn',
    moduli: ['sklearn'],
    nomi: ['scikit-learn'],
    url: 'https://scikit-learn.org/stable/',
    cosa: 'Per addestrare modelli di machine learning e misurarne gli errori.',
  },
  {
    nome: 'NLTK',
    moduli: ['nltk'],
    nomi: ['nltk'],
    url: 'https://www.nltk.org/',
    cosa: 'Per analizzare testi: dividerli in parole, togliere le parole vuote.',
  },
  {
    nome: 'anthropic',
    moduli: ['anthropic'],
    nomi: [],
    url: 'https://github.com/anthropics/anthropic-sdk-python',
    cosa: 'Per parlare con Claude da un programma Python. Richiede una chiave API.',
  },
  { nome: 'collections', moduli: ['collections'], nomi: [], standard: true, url: `${DOC}collections.html`, cosa: 'Contenitori già pronti, come il contatore Counter.' },
  { nome: 'itertools', moduli: ['itertools'], nomi: [], standard: true, url: `${DOC}itertools.html`, cosa: 'Per elencare combinazioni e ordinamenti possibili.' },
  { nome: 'math', moduli: ['math'], nomi: [], standard: true, url: `${DOC}math.html`, cosa: 'Le funzioni della matematica: radici, potenze, logaritmi.' },
  { nome: 'statistics', moduli: ['statistics'], nomi: [], standard: true, url: `${DOC}statistics.html`, cosa: 'Media, mediana e gli altri riassunti di un elenco di numeri.' },
  { nome: 'random', moduli: ['random'], nomi: [], standard: true, url: `${DOC}random.html`, cosa: 'Per tirare a sorte: numeri e scelte casuali.' },
  { nome: 're', moduli: ['re'], nomi: [], standard: true, url: `${DOC}re.html`, cosa: 'Per cercare in un testo una forma, non una parola precisa.' },
  { nome: 'io', moduli: ['io'], nomi: [], standard: true, url: `${DOC}io.html`, cosa: 'Per trattare un testo come se fosse un file.' },
];

/** Le librerie che una lezione importa nel codice o nomina nel testo, nell'ordine dell'elenco. */
export function librerieIn(testo) {
  const importati = new Set(
    [...testo.matchAll(/^\s*(?:import|from)\s+([A-Za-z_]\w*)/gm)].map((trovato) => trovato[1]),
  );
  const minuscolo = testo.toLowerCase();
  return LIBRERIE.filter(
    (libreria) =>
      libreria.moduli.some((modulo) => importati.has(modulo)) ||
      libreria.nomi.some((nome) => new RegExp(`(?<![\\w-])${nome}(?![\\w-])`).test(minuscolo)),
  );
}
