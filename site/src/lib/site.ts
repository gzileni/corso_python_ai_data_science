export const SITO = {
  nome: 'Python, dati e AI',
  descrizione:
    'Corso aperto per entrare nel mondo di Python, della data science e dell’intelligenza artificiale partendo da studi umanistici: otto lezioni con video, idea, attività e notebook.',
  autore: 'Giuseppe Zileni',
  repo: 'gzileni/corso_python_ai_data_science',
  ramo: 'main',
};

const radice = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Collegamento interno che rispetta la sottocartella di GitHub Pages. */
export function href(percorso = ''): string {
  const pulito = percorso.replace(/^\//, '');
  return `${radice}/${pulito}`;
}

const codifica = (percorso: string) => percorso.split('/').map(encodeURIComponent).join('/');

export const suGitHub = (percorso: string) =>
  `https://github.com/${SITO.repo}/blob/${SITO.ramo}/${codifica(percorso)}`;

export const suColab = (percorso: string) =>
  `https://colab.research.google.com/github/${SITO.repo}/blob/${SITO.ramo}/${codifica(percorso)}`;

export const repoUrl = `https://github.com/${SITO.repo}`;
