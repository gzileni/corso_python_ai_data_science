// Le lezioni del corso sono file Markdown in src/content/lezioni.
// Il nome del file diventa l'indirizzo della pagina: 01-che-cos-e-un-dato.md -> /corso/che-cos-e-un-dato/

export interface Parola {
  termine: string;
  significato: string;
}

export interface DatiLezione {
  numero: number;
  titolo: string;
  sommario: string;
  /** Durata prevista del video, in minuti. */
  durataVideo: number;
  /** Percorso del video dentro public/, per esempio "video/01-dato.mp4". Vuoto finché il video non c'è. */
  video?: string;
  /** Oppure l'indirizzo "embed" di un video ospitato altrove. */
  videoEmbed?: string;
  nelVideo: string[];
  parole: Parola[];
  domande: string[];
  /** Notebook da eseguire nella parte «Al computer» della lezione. */
  pratica: string[];
  /** Notebook facoltativi, per chi vuole andare oltre. */
  oltre?: string[];
  /** Avvertenza mostrata sopra i notebook, per esempio se serve una chiave a pagamento. */
  avvisoPratica?: string;
  /** Libri consigliati per approfondire, con il capitolo: le sigle sono in src/data/libri.ts. */
  libri?: { libro: string; dove: string }[];
}

export interface Lezione {
  slug: string;
  /** Il testo Markdown della lezione, così com'è scritto: serve per trovare le librerie usate. */
  testo: string;
  dati: DatiLezione;
  Content: any;
}

const moduli = import.meta.glob<{ frontmatter: DatiLezione; Content: any }>(
  '../content/lezioni/*.md',
  { eager: true },
);

const testi = import.meta.glob<string>('../content/lezioni/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

/** Apostrofo tipografico nei testi dell'intestazione, come fa già Markdown nel corpo della lezione. */
function tipografia<T>(valore: T): T {
  if (typeof valore === 'string') {
    return valore.replace(/(?<=\p{L})'(?=\p{L})/gu, '’') as T;
  }
  if (Array.isArray(valore)) return valore.map(tipografia) as T;
  if (valore && typeof valore === 'object') {
    return Object.fromEntries(
      Object.entries(valore).map(([chiave, v]) =>
        ['video', 'videoEmbed', 'approfondimenti'].includes(chiave) ? [chiave, v] : [chiave, tipografia(v)],
      ),
    ) as T;
  }
  return valore;
}

export const LEZIONI: Lezione[] = Object.entries(moduli)
  .map(([percorso, modulo]) => ({
    slug: percorso
      .split('/')
      .pop()!
      .replace(/\.md$/, '')
      .replace(/^\d+-/, ''),
    dati: tipografia(modulo.frontmatter),
    Content: modulo.Content,
    testo: testi[percorso] ?? '',
  }))
  .sort((a, b) => a.dati.numero - b.dati.numero);
