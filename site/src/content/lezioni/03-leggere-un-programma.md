---
numero: 3
titolo: "Leggere un programma"
sommario: "Python è una lingua con una grammatica rigida e un vocabolario piccolo. Tre righe bastano per cominciare a tradurla."
durataVideo: 3
video: "video/03-programma.mp4"
nelVideo:
  - "Tre righe di Python lette una alla volta, come si legge una frase da tradurre."
  - "Un errore di grammatica: la macchina si ferma e dice dove."
  - "Si cambia il verso, si prevede il risultato, poi si controlla."
parole:
  - termine: "Variabile"
    significato: "Un nome che diamo a un valore per poterlo riusare più avanti."
  - termine: "Stringa"
    significato: "Un testo, scritto tra virgolette, trattato come una sequenza di caratteri."
  - termine: "Funzione"
    significato: "Un'operazione con un nome, come len, che riceve qualcosa e restituisce un risultato."
  - termine: "Sintassi"
    significato: "Le regole di scrittura del linguaggio. Se ne manca una, il programma non parte."
domande:
  - "In che cosa un linguaggio di programmazione somiglia al latino, e in che cosa no?"
  - "Una lingua senza ambiguità è più ricca o più povera di quella che parliamo?"
  - "Perché conviene prevedere il risultato prima di eseguire?"
pratica:
  - "1_python_base/1_string_operations.ipynb"
  - "1_python_base/2_lists.ipynb"
oltre:
  - "1_python_base/3_tuples.ipynb"
  - "1_python_base/4_sets.ipynb"
libri:
  - libro: "pythonlearn"
    dove: "Capitolo 2, «Variabili, espressioni ed istruzioni», capitolo 6, «Stringhe», e capitolo 8, «Elenchi»"
  - libro: "python-guide"
    dove: "Sezione «Code Style», su come si scrive codice che si legge bene"
---

## L'idea

Chi traduce dal greco o dal latino sa già fare la cosa più importante della programmazione: leggere piano, un pezzo alla volta, chiedendosi che funzione ha ogni parola. Un programma si legge allo stesso modo.

Ecco un programma completo, scritto in Python:

```python
verso = "Nel mezzo del cammin di nostra vita"
parole = verso.split()
print(len(parole))
```

```text
7
```

Leggiamolo riga per riga.

**Prima riga.** Prendo il testo tra virgolette e gli do un nome: `verso`. Il segno `=` qui non significa «è uguale a», significa «d'ora in poi chiama così questa cosa». Il nome si chiama **variabile**.

**Seconda riga.** `verso.split()` spezza il testo dove trova uno spazio e restituisce l'elenco dei pezzi. A quell'elenco do un altro nome: `parole`.

**Terza riga.** `len(parole)` conta quanti elementi ci sono nell'elenco. `print(...)` mostra il risultato sullo schermo.

Il programma scrive `7`, perché il verso ha sette parole.

## Come un'analisi logica

Quando fai l'analisi logica di una frase cerchi il soggetto, il verbo, i complementi. In una riga di Python puoi fare lo stesso. Prendi la seconda riga, `parole = verso.split()`, e leggila da destra verso sinistra.

- `verso` è la cosa su cui si lavora, un po' come il complemento oggetto.
- `.split()` è l'azione, cioè il verbo: «spezza». Il punto lega l'azione alla cosa. Le parentesi tonde dicono «fallo adesso».
- `parole =` dice dove mettere il risultato: è l'etichetta sul cassetto.

In italiano la frase sarebbe: «spezza il verso e chiama il risultato parole». Ogni riga di un programma è una frase così, corta e all'imperativo. Un programma intero è un elenco di ordini, eseguiti uno dopo l'altro dall'alto verso il basso, come le istruzioni di una ricetta.

C'è anche una buona notizia per chi teme di dover studiare un'altra lingua. Il latino ha migliaia di vocaboli e molte eccezioni. Python ha poche decine di parole fisse, e le sue regole non hanno eccezioni. I nomi come `verso` e `parole` non fanno parte della lingua: li abbiamo scelti noi. Avremmo potuto scrivere `v` e `p` e il programma avrebbe funzionato lo stesso. Li abbiamo scritti per esteso perché chi legge capisca subito di che cosa si parla.

## Una grammatica che non perdona

