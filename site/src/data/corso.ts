// Indice del percorso tecnico. Ogni lezione punta a un notebook del repository.
// Per aggiungere una lezione basta una riga qui: il sito crea da solo i link a GitHub e Colab.

export interface Lezione {
  titolo: string;
  file: string;
}

export interface Gruppo {
  nome: string;
  lezioni: Lezione[];
}

export interface Modulo {
  id: string;
  nome: string;
  sommario: string;
  avviso?: string;
  gruppi: Gruppo[];
}

export const MODULI: Modulo[] = [
  {
    id: 'python',
    nome: 'Python di base',
    sommario: 'Il linguaggio, dalle stringhe ai DataFrame: tipi, funzioni, file, testi e dati.',
    gruppi: [
      {
        nome: 'Tipi e strutture',
        lezioni: [
          { titolo: 'Stringhe', file: '1_python_base/1_string_operations.ipynb' },
          { titolo: 'Liste', file: '1_python_base/2_lists.ipynb' },
          { titolo: 'Tuple', file: '1_python_base/3_tuples.ipynb' },
          { titolo: 'Set', file: '1_python_base/4_sets.ipynb' },
          { titolo: 'Dizionari', file: '1_python_base/5_dictionaries.ipynb' },
          { titolo: 'Contatori', file: '1_python_base/6_counters.ipynb' },
        ],
      },
      {
        nome: 'Funzioni e classi',
        lezioni: [
          { titolo: 'Definire una funzione', file: '1_python_base/0b_function.ipynb' },
          { titolo: 'Gestione delle eccezioni', file: '1_python_base/0a_eccezioni.ipynb' },
          { titolo: 'Classi ed ereditarietà', file: '1_python_base/7a_classi.ipynb' },
          {
            titolo: 'Variabili e funzioni con più tipi',
            file: '1_python_base/7b_variabili_funzioni_multi_tipi.ipynb',
          },
          { titolo: 'Funzioni asincrone', file: '1_python_base/0c_funzioni_asincrone.ipynb' },
        ],
      },
      {
        nome: 'File e formati',
        lezioni: [
          { titolo: 'Manipolazione dei file', file: '1_python_base/7c_file_handling.ipynb' },
          { titolo: 'File JSON', file: '1_python_base/12_json.ipynb' },
          { titolo: 'File CSV', file: '1_python_base/16a_gestione_csv.ipynb' },
        ],
      },
      {
        nome: 'Testi e web',
        lezioni: [
          { titolo: 'Espressioni regolari', file: '1_python_base/9_regex.ipynb' },
          { titolo: 'URL e download di pagine web', file: '1_python_base/8_web_scraping.ipynb' },
          {
            titolo: 'Tecniche di web scraping',
            file: '1_python_base/10_web_scraping_techniques.ipynb',
          },
          {
            titolo: 'Testi in linguaggio naturale con NLTK',
            file: '1_python_base/13_nltk_corpus.ipynb',
          },
        ],
      },
      {
        nome: 'Dati e database',
        lezioni: [
          { titolo: 'Database PostgreSQL', file: '1_python_base/14_postgres.ipynb' },
          { titolo: 'Introduzione a NumPy', file: '1_python_base/15_numpy.ipynb' },
          { titolo: 'Introduzione a pandas', file: '1_python_base/16_pandas.ipynb' },
        ],
      },
    ],
  },
  {
    id: 'data-science',
    nome: 'Data science',
    sommario: 'Grafici, statistica, modelli che imparano dai dati e analisi di reti.',
    gruppi: [
      {
        nome: 'Grafici e statistica',
        lezioni: [
          { titolo: 'Grafici con Matplotlib', file: '3_data_science/4_matplotlib_pyplot.ipynb' },
          { titolo: 'Grafici con Matplotlib e pandas', file: '3_data_science/5_matplotlib_pandas.ipynb' },
          { titolo: 'Probabilità e statistica', file: '3_data_science/6_probabilità_statistica.ipynb' },
        ],
      },
      {
        nome: 'Machine learning',
        lezioni: [
          { titolo: 'Concetti e tecniche fondamentali', file: '3_data_science/7_machine_learning.ipynb' },
          { titolo: 'Regressione lineare (OLS)', file: '3_data_science/8_ml_regressione_ols.ipynb' },
          { titolo: 'Regressione Ridge', file: '3_data_science/9_ml_regressione_ridge.ipynb' },
          { titolo: 'Regressione logistica', file: '3_data_science/10_regressione_logistica.ipynb' },
          { titolo: 'Clustering k-means', file: '3_data_science/11_kmeans_clustering.ipynb' },
        ],
      },
      {
        nome: 'Grafi e reti',
        lezioni: [
          { titolo: 'Analisi di reti con i grafi', file: '3_data_science/1_analisi_grafi.ipynb' },
          {
            titolo: 'Il grafo dei confini tra paesi',
            file: '3_data_science/2_grafo_paesi_wikipedia.ipynb',
          },
          {
            titolo: 'Il problema del commesso viaggiatore',
            file: '3_data_science/3_tsp_problem_complete.ipynb',
          },
        ],
      },
    ],
  },
  {
    id: 'ai',
    nome: 'Intelligenza artificiale',
    sommario: 'Usare un modello linguistico da codice: testo, immagini, embedding, strumenti, agenti.',
    avviso:
      'I notebook di questo modulo usano le API di Claude e richiedono una chiave API a pagamento. Fanno eccezione i due sugli embedding, che non richiedono chiavi, e quello sull’audio, che usa ancora le API OpenAI.',
    gruppi: [
      {
        nome: 'Primi passi con le API',
        lezioni: [
          { titolo: 'Creare una chiave API', file: '2_ai/0_claude_apikey_create.ipynb' },
          { titolo: 'La prima chiamata', file: '2_ai/1_claude_apikey_start.ipynb' },
          { titolo: 'Generare testo', file: '2_ai/3_generate_text.ipynb' },
        ],
      },
      {
        nome: 'Oltre il testo',
        lezioni: [
          { titolo: 'Analizzare le immagini', file: '2_ai/4_image.ipynb' },
          { titolo: 'Audio in ingresso e in uscita (API OpenAI)', file: '2_ai/5_audio.ipynb' },
          { titolo: 'Vettori di embedding', file: '2_ai/2_embedded.ipynb' },
          { titolo: 'Cercare per significato', file: '2_ai/6_embedding.ipynb' },
        ],
      },
      {
        nome: 'Strumenti e agenti',
        lezioni: [
          { titolo: 'Function calling', file: '2_ai/7_function_calling.ipynb' },
          { titolo: 'Un agente con Claude', file: '2_ai/agents/1_start.ipynb' },
        ],
      },
    ],
  },
];

export const contaLezioni = (modulo: Modulo) =>
  modulo.gruppi.reduce((totale, gruppo) => totale + gruppo.lezioni.length, 0);

export const trovaLezione = (file: string) => {
  for (const modulo of MODULI) {
    for (const gruppo of modulo.gruppi) {
      const lezione = gruppo.lezioni.find((l) => l.file === file);
      if (lezione) return { modulo, lezione };
    }
  }
  return undefined;
};
