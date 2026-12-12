// Le lezioni del percorso "Per tutti" sono file Markdown in src/content/per-tutti.
// Il nome del file diventa l'indirizzo della pagina: 01-che-cos-e-un-dato.md -> /per-tutti/che-cos-e-un-dato/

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
  /** Notebook del percorso tecnico collegati a questa lezione. */
  approfondimenti?: string[];
}

export interface Lezione {
  slug: string;
  dati: DatiLezione;
  Content: any;
}

const moduli = import.meta.glob<{ frontmatter: DatiLezione; Content: any }>(
  '../content/per-tutti/*.md',
  { eager: true },
);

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
  }))
  .sort((a, b) => a.dati.numero - b.dati.numero);