Se in una versione sbagli un caso, l'insegnante capisce lo stesso che cosa volevi dire. Python no. Se dimentichi le virgolette di chiusura, il programma non parte e compare un messaggio che indica la riga dell'errore.

Sembra un difetto, ed è invece il motivo per cui ci si può fidare: la macchina non interpreta le intenzioni, esegue ciò che è scritto. Tutta la precisione deve stare nel testo.

Pensa a un verso come «ma per trattar del ben ch'i' vi trovai». Un lettore umano sa che quegli apostrofi stanno per lettere cadute. La macchina vede solo dei segni, e li tratta come le è stato detto di trattarlo. Non è stupida e non è intelligente: è letterale.

## Perché ti serve

Forse non scriverai mai programmi per mestiere. Ma i programmi decidono già molte cose che ti riguardano: quali video ti vengono proposti, in che ordine compaiono i risultati di una ricerca, come viene calcolata una graduatoria. Saperne leggere tre righe cambia il modo in cui li guardi. Smettono di essere una magia e diventano un testo, scritto da qualcuno, che si può capire e discutere.

C'è poi un vantaggio più vicino. Il metodo che usi qui è quello che ti chiedono in ogni materia: leggere con attenzione, fare un'ipotesi, controllarla. Con un programma il controllo è immediato. Scrivi su un foglio che cosa ti aspetti, premi un tasto e sai subito se avevi ragione. Quando sbagli la previsione, hai appena scoperto qualcosa che non sapevi.

## Prova tu

Prima di toccare qualsiasi cosa, rispondi su carta: che numero comparirebbe se al posto del verso di Dante ci fosse *Arma virumque cano*? E se ci fosse il tuo nome e cognome?

Poi verificalo. Torna alle tre righe sul verso di Dante, nella parte «L'idea», premi «Modifica», cambia il testo tra virgolette e premi «Esegui». Non serve installare nulla.

Un'ultima prova: scrivi due spazi tra due parole e guarda se il conteggio cambia. Poi togli una virgoletta e leggi con calma il messaggio di errore.

## Al computer

Il codice che trovi qui sotto non è una fotografia: funziona. Ogni riquadro ha un tasto «Esegui» che fa partire il programma dentro questa pagina, senza installare niente. La prima volta ci vogliono alcuni secondi, perché la pagina deve caricare Python. Con il tasto «Modifica» puoi cambiare quello che vuoi. Non puoi rompere niente: se qualcosa va storto, ricarichi la pagina e tutto torna com'era.

Un consiglio: esegui i riquadri nell'ordine in cui li trovi. Quelli più in basso usano i nomi creati in quelli più in alto.

### Chiedere qualcosa a un testo

Un testo tra virgolette si chiama **stringa**. A una stringa puoi fare delle richieste, scrivendo un punto e poi il nome della richiesta. Cominciamo con due richieste semplici: tutto maiuscolo e tutto minuscolo.

```python
verso = "Arma virumque cano"
print(verso.upper())
print(verso.lower())
print(verso)
```

```text
ARMA VIRUMQUE CANO
arma virumque cano
Arma virumque cano
```

`upper()` restituisce il testo in maiuscolo, `lower()` in minuscolo. Queste richieste si chiamano **metodi**. Guarda l'ultima riga: `verso` è rimasto com'era. I metodi non cambiano il testo originale, ne preparano una copia trasformata.

> **Prova tu.** Premi «Modifica», sostituisci `upper()` con `title()` e premi di nuovo «Esegui». Che cosa ti aspetti? Poi metti tra le virgolette un verso che conosci a memoria.

### Contare da zero

Ogni carattere di una stringa ha un posto, e ogni posto ha un numero. Scrivendo il numero tra parentesi quadre prendi il carattere che sta in quel posto. Qui usiamo ancora `verso`, creato nel riquadro precedente.

```python
print(verso[0])
print(verso[1])
print(verso[-1])
print(verso[0:4])
```

```text
A
r
o
Arma
```

Python conta da zero: `verso[0]` è il primo carattere, `verso[1]` il secondo. Il numero `-1` vuol dire «l'ultimo». Con `verso[0:4]` prendi un pezzo: dal posto 0 fino al posto 4 escluso, cioè i primi quattro caratteri. Il numero del posto si chiama **indice**.

