---
numero: 4
titolo: "Quando un testo diventa numeri"
sommario: "Contare le parole non spiega una poesia, ma fa vedere cose che a occhio sfuggono, come le abitudini di chi scrive."
durataVideo: 3
video: "video/04-testo-numeri.mp4"
nelVideo:
  - "I primi versi dell'Inferno che si trasformano in una classifica di parole."
  - "In cima ci sono sempre le parole più piccole: articoli, preposizioni, congiunzioni."
  - "Due autori messi a confronto attraverso le parole che usano senza pensarci."
parole:
  - termine: "Frequenza"
    significato: "Quante volte una parola compare in un testo."
  - termine: "Occorrenza"
    significato: "Ogni singola comparsa di una parola. «Amor» ripetuto tre volte conta tre occorrenze di una sola forma."
  - termine: "Parole funzionali"
    significato: "Articoli, preposizioni, congiunzioni: parole che reggono la frase più che portare significato."
  - termine: "Stilometria"
    significato: "Lo studio dello stile di un autore attraverso i conteggi."
domande:
  - "Che cosa perde un testo quando lo riduci a una classifica di parole? E che cosa fa emergere?"
  - "Ti aspetti che un autore si riconosca più dalle parole rare o da quelle comuni? Perché?"
  - "Un conteggio può essere una prova in una discussione su chi ha scritto un testo?"
pratica:
  - "1_python_base/6_counters.ipynb"
  - "1_python_base/9_regex.ipynb"
  - "1_python_base/13_nltk_corpus.ipynb"
oltre:
  - "1_python_base/8_web_scraping.ipynb"
  - "1_python_base/10_web_scraping_techniques.ipynb"
libri:
  - libro: "pythonlearn"
    dove: "Capitolo 9, «Dizionari», e capitolo 11, «Espressioni regolari»"
  - libro: "thinkpython"
    dove: "Capitolo 13, «Case study: data structure selection», dedicato alla frequenza delle parole"
  - libro: "python-guide"
    dove: "Sezione «HTML Scraping», per prendere testi dal web"
---

## L'idea

La Divina Commedia ha più di quattordicimila versi. Nessuno li rilegge tutti per sapere quante volte Dante scrive «stelle» o «amor». Un programma lo fa in un istante, perché per una macchina contare è la cosa più facile che esista.

Il procedimento è quello della lezione precedente, ripetuto: si spezza il testo in parole, si raggruppano quelle uguali, si conta ogni gruppo. Il risultato è una classifica: ogni parola con accanto la sua **frequenza**.

## Le parole più usate sono le più piccole

La prima sorpresa è che in cima alla classifica non ci sono le parole che ricordiamo. Ci sono «e», «che», «la», «di», «non». Succede in qualsiasi testo, in qualsiasi lingua: le **parole funzionali** sono poche e si ripetono di continuo.

La seconda sorpresa è che proprio queste parole dicono molto su chi scrive. Un autore sceglie con cura i sostantivi e gli aggettivi, ma usa le congiunzioni e le preposizioni per abitudine, senza pensarci. E le abitudini sono difficili da imitare.

Su questa osservazione si basa la **stilometria**. L'esempio più noto riguarda i *Federalist Papers*, una serie di articoli pubblicati negli Stati Uniti alla fine del Settecento sotto uno pseudonimo comune. Per alcuni di essi non era certo chi fosse l'autore tra due candidati. Nel 1964 due statistici, Frederick Mosteller e David Wallace, confrontarono la frequenza di parole comunissime nei testi di attribuzione sicura e in quelli contesi, e ne ricavarono un'attribuzione che gli storici considerano tuttora solida.

## Che cosa un conteggio non fa

Un conteggio non capisce. Non sa che «selva oscura» è una metafora e non distingue l'ironia da un'affermazione seria. Fa vedere una regolarità, e lascia a chi legge il compito di spiegarla.

È un buon modo di pensare a tutto ciò che viene dopo in questo percorso: la macchina trova schemi nei numeri, il significato resta un lavoro nostro.

## Prova tu

Torna alla [pagina iniziale](../../) e usa il contaparole. Incolla prima una strofa di una poesia che hai studiato, poi un messaggio che hai scritto oggi a un amico (senza nomi di altre persone).

Confronta i due risultati. In quale dei due testi le parole sono in media più lunghe? In quale si ripetono di più? Qual è la lettera più usata in ciascuno, e te lo aspettavi?

## Al computer

Contare le parole è un lavoro da dizionario: l'etichetta è la parola, il valore è quante volte compare.

### Contare a mano, con un ciclo

```python
testo = "la selva era oscura e la via era smarrita"
conteggio = {}

for parola in testo.split():
    conteggio[parola] = conteggio.get(parola, 0) + 1

print(conteggio["la"])
```

```text
2
```

Si parte da un dizionario vuoto, `{}`. Poi, per ogni parola, si aggiunge uno al suo conto. `get(parola, 0)` vuol dire «dammi il conto di questa parola, e se non c'è ancora dammi zero».

È lo stesso lavoro che faresti con carta e penna, mettendo una crocetta accanto a ogni parola.

### Lo stesso lavoro, già pronto

Contare è così comune che Python ha uno strumento apposta, `Counter`.

```python
from collections import Counter

testo = "la selva era oscura e la via era smarrita"
conteggio = Counter(testo.split())
print(conteggio.most_common(2))
```

```text
[('la', 2), ('era', 2)]
```

La riga con `import` prende uno strumento da una **libreria**, cioè una raccolta di codice scritto da altri e pronto da usare. `most_common(2)` restituisce le due parole più frequenti, ognuna con il suo numero.

### Pulire prima di contare

Per una macchina «Selva», «selva,» e «SELVA» sono tre parole diverse. Prima di contare bisogna ripulire.

```python
import re

testo = "Selva, selva! SELVA"
parole = re.findall("[a-zà-ù]+", testo.lower())
print(parole)
```

```text
['selva', 'selva', 'selva']
```

`lower()` porta tutto in minuscolo. Quel segno strano tra virgolette è un'**espressione regolare**: descrive una forma, in questo caso «una o più lettere di seguito». `findall` trova tutti i pezzi di testo che hanno quella forma, e la punteggiatura resta fuori.

Nei notebook conti le parole con `Counter`, ripulisci un testo con le espressioni regolari e apri una raccolta di testi già pronta con la libreria NLTK.

**Parole che ritroverai a informatica:** ciclo, dizionario, libreria, importare, espressione regolare.
