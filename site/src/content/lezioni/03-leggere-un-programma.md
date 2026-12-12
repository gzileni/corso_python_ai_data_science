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

Leggiamolo riga per riga.

**Prima riga.** Prendo il testo tra virgolette e gli do un nome: `verso`. Il segno `=` qui non significa «è uguale a», significa «d'ora in poi chiama così questa cosa». Il nome si chiama **variabile**.

**Seconda riga.** `verso.split()` spezza il testo dove trova uno spazio e restituisce l'elenco dei pezzi. A quell'elenco do un altro nome: `parole`.

**Terza riga.** `len(parole)` conta quanti elementi ci sono nell'elenco. `print(...)` mostra il risultato sullo schermo.

Il programma scrive `7`.

## Una grammatica che non perdona

Se in una versione sbagli un caso, l'insegnante capisce lo stesso che cosa volevi dire. Python no. Se dimentichi le virgolette di chiusura, il programma non parte e compare un messaggio che indica la riga dell'errore.

Sembra un difetto, ed è invece il motivo per cui ci si può fidare: la macchina non interpreta le intenzioni, esegue ciò che è scritto. Tutta la precisione deve stare nel testo.

## Prova tu

Prima di toccare qualsiasi cosa, rispondi su carta: che numero comparirebbe se al posto del verso di Dante ci fosse *Arma virumque cano*? E se ci fosse il tuo nome e cognome?

Poi verificalo. Con il docente aprite [Google Colab](https://colab.research.google.com/), create un nuovo notebook, copiate le tre righe e cambiate il testo tra virgolette. Non serve installare nulla.

Un'ultima prova: scrivete due spazi tra due parole e guardate se il conteggio cambia. Poi togliete una virgoletta e leggete insieme il messaggio di errore.

## Al computer

Un programma può essere sbagliato in tre modi, e conviene saperli distinguere.

Un errore di **sintassi** è un errore di grammatica: manca una virgoletta, una parentesi. Python si ferma subito e indica la riga. Sono i più facili da correggere.

Un errore **logico** è un errore nell'ordine dei passi: il programma parte, ma fa le cose nella sequenza sbagliata.

Il terzo tipo è il più insidioso: il programma è corretto, ma non fa quello che volevi.

```python
verso = "Arma virumque cano"
print(len(verso))
```

Il programma scrive `18`, non `3`. Nessun messaggio di errore: `len` applicata a un testo conta i caratteri, spazi compresi. Per contare le parole bisognava prima spezzarlo con `split()`. La macchina ha eseguito ciò che era scritto, non ciò che avevi in mente.

Nei notebook lavori con le **stringhe**, cioè i testi, e con le **liste**, cioè gli elenchi: le due forme di dato che hai incontrato nelle tre righe di questa lezione.