> **Prova tu.** Premi «Modifica» e scrivi `print(verso[4])`. Sembra che non compaia niente, ma qualcosa c'è: che carattere si trova tra «Arma» e «virumque»? Poi prova `print(verso[100])` e leggi il messaggio di errore. Che cosa ti sta dicendo?

### Cercare e sostituire

Come nel programma con cui scrivi i temi, anche qui puoi cercare una parola e sostituirla. In più puoi contare quante volte compare una lettera. Usiamo sempre lo stesso `verso`.

```python
print(verso.count("a"))
print("cano" in verso)
print(verso.replace("cano", "canto"))
```

```text
2
True
Arma virumque canto
```

`count("a")` conta le «a» e ne trova due, non tre: per Python la «A» maiuscola di «Arma» è un altro carattere. La seconda riga è una domanda, «c'è cano dentro verso?», e la risposta è `True`, cioè vero. `replace` restituisce il testo con una parola al posto dell'altra.

> **Prova tu.** Premi «Modifica» e cambia la prima riga in `print(verso.lower().count("a"))`. Prima di premere «Esegui», scrivi su un foglio il numero che ti aspetti. Poi chiedi se dentro il verso c'è `"Cano"` con la maiuscola.

### Dal testo all'elenco

Finora abbiamo guardato il verso un carattere alla volta. Ma a chi legge interessano le parole. Il metodo `split()` taglia la stringa dove trova gli spazi e ci consegna le parole in fila.

```python
parole = verso.split()
print(parole)
print(parole[2])
print(len(parole))
```

```text
['Arma', 'virumque', 'cano']
cano
3
```

Il risultato è una **lista**: un elenco ordinato, scritto tra parentesi quadre, con gli elementi separati da virgole. Anche nella lista si conta da zero, quindi `parole[2]` è il terzo elemento. `len(parole)` dice quanti elementi ci sono.

> **Prova tu.** Premi «Modifica» e cambia `verso.split()` in `verso.split("u")`. Dove taglia adesso? Poi chiedi `parole[3]`: l'elenco ha tre elementi, eppure Python protesta. Perché? Alla fine rimetti tutto com'era, perché i riquadri successivi usano questa lista.

### Un elenco si può cambiare

Una stringa resta com'è. Una lista invece si può allungare e riordinare, come lo scaffale di una biblioteca. Proviamo con un elenco di titoli.

```python
scaffale = ["Eneide", "Odissea", "Commedia"]
scaffale.append("Iliade")
print(scaffale)
scaffale.sort()
print(scaffale)
print(len(scaffale))
```

```text
['Eneide', 'Odissea', 'Commedia', 'Iliade']
['Commedia', 'Eneide', 'Iliade', 'Odissea']
4
```

`append` aggiunge un elemento in fondo. `sort` mette l'elenco in ordine alfabetico. Nota la differenza con le stringhe: qui non nasce una copia, è proprio `scaffale` che cambia.

> **Prova tu.** Premi «Modifica» e aggiungi allo scaffale un titolo scritto tutto in minuscolo, per esempio `"decameron"`. Dove finisce dopo l'ordinamento? Te lo aspettavi? Per Python le maiuscole vengono tutte prima delle minuscole.

### Ripetere per ogni elemento

Spesso vuoi fare la stessa cosa a ogni parola di un elenco. Invece di scrivere tre righe quasi uguali, dici a Python: «per ogni parola dell'elenco, fai questo». Usiamo la lista `parole` creata due riquadri fa.

```python
for parola in parole:
    print(parola, len(parola))
```

```text
Arma 4
virumque 8
cano 4
```

Questo si chiama **ciclo**. La prima riga dice: prendi gli elementi di `parole` uno alla volta e chiamali, a turno, `parola`. La seconda riga comincia con quattro spazi: è il rientro, e dice a Python che cosa va ripetuto. Qui `len` è applicata a una parola sola, quindi conta le sue lettere.

> **Prova tu.** Premi «Modifica» e cancella i quattro spazi all'inizio della seconda riga. Premi «Esegui» e leggi l'errore: Python si aspettava un rientro. Rimetti gli spazi e cambia la riga in `print(parola.upper())`.

### Ricucire le parole

Con `split()` abbiamo tagliato il verso. L'operazione contraria si chiama `join` e ricuce gli elementi di una lista in un testo solo. Sei tu a scegliere che cosa mettere tra una parola e l'altra.

```python
print(" ".join(parole))
print("-".join(parole))
print(" ".join(sorted(parole)))
```

