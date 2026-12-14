// I sedici esercizi di «Python per chi ama le lettere».
// La pagina degli esercizi e la pagina per i docenti leggono da qui, così la tabella
// esercizio → capitolo del libro resta una sola.
//
// `legame`:
//   'diretto'   il tema dell'esercizio compare nel capitolo indicato;
//   'collegato' il soggetto dell'esercizio non compare nel libro, ma il capitolo tratta lo stesso tema.
//
// `verifica` è codice Python eseguito dopo il programma dello studente, in uno spazio separato.
// Ha a disposizione: g (le variabili dello studente), uscita (ciò che il programma ha scritto),
// righe (le righe non vuote dell'uscita), invariato (True se il codice è quello di partenza),
// norm, numeri, vicino, re e le funzioni giusto, plausibile, suggerimento, partenza.
// Deve assegnare `esito`. Un suggerimento indica dove guardare, mai la soluzione.

export type Esercizio = {
  capitolo: number;
  titoloCapitolo: string;
  legame: 'diretto' | 'collegato';
  titolo: string;
  intro: string;
  codice: string;
  prova: string;
  minuti: number;
  verifica: string;
};

export const esercizi: Esercizio[] = [
  {
    capitolo: 11,
    titoloCapitolo: 'Il prezzo delle nostre informazioni',
    legame: 'diretto',
    titolo: 'Il censimento',
    intro: 'Il censore conta tre famiglie immaginarie. Prima di eseguire, prevedi il totale.',
    codice: 'adulti = 7\nbambini = 4\nprint(adulti + bambini)',
    prova: 'Aggiungi due persone. Chi resterebbe fuori da queste categorie?',
    minuti: 10,
    verifica: `n = numeri(righe[-1]) if righe else []
if invariato:
    esito = partenza()
elif not n:
    esito = suggerimento("Non trovo un numero nell'uscita. Fai stampare a print il totale delle persone.")
elif n[-1] == 13:
    esito = giusto("Il totale torna. Ora rispondi alla domanda: chi resterebbe fuori da queste categorie?")
elif n[-1] == 11:
    esito = suggerimento("Il totale è ancora quello di partenza. Le due persone in più devono entrare nel conto che stampi.")
else:
    esito = suggerimento("Il totale non è quello che ci si aspetta con due persone in più. Prevedilo a mano e controlla quali numeri hai cambiato.")`,
  },
  {
    capitolo: 3,
    titoloCapitolo: 'Una macchina può pensare?',
    legame: 'collegato',
    titolo: 'Euclide e le strisce di carta',
    intro: 'Due strisce misurano 18 e 12 cm. Cerchiamo la misura comune più grande. Il segno % dà il resto.',
    codice: 'a, b = 18, 12\nwhile b:\n    a, b = b, a % b\nprint(a)',
    prova: 'Prova 15 e 10. Disegna i tagli per verificare il risultato.',
    minuti: 15,
    verifica: `n = numeri(righe[-1]) if righe else []
if invariato:
    esito = partenza()
elif not n:
    esito = suggerimento("Non trovo un numero nell'uscita. Lascia la riga print(a) in fondo.")
elif n[-1] == 5:
    esito = giusto("Il risultato torna. Ora disegna i tagli sulle due strisce e controlla che non avanzi nulla.")
elif n[-1] in (15, 10):
    esito = suggerimento("Il risultato coincide con una delle due strisce. Controlla che il ciclo while sia rimasto: serve ripetere il passo finché b non vale zero.")
else:
    esito = suggerimento("La misura comune deve dividere 15 e anche 10 senza resto. Prova a dividere le due misure per il numero che hai ottenuto.")`,
  },
  {
    capitolo: 17,
    titoloCapitolo: 'Dove finisce la Gallia?',
    legame: 'diretto',
    titolo: 'Leggere una frase',
    intro: 'Una variabile dà un nome a un valore. Le virgolette delimitano il testo.',
    codice: 'luogo = "Gallia"\nprint("Il racconto comincia in", luogo)',
    prova: 'Cambia il luogo. Che cosa succede se togli le virgolette a Gallia?',
    minuti: 10,
    verifica: `luogo = g.get("luogo")
if invariato:
    esito = partenza()
elif not isinstance(luogo, str):
    esito = suggerimento("La variabile luogo dovrebbe contenere un testo. Scrivilo tra virgolette.")
elif not luogo.strip():
    esito = suggerimento("Il luogo è vuoto: scrivi un nome tra le virgolette.")
elif norm(luogo) == "gallia":
    esito = suggerimento("Il luogo è ancora Gallia. Scegline un altro e scrivilo tra le virgolette.")
elif not any("il racconto comincia in" in norm(r) for r in righe):
    esito = suggerimento("Il luogo è cambiato, ma la frase non compare nell'uscita. Controlla la riga con print.")
else:
    esito = plausibile("Ora prova a togliere le virgolette e leggi il messaggio di Python.")`,
  },
  {
    capitolo: 1,
    titoloCapitolo: 'La macchina che conosceva Dante',
    legame: 'diretto',
    titolo: 'Dante e le forme di amore',
    intro: 'Contiamo due forme in una lista didattica. lower uniforma le maiuscole, split separa le parole.',
    codice: 'parole = "Amor amore amor".lower().split()\nprint(parole.count("amore"))',
    prova: 'Somma le due forme. Come cambia il conteggio con una virgola?',
    minuti: 10,
    verifica: `n = numeri(righe[-1]) if righe else []
if invariato:
    esito = partenza()
elif not n:
    esito = suggerimento("Non trovo un numero nell'uscita. Fai stampare a print la somma dei due conteggi.")
elif n[-1] == 3:
    esito = giusto("La somma torna. Ora metti una virgola dopo una delle parole: il conteggio cambia? Perché?")
elif n[-1] == 1:
    esito = suggerimento("Il conteggio è ancora quello di una sola forma. Conta anche l'altra e somma i due conteggi con +.")
elif n[-1] == 2:
    esito = suggerimento("Hai contato una forma sola. Conta anche l'altra e somma i due conteggi con +.")
else:
    esito = suggerimento("Il numero non è quello che ci si aspetta. Conta a mano le parole della lista e confronta.")`,
  },
  {
    capitolo: 6,
    titoloCapitolo: 'La città che compare troppo presto',
    legame: 'collegato',
    titolo: 'Il catalogo delle navi',
    intro: 'Costruiamo un indice moderno ispirato all’Iliade. La prima posizione ha indice zero.',
    codice: 'luoghi = ["Atene", "Argo", "Sparta"]\nprint(luoghi[0], len(luoghi))',
    prova: 'Inverti due elementi. Un elenco di luoghi basta a ricostruire il numero delle navi?',
    minuti: 10,
    verifica: `L = g.get("luoghi")
prima = ["atene", "argo", "sparta"]
if invariato:
    esito = partenza()
elif not isinstance(L, list):
    esito = suggerimento("luoghi dovrebbe restare una lista, tra parentesi quadre.")
elif sorted(norm(x) for x in L) != sorted(prima):
    esito = suggerimento("Cambia l'ordine senza aggiungere, togliere o riscrivere luoghi: la lista deve contenere gli stessi tre nomi.")
elif [norm(x) for x in L] == prima:
    esito = suggerimento("L'ordine è ancora quello di partenza. Scambia la posizione di due luoghi.")
elif sum(a != b for a, b in zip([norm(x) for x in L], prima)) == 2:
    esito = giusto("Due luoghi hanno cambiato posto e len conta ancora tre elementi. Ora rispondi: un elenco di luoghi basta a ricostruire il numero delle navi?")
else:
    esito = suggerimento("Hai spostato tutti e tre i luoghi. Prova a scambiarne solo due e guarda che cosa cambia in luoghi[0].")`,
  },
  {
    capitolo: 7,
    titoloCapitolo: 'Il coraggio di dubitare',
    legame: 'collegato',
    titolo: 'La premessa di Aristotele',
    intro: 'Proviamo una regola logica. True significa vero, if indica una condizione.',
    codice: 'umano = True\nif umano:\n    print("Mortale")\nelse:\n    print("La regola non basta")',
    prova: 'Imposta False. Perché non puoi concludere che qualcuno sia immortale?',
    minuti: 10,
    verifica: `u = g.get("umano")
if invariato:
    esito = partenza()
elif isinstance(u, str):
    esito = suggerimento("umano contiene un testo tra virgolette. Per Python un testo non vuoto conta come vero: scrivi il valore logico senza virgolette.")
elif u is True:
    esito = suggerimento("umano vale ancora True. Cambia il valore, con la maiuscola iniziale e senza virgolette.")
elif u is False and "la regola non basta" in norm(uscita):
    esito = giusto("Il programma è passato al ramo else. Ora spiega perché non puoi concludere che qualcuno sia immortale.")
elif u is False:
    esito = suggerimento("umano vale False, ma l'uscita non viene dal ramo else. Controlla i rientri sotto if ed else.")
else:
    esito = suggerimento("umano dovrebbe valere True o False, con la maiuscola e senza virgolette.")`,
  },
  {
    capitolo: 5,
    titoloCapitolo: 'Il poeta che non scrisse quella poesia',
    legame: 'diretto',
    titolo: 'Una ripetizione in Leopardi',
    intro: 'Il ciclo for visita ogni parola. Usiamo l’inizio dell’Infinito.',
    codice: 'verso = "Sempre caro mi fu quest’ermo colle"\nfor parola in verso.split():\n    print(parola, verso.count(parola))',
    prova: 'Aggiungi car. Perché appare anche dentro caro? Prova verso.split().count(parola).',
    minuti: 15,
    verifica: `car = [r for r in righe if norm(r).split()[:1] == ["car"]]
n = numeri(car[-1]) if car else []
if invariato:
    esito = partenza()
elif not car:
    esito = suggerimento("Non vedo la parola car nell'uscita. Aggiungila al verso, separata dalle altre da uno spazio.")
elif n and n[-1] == 1:
    esito = giusto("Ora contano le parole intere. Confronta con il conteggio di prima e spiega la differenza.")
elif n and n[-1] >= 2:
    esito = suggerimento("car risulta più di una volta: verso.count cerca le lettere anche dentro altre parole. Segui l'ultima indicazione della consegna.")
else:
    esito = suggerimento("Controlla la riga di car: accanto alla parola dovrebbe comparire quante volte appare.")`,
  },
  {
    capitolo: 17,
    titoloCapitolo: 'Dove finisce la Gallia?',
    legame: 'diretto',
    titolo: 'Il dizionario latino',
    intro: 'Una chiave rimanda a più possibilità. Il contesto aiuta a scegliere.',
    codice: 'lessico = {"partes": ["parti", "regioni"], "tres": ["tre"]}\nprint(lessico["partes"])',
    prova: 'Aggiungi Gallia. Spiega perché il dizionario non decide la traduzione.',
    minuti: 10,
    verifica: `L = g.get("lessico")
chiavi = [k for k in L if norm(k) == "gallia"] if isinstance(L, dict) else []
if invariato:
    esito = partenza()
elif not isinstance(L, dict):
    esito = suggerimento("lessico dovrebbe restare un dizionario, tra parentesi graffe.")
elif not chiavi:
    esito = suggerimento("Non trovo Gallia tra le chiavi. Aggiungi una coppia chiave: valore, separata dalle altre da una virgola.")
elif not L[chiavi[0]]:
    esito = suggerimento("La chiave Gallia c'è, ma è vuota. Scrivi almeno una possibile traduzione.")
else:
    esito = plausibile("Gallia è nel dizionario. Ora spiega perché il dizionario non decide la traduzione.")`,
  },
  {
    capitolo: 17,
    titoloCapitolo: 'Dove finisce la Gallia?',
    legame: 'collegato',
    titolo: 'Il cifrario di Cesare',
    intro: 'Una funzione raccoglie istruzioni da riusare. Spostiamo una lettera nell’alfabeto.',
    codice:
      'def sposta(lettera, passo):\n    abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"\n    return abc[(abc.index(lettera) + passo) % 26]\nprint(sposta("Z", 3))',
    prova: 'Applica il passo -3 alla lettera ottenuta. A cosa serve il resto?',
    minuti: 15,
    verifica: `ultima = norm(righe[-1]) if righe else ""
if invariato:
    esito = partenza()
elif not righe:
    esito = suggerimento("Il programma non scrive nulla. Usa print per vedere la lettera.")
elif ultima == "z":
    esito = giusto("Con il passo all'indietro torni alla lettera di partenza. Ora rispondi: a cosa serve il resto?")
elif ultima == "w":
    esito = suggerimento("Hai applicato il passo alla lettera di partenza. Applicalo alla lettera ottenuta.")
elif ultima == "c":
    esito = suggerimento("L'ultima riga mostra ancora la lettera ottenuta. Aggiungi una riga che le applica il passo -3.")
elif ultima == "f":
    esito = suggerimento("La lettera si è spostata in avanti. Il passo deve essere negativo, con il trattino del meno.")
else:
    esito = suggerimento("La lettera non è quella che ci si aspetta. Conta tre lettere all'indietro sull'alfabeto, a mano, e confronta.")`,
  },
  {
    capitolo: 18,
    titoloCapitolo: 'Di chi è questo tema?',
    legame: 'diretto',
    titolo: 'Due stili',
    intro: 'Confrontiamo due frasi inventate. Dividiamo le occorrenze per la lunghezza del testo.',
    codice:
      'for frase in ["e canta e ride", "corre e poi si ferma"]:\n    parole = frase.split()\n    print(parole.count("e") / len(parole))',
    prova: 'Raddoppia la prima frase. È una prova sufficiente per identificare un autore?',
    minuti: 15,
    verifica: `n = numeri(uscita)
if invariato:
    esito = partenza()
elif len(n) < 2:
    esito = suggerimento("Mi aspetto due proporzioni, una per frase. Controlla il ciclo for e la riga con print.")
elif vicino(n[0], 0.5) and vicino(n[1], 0.2):
    esito = giusto("La proporzione della prima frase non cambia. Ora rispondi: è una prova sufficiente per identificare un autore?")
elif not vicino(n[0], 0.5):
    esito = suggerimento("La prima proporzione è cambiata. Se raddoppi la frase, raddoppiano sia le «e» sia le parole. Controlla lo spazio tra le due copie: senza spazio due parole si fondono in una.")
else:
    esito = suggerimento("La seconda frase non dovrebbe cambiare. Raddoppia solo la prima.")`,
  },
  {
    capitolo: 8,
    titoloCapitolo: 'La folla e gli untori',
    legame: 'diretto',
    titolo: 'Una città durante la peste',
    intro: 'Questi numeri sono simulati. Una differenza tra due censimenti può avere molte cause.',
    codice: 'abitanti = [1000, 850, 900]\nprint(abitanti[-1] - abitanti[0])',
    prova: 'Cambia il dato centrale. Perché la variazione totale nasconde la crisi?',
    minuti: 10,
    verifica: `a = g.get("abitanti")
if invariato:
    esito = partenza()
elif not isinstance(a, list) or len(a) != 3:
    esito = suggerimento("abitanti dovrebbe restare una lista di tre numeri.")
elif a[0] != 1000 or a[-1] != 900:
    esito = suggerimento("Cambia solo il dato in mezzo: il primo e l'ultimo restano quelli del codice di partenza.")
elif a[1] == 850:
    esito = suggerimento("Il dato centrale è ancora quello di partenza. Prova un valore molto diverso.")
elif not any(vicino(x, -100) for x in numeri(uscita)):
    esito = suggerimento("L'uscita non mostra più la differenza tra l'ultimo e il primo censimento. Controlla la riga con print.")
else:
    esito = giusto("Il dato centrale è cambiato e la variazione totale no. Ora spiega perché questo numero nasconde la crisi.")`,
  },
  {
    capitolo: 23,
    titoloCapitolo: 'La scuola raccontata dai numeri',
    legame: 'diretto',
    titolo: 'Disegnare i dati',
    intro: 'Ispirandoci al lavoro di Nightingale, rendiamo visibili tre conteggi inventati. Ogni quadrato vale un caso.',
    codice: 'for reparto, casi in [("A", 4), ("B", 8), ("C", 3)]:\n    print(reparto, "■" * casi)',
    prova: 'Se A ospita 10 persone e B ne ospita 100, come cambia il confronto in proporzione?',
    minuti: 15,
    verifica: `n = numeri(uscita)
quota_a = any(vicino(x, 0.4) or vicino(x, 40) for x in n)
quota_b = any(vicino(x, 0.08, 0.001) for x in n) or re.search(r"(?<![\\d.])8(?:[.,]0+)?\\s*%", uscita)
if invariato:
    esito = partenza()
elif quota_a and quota_b:
    esito = giusto("Le due proporzioni tornano. Ora rispondi: il confronto tra A e B è cambiato?")
elif n:
    esito = suggerimento("Per confrontare in proporzione dividi i casi di ogni reparto per le persone dello stesso reparto, poi confronta i due risultati.")
else:
    esito = plausibile("Hai cambiato il disegno. Per rispondere in proporzione può servire anche un numero: prova a dividere i casi per le persone del reparto.")`,
  },
  {
    capitolo: 10,
    titoloCapitolo: 'Chi è rimasto fuori dai libri di storia?',
    legame: 'diretto',
    titolo: 'Un archivio sbilanciato',
    intro: 'Le lettere indicano due gruppi fittizi. Il campione rappresenta soprattutto uno dei due.',
    codice: 'archivio = ["A", "A", "A", "B"]\nprint(archivio.count("B") / len(archivio))',
    prova: 'Aggiungi due B. Il nuovo archivio rappresenta meglio la popolazione? Che dato manca?',
    minuti: 10,
    verifica: `a = g.get("archivio")
if invariato:
    esito = partenza()
elif not isinstance(a, list):
    esito = suggerimento("archivio dovrebbe restare una lista.")
elif any(isinstance(x, str) and x.strip() == "b" for x in a):
    esito = suggerimento("Nella lista c'è una b minuscola. Python distingue maiuscole e minuscole: per count sono lettere diverse.")
elif any(isinstance(x, str) and x != "B" and x.strip() == "B" for x in a):
    esito = suggerimento("Una delle B ha uno spazio dentro le virgolette. Per Python è un testo diverso.")
elif a.count("B") == 3 and len(a) == 6:
    esito = giusto("La quota di B è cambiata. Ora rispondi: il nuovo archivio rappresenta meglio la popolazione? Che dato manca per dirlo?")
elif a.count("B") < 3:
    esito = suggerimento("Conta le B nella lista: ne mancano ancora.")
else:
    esito = suggerimento("Conta gli elementi della lista: la consegna chiede di aggiungere due B e nient'altro.")`,
  },
  {
    capitolo: 1,
    titoloCapitolo: 'La macchina che conosceva Dante',
    legame: 'diretto',
    titolo: 'La parola successiva',
    intro: 'Tre continuazioni inventate dopo la parola selva. Stimiamo una frequenza nel piccolo campione.',
    codice: 'seguiti = ["oscura", "verde", "oscura"]\nprint(seguiti.count("oscura") / len(seguiti))',
    prova: 'Aggiungi tre verde. Il verso originale è cambiato? Confronta frequenza e fonte.',
    minuti: 10,
    verifica: `s = g.get("seguiti")
if invariato:
    esito = partenza()
elif not isinstance(s, list):
    esito = suggerimento("seguiti dovrebbe restare una lista.")
elif any(isinstance(x, str) and x != "verde" and norm(x) == "verde" for x in s):
    esito = suggerimento("Una delle parole è scritta in modo diverso da verde, con una maiuscola o uno spazio. Per count sono parole diverse.")
elif s.count("verde") < 4:
    esito = suggerimento("Conta le verde nella lista: una c'era già, quante ne hai aggiunte?")
elif s.count("verde") > 4 or s.count("oscura") != 2 or len(s) != 6:
    esito = suggerimento("Controlla la lista: la consegna chiede di aggiungere tre verde e nient'altro.")
elif any(vicino(x, 2 / 6) or vicino(x, 4 / 6) for x in numeri(uscita)):
    esito = giusto("La frequenza nel campione è cambiata. Ora rispondi: il verso originale è cambiato? Confronta frequenza e fonte.")
else:
    esito = suggerimento("La lista è a posto, ma l'uscita non mostra la nuova frequenza. Controlla la riga con print.")`,
  },
  {
    capitolo: 4,
    titoloCapitolo: 'La caverna digitale',
    legame: 'diretto',
    titolo: 'Imparare dagli esempi',
    intro: 'Un classificatore molto semplice memorizza l’esempio più vicino per numero di versi. abs misura la distanza.',
    codice:
      'esempi = [(14, "sonetto"), (3, "terzina")]\nversi = 12\nvicino = min(esempi, key=lambda x: abs(x[0] - versi))\nprint(vicino[1])',
    prova: 'Con dodici versi ottieni una classificazione sbagliata. Quali altre caratteristiche poetiche servono? Prova ad aggiungerne una.',
    minuti: 15,
    verifica: `e = g.get("esempi")
scelto = g.get("vicino")
if invariato:
    esito = partenza("Con dodici versi il programma risponde sonetto: è la classificazione sbagliata di cui parla la consegna.")
elif not isinstance(e, list) or not e or not all(isinstance(x, tuple) and len(x) >= 2 for x in e):
    esito = suggerimento("esempi dovrebbe restare una lista di gruppi tra parentesi tonde, ciascuno con una o più caratteristiche e il nome del componimento.")
elif scelto not in e:
    esito = suggerimento("vicino dovrebbe essere uno degli esempi: controlla la riga con min.")
elif righe and norm(righe[-1]) == "sonetto" and len(e) == 2 and all(len(x) == 2 for x in e):
    esito = suggerimento("Il programma risponde ancora sonetto. Aggiungi un esempio o una caratteristica che il calcolo della distanza possa usare.")
else:
    esito = plausibile("Quali caratteristiche hai usato? Basterebbero per riconoscere altri componimenti?")`,
  },
  {
    capitolo: 16,
    titoloCapitolo: 'Un precettore per ciascuno',
    legame: 'diretto',
    titolo: 'Un assistente per il ripasso',
    intro: 'Riunisci dizionario, ciclo e scelta condizionale. Il programma cerca una scheda e segnala le lacune.',
    codice:
      'schede = {"Valla": "Controlla la cronologia", "Platone": "Distingui memoria e richiamo"}\nfor nome in ["Valla", "Cesare"]:\n    print(nome, schede.get(nome, "Fonte da cercare"))',
    prova: 'Aggiungi Cesare con opera e passo. Presenta alla classe una domanda senza risposta e spiega il limite di questo assistente a regole.',
    minuti: 20,
    verifica: `s = g.get("schede")
chiavi = [k for k in s if norm(k) == "cesare"] if isinstance(s, dict) else []
cesare = [r for r in righe if norm(r).startswith("cesare")]
if invariato:
    esito = partenza()
elif not isinstance(s, dict):
    esito = suggerimento("schede dovrebbe restare un dizionario, tra parentesi graffe.")
elif not chiavi:
    esito = suggerimento("Non trovo Cesare tra le schede. Aggiungi una coppia chiave: valore nel dizionario.")
elif "Cesare" not in s:
    esito = suggerimento("La chiave è scritta in modo diverso da come la cerca il ciclo. Per Python maiuscole e spazi contano.")
elif cesare and "fonte da cercare" in norm(cesare[-1]):
    esito = suggerimento("Il programma scrive ancora Fonte da cercare per Cesare. Controlla il nome nel ciclo for.")
elif not re.search(r"\\d|\\b[IVXLC]+\\b", str(s["Cesare"])):
    esito = suggerimento("La scheda di Cesare non indica ancora il passo: aggiungi libro e capitolo.")
else:
    esito = plausibile("La scheda di Cesare ha opera e passo. Ora prepara per la classe una domanda a cui questo assistente non sa rispondere.")`,
  },
];
