// Libri consigliati per approfondire. Le lezioni ne prendono spunto ma sono scritte da capo:
// qui si citano soltanto, con il collegamento al sito dell'autore quando il libro è distribuito liberamente.

export interface Libro {
  titolo: string;
  autore: string;
  /** Sito del libro: quello dell'autore se è distribuito liberamente, altrimenti la pagina dell'editore. */
  sito: string;
  lingua: string;
}

export const LIBRI: Record<string, Libro> = {
  pythonlearn: {
    titolo: 'Python per tutti',
    autore: 'Charles R. Severance',
    sito: 'https://www.py4e.com/book',
    lingua: 'in italiano',
  },
  thinkpython: {
    titolo: 'Think Python',
    autore: 'Allen Downey',
    sito: 'https://greenteapress.com/wp/think-python-2e/',
    lingua: 'in inglese',
  },
  'python-guide': {
    titolo: 'The Hitchhiker’s Guide to Python',
    autore: 'Kenneth Reitz',
    sito: 'https://docs.python-guide.org/',
    lingua: 'in inglese',
  },
  'ml-workshop': {
    titolo: 'The Machine Learning Workshop',
    autore: 'Hyatt Saleh',
    sito: 'https://github.com/PacktWorkshops/The-Machine-Learning-Workshop',
    lingua: 'in inglese',
  },
};

// Ogni lezione segue gli stessi cinque passi, in quest'ordine.
export const PASSI = [
  {
    id: 'video',
    nome: 'Il video',
    tempo: '3 minuti',
    cosa: 'Un’animazione senza voce fa vedere l’idea prima di spiegarla. Si può fermare in ogni momento.',
  },
  {
    id: 'lidea',
    nome: 'L’idea',
    tempo: '15 minuti',
    cosa: 'Una pagina da leggere, con esempi presi da quello che si studia già, e le parole da tenere.',
  },
  {
    id: 'prova-tu',
    nome: 'Prova tu',
    tempo: '20 minuti',
    cosa: 'Un’attività con carta e penna, da fare in classe o con un amico. Non serve nessun computer.',
  },
  {
    id: 'al-computer',
    nome: 'Al computer',
    tempo: '30 minuti',
    cosa: 'La stessa idea scritta in Python, da eseguire e modificare direttamente nella pagina: non serve installare niente né avere un account.',
  },
  {
    id: 'domande',
    nome: 'Domande',
    tempo: '15 minuti',
    cosa: 'Tre domande aperte, senza risposta giusta, per discutere di quello che si è visto.',
  },
];
