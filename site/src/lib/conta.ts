export interface Conteggio {
  parole: string[];
  diverse: number;
  lettere: number;
  letteraPiuUsata: string;
  parolaPiuLunga: string;
}

/** Divide un testo in parole e ne ricava alcuni numeri. Usata dal contaparole della home. */
export function conta(testo: string): Conteggio {
  const parole = testo.match(/\p{L}+/gu) ?? [];
  const minuscole = parole.map((p) => p.toLocaleLowerCase('it'));
  const frequenze = new Map<string, number>();
  for (const lettera of minuscole.join('')) {
    frequenze.set(lettera, (frequenze.get(lettera) ?? 0) + 1);
  }
  let letteraPiuUsata = '';
  let massimo = 0;
  for (const [lettera, quante] of frequenze) {
    if (quante > massimo) {
      massimo = quante;
      letteraPiuUsata = lettera;
    }
  }
  let parolaPiuLunga = '';
  for (const parola of parole) {
    if ([...parola].length > [...parolaPiuLunga].length) parolaPiuLunga = parola;
  }
  return {
    parole,
    diverse: new Set(minuscole).size,
    lettere: minuscole.join('').length,
    letteraPiuUsata,
    parolaPiuLunga,
  };
}

export const VERSI_INIZIALI =
  'Nel mezzo del cammin di nostra vita\nmi ritrovai per una selva oscura,\nché la diritta via era smarrita.';
