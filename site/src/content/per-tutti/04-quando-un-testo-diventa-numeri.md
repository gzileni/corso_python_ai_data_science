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
approfondimenti:
  - "1_python_base/1_string_operations.ipynb"
  - "1_python_base/6_counters.ipynb"
  - "1_python_base/9_regex.ipynb"
  - "1_python_base/13_nltk_corpus.ipynb"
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