```text
Arma virumque cano
Arma-virumque-cano
Arma cano virumque
```

La stringa prima del punto è il filo della cucitura: uno spazio nella prima riga, un trattino nella seconda. Nella terza riga `sorted(parole)` prepara una copia ordinata dell'elenco, e `join` la ricuce. Tagliare, lavorare sui pezzi e ricucire: è uno schema che ritroverai in tutto il percorso.

> **Prova tu.** Premi «Modifica» e usa come filo `" e "` oppure `"... "`. Che cosa ti aspetti? Poi prova con il filo vuoto, `""`, e guarda che parola nasce.

### Tre modi di sbagliare

Negli inviti qui sopra hai già provocato alcuni errori. Conviene imparare a distinguerli, perché si correggono in modi diversi.

Un errore di **sintassi** è un errore di grammatica: manca una virgoletta, una parentesi, un rientro. Python non comincia nemmeno. Scrive `SyntaxError` (oppure `IndentationError`, se il problema è un rientro) e indica la riga. Sono i più facili da correggere.

Un errore **di esecuzione** compare mentre il programma gira: per esempio chiedi `parole[5]` a un elenco che ha tre elementi, e Python risponde `IndexError: list index out of range`, cioè «indice fuori dall'elenco». L'ultima riga del messaggio è quasi sempre quella che spiega il problema.

Il terzo tipo è il più insidioso, perché Python non dice niente.

```python
print(len(verso))
```

```text
18
```

Volevi contare le parole e ti aspettavi 3. Ma `len` applicata a una stringa conta i caratteri, spazi compresi. Il programma è corretto, solo che non fa quello che avevi in mente. Nessun messaggio ti avvisa. Per questo conviene sempre prevedere il risultato prima di eseguire.

> **Prova tu.** Premi «Modifica» e correggi la riga in modo che scriva 3. Poi sbaglia apposta il nome e scrivi `print(len(vreso))`. Leggi l'ultima riga del messaggio: di quale dei tre tipi di errore si tratta?

### Parole senza doppioni

In un verso alcune parole tornano più volte. Se vuoi sapere quante parole *diverse* ci sono, ti serve un elenco senza ripetizioni. In Python si chiama **insieme** e si ottiene con `set`.

```python
saluto = "tanto gentile e tanto onesta pare"
parole_saluto = saluto.split()
print(len(parole_saluto))
print(len(set(parole_saluto)))
print(sorted(set(parole_saluto)))
```

```text
6
5
['e', 'gentile', 'onesta', 'pare', 'tanto']
```

Il verso di Dante ha sei parole, ma «tanto» compare due volte. `set` tiene una sola copia di ogni elemento, e così ne restano cinque. Un insieme non ha un ordine suo: per questo lo passiamo a `sorted`, che ce lo restituisce in ordine alfabetico.

> **Prova tu.** Premi «Modifica» e sostituisci il verso con una frase in cui ripeti apposta molte parole, per esempio un ritornello. Prima di premere «Esegui», scrivi i due numeri che ti aspetti.

### Scrivere per chi legge

Un programma viene letto anche da persone. Per loro puoi lasciare delle note a margine, come le glosse nei manoscritti. Una riga che comincia con `#` è un **commento**: Python la salta, serve solo a chi legge.

```python
# Conto le parole del verso
verso = "Arma virumque cano"
numero_parole = len(verso.split())
print(numero_parole)
```

```text
3
```

Qui ci sono due aiuti per il lettore. Il commento dice lo scopo del programma. Il nome `numero_parole` dice che cosa contiene la variabile, senza bisogno di spiegarlo. Un programma si scrive una volta e si legge molte volte. Nomi chiari e commenti brevi sono una forma di gentilezza verso chi verrà dopo, che spesso sei tu.

> **Prova tu.** Premi «Modifica» e metti un `#` davanti all'ultima riga. Premi «Esegui»: che cosa succede, e perché? Poi toglilo e scrivi un commento tuo sopra la terza riga.

Hai lavorato con le stringhe e con le liste, le due forme di dato di questa lezione, e hai incontrato gli insiemi. Se vuoi andare oltre, in fondo alla pagina trovi i notebook completi, con molti altri metodi da provare.

**Parole che ritroverai a informatica:** stringa, metodo, indice, lista, ciclo, insieme, errore di sintassi, errore di esecuzione, commento.
