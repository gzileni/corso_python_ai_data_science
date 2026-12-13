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

Facciamolo una volta a mano, con una frase corta: «la selva era oscura e la via era smarrita». Scrivi le parole in colonna e metti una crocetta ogni volta che ne incontri una. Alla fine «la» ha due crocette, «era» ne ha due, tutte le altre una. Le parole in tutto sono nove, ma le parole diverse sono sette. Ogni crocetta è un'**occorrenza**. Un programma fa esattamente questo, solo che non si stanca e non perde il segno.

## Un'idea più vecchia dei computer

Contare le parole non è un'invenzione degli informatici. È un lavoro che gli studiosi di lettere fanno da secoli, e ha un nome: **concordanza**. Una concordanza è l'elenco di tutte le parole di un'opera, ognuna con i passi in cui compare. Nel Duecento, a Parigi, un gruppo di frati domenicani ne compilò una per tutta la Bibbia, a mano, scheda dopo scheda.

Anche il primo grande incontro tra computer e testi nacque da un problema umanistico. Nel 1949 un gesuita italiano, padre Roberto Busa, voleva schedare tutte le parole usate da Tommaso d'Aquino: milioni di parole. Chiese aiuto all'IBM, che allora costruiva macchine per fare calcoli. Il lavoro durò circa trent'anni. Oggi lo stesso conteggio richiede pochi secondi, e tra poco lo farai anche tu.

## Le parole più usate sono le più piccole

La prima sorpresa è che in cima alla classifica non ci sono le parole che ricordiamo. Ci sono «e», «che», «la», «di», «non». Succede in qualsiasi testo, in qualsiasi lingua: le **parole funzionali** sono poche e si ripetono di continuo.

La seconda sorpresa è che proprio queste parole dicono molto su chi scrive. Un autore sceglie con cura i sostantivi e gli aggettivi, ma usa le congiunzioni e le preposizioni per abitudine, senza pensarci. E le abitudini sono difficili da imitare.

Su questa osservazione si basa la **stilometria**. L'esempio più noto riguarda i *Federalist Papers*, una serie di articoli pubblicati negli Stati Uniti alla fine del Settecento sotto uno pseudonimo comune. Per alcuni di essi non era certo chi fosse l'autore tra due candidati. Nel 1964 due statistici, Frederick Mosteller e David Wallace, confrontarono la frequenza di parole comunissime nei testi di attribuzione sicura e in quelli contesi, e ne ricavarono un'attribuzione che gli storici considerano tuttora solida.

Qualcosa di simile lo fai già a orecchio. Quando studi una figura retorica come l'anafora o il polisindeto, stai notando una ripetizione. Dire che nell'*Infinito* di Leopardi la congiunzione «e» torna con insistenza è già un'osservazione di frequenza. Il conteggio la rende precisa e permette di confrontarla con altri testi.

## Che cosa un conteggio non fa

Un conteggio non capisce. Non sa che «selva oscura» è una metafora e non distingue l'ironia da un'affermazione seria. Fa vedere una regolarità, e lascia a chi legge il compito di spiegarla.

È un buon modo di pensare a tutto ciò che viene dopo in questo percorso: la macchina trova schemi nei numeri, il significato resta un lavoro nostro.

## Perché ti serve

Molti strumenti che usi ogni giorno partono da qui. Un motore di ricerca decide quali pagine mostrarti anche guardando quali parole contengono e quante volte. Il filtro che sposta la pubblicità nella posta indesiderata conta le parole tipiche dei messaggi truffa. I programmi che scrivono testi, di cui parleremo più avanti, hanno imparato da enormi raccolte di frasi quali parole tendono a seguirne altre.

Tutti cominciano con lo stesso gesto: trasformare un testo in numeri. Se sai come si fa, sai anche che cosa questi strumenti possono vedere e che cosa no. E hai un attrezzo in più per le tue materie: prima di sostenere che un autore «usa spesso» una parola, puoi andare a controllare.

## Prova tu

Torna alla [pagina iniziale](../../) e usa il contaparole. Incolla prima una strofa di una poesia che hai studiato, poi un messaggio che hai scritto oggi a un amico (senza nomi di altre persone).

Confronta i due risultati. In quale dei due testi le parole sono in media più lunghe? In quale si ripetono di più? Qual è la lettera più usata in ciascuno, e te lo aspettavi?

## Al computer

Qui sotto rifai, un passo alla volta, quello che fa il contaparole. Il codice non è solo da leggere: ogni riquadro ha un tasto «Esegui» che lo fa funzionare dentro questa pagina. La prima volta ci vogliono alcuni secondi, perché la pagina deve caricare Python. Con «Modifica» puoi cambiare tutto quello che vuoi, senza paura: non si rompe niente, e ricaricando la pagina torna tutto com'era.

Esegui i riquadri nell'ordine in cui li trovi, perché quelli più in basso usano i nomi creati in quelli più in alto.

### Contare a mano, con un ciclo

Cominciamo dalle crocette. Ci serve un posto dove segnare, per ogni parola, quante volte l'abbiamo vista. In Python questo posto è un **dizionario**: un elenco di coppie, in cui a ogni etichetta corrisponde un valore. Qui l'etichetta è la parola e il valore è il suo conto.

```python
testo = "la selva era oscura e la via era smarrita"
conteggio = {}

for parola in testo.split():
    conteggio[parola] = conteggio.get(parola, 0) + 1

print(conteggio)
print(conteggio["la"])
```

```text
{'la': 2, 'selva': 1, 'era': 2, 'oscura': 1, 'e': 1, 'via': 1, 'smarrita': 1}
2
```

Si parte da un dizionario vuoto, `{}`. Il **ciclo** `for` prende le parole una alla volta. Per ognuna aggiunge uno al suo conto: `get(parola, 0)` vuol dire «dammi il conto di questa parola, e se non c'è ancora dammi zero». Alla fine `conteggio["la"]` legge il valore che sta sotto l'etichetta «la».

> **Prova tu.** Premi «Modifica» e aggiungi in fondo alla frase le parole `e la notte`. Prima di premere «Esegui», scrivi su un foglio quali conti cambieranno. Poi chiedi `conteggio["luna"]` e leggi l'errore: che cosa succede quando l'etichetta non esiste?

### Lo stesso lavoro, già pronto

Contare è un bisogno così comune che qualcuno ha già scritto il codice per farlo. Si chiama `Counter`, in italiano «contatore». Non fa parte delle parole di base di Python: va preso da una **libreria**, cioè una raccolta di codice scritto da altri e pronto da usare. Usiamo lo stesso `testo` del riquadro precedente.

```python
from collections import Counter

conteggio = Counter(testo.split())
print(conteggio.most_common(2))
print(conteggio["selva"])
print(conteggio["luna"])
```

```text
[('la', 2), ('era', 2)]
1
0
```

La riga con `import` va a prendere `Counter` dalla libreria `collections`. Poi una riga sola fa tutto il lavoro del ciclo di prima. `most_common(2)` restituisce le due parole più frequenti, ognuna con il suo numero. E c'è una comodità: se chiedi una parola che non c'è, `Counter` risponde zero invece di dare errore.

> **Prova tu.** Premi «Modifica» e cambia `most_common(2)` in `most_common(4)`. Che cosa ti aspetti? Poi togli il numero e lascia `most_common()`: quante righe compaiono?

### Pulire prima di contare

C'è un problema che a mano non avresti. Tu sai che «Selva», «selva!» e «SELVA» sono la stessa parola. Per una macchina sono tre scritte diverse. Prima di contare bisogna ripulire il testo: tutto in minuscolo, e via la punteggiatura.

```python
import re

prova = "Selva, selva! SELVA"
print(prova.split())
pulite = re.findall("[a-zà-ù]+", prova.lower())
print(pulite)
```

```text
['Selva,', 'selva!', 'SELVA']
['selva', 'selva', 'selva']
```

La prima uscita mostra il guaio: `split()` taglia solo agli spazi, e la virgola resta attaccata alla parola. Nella seconda, `lower()` porta tutto in minuscolo. Quel segno strano tra virgolette è un'**espressione regolare**: non indica una parola precisa, descrive una forma. Qui dice «una o più lettere di seguito, dalla a alla z, comprese le accentate». `findall` trova tutti i pezzi di testo che hanno quella forma, e la punteggiatura resta fuori.

> **Prova tu.** Premi «Modifica» e togli `.lower()` dalla penultima riga. Quali parole sopravvivono, e quali pezzi spariscono? Poi rimettilo e scrivi tra le virgolette di `prova` una frase tua, piena di punti e virgole.

### Un testo vero

Ora abbiamo gli attrezzi per un testo vero: i primi dodici versi dell'*Inferno*. Per scrivere un testo su più righe si usano tre virgolette all'inizio e tre alla fine. Poi lo ripuliamo come nel riquadro precedente e contiamo le parole.

```python
inferno = """Nel mezzo del cammin di nostra vita
mi ritrovai per una selva oscura,
ché la diritta via era smarrita.
Ahi quanto a dir qual era è cosa dura
esta selva selvaggia e aspra e forte
che nel pensier rinova la paura!
Tant'è amara che poco è più morte;
ma per trattar del ben ch'i' vi trovai,
dirò de l'altre cose ch'i' v'ho scorte.
Io non so ben ridir com'i' v'intrai,
tant'era pien di sonno a quel punto
che la verace via abbandonai."""

parole = re.findall("[a-zà-ù]+", inferno.lower())
print("Parole:", len(parole))
print("Parole diverse:", len(set(parole)))
```

```text
Parole: 90
Parole diverse: 68
```

`parole` è la lista di tutte le parole, ripulite e in minuscolo. `set(parole)` è l'**insieme** che hai visto nella lezione precedente: tiene una sola copia di ogni parola. Su novanta parole, sessantotto sono diverse. Nota che l'apostrofo non è una lettera, quindi «ch'i'» viene diviso in due pezzi, «ch» e «i». È una scelta discutibile, e l'ha fatta chi ha scritto la regola, non la macchina.

> **Prova tu.** Premi «Modifica» e sostituisci i versi con una poesia che conosci, o con il testo di una canzone. Prima di premere «Esegui», prova a indovinare: le parole diverse saranno più o meno di tre quarti del totale?

### La classifica

Mettiamo insieme i pezzi. La lista `parole` del riquadro precedente va dentro `Counter`, e chiediamo le cinque parole più frequenti.

```python
classifica = Counter(parole)
print(classifica.most_common(5))
print(classifica["selva"])
print(classifica["paura"])
```

```text
[('la', 3), ('era', 3), ('è', 3), ('che', 3), ('i', 3)]
2
1
```

Ecco la sorpresa di cui parlava il video. In cima non ci sono «selva», «paura» o «morte», le parole che tutti ricordano. Ci sono «la», «era», «è», «che» e quella «i» che sta per «io». Le parole che portano il significato compaiono una o due volte. Quando più parole hanno lo stesso numero, `Counter` le elenca nell'ordine in cui le ha incontrate.

> **Prova tu.** Premi «Modifica» e chiedi il conto di altre parole: `"via"`, `"vita"`, `"amore"`. Quale ti aspetti a zero? Poi cambia il 5 in 15 e guarda dove compare la prima parola «piena».

### Contare le lettere

`Counter` non conta solo parole: conta qualsiasi cosa gli dai in fila. Se gli dai una stringa, conta i caratteri uno per uno. Proviamo con le vocali, e per vedere meglio il risultato disegniamo una barra per ciascuna.

```python
lettere = Counter(inferno.lower())

for vocale in "aeiou":
    print(vocale, "#" * lettere[vocale], lettere[vocale])
```

```text
a ################################################# 49
e ################################# 33
i ############################### 31
o ####################### 23
u ######## 8
```

Il ciclo `for` questa volta scorre una stringa, quindi prende una lettera alla volta. La novità è `"#" * lettere[vocale]`: moltiplicare un testo per un numero vuol dire ripeterlo tante volte. Così nasce un piccolo grafico fatto di caratteri. Le vocali accentate, come «è» e «ò», qui non sono contate, perché per Python sono caratteri diversi.

> **Prova tu.** Premi «Modifica» e cambia `"aeiou"` in `"aeioulnrst"`. Quale consonante batte quale vocale? Poi sostituisci `"#"` con un altro carattere, per esempio `"="`.

### Togliere le parole vuote

Se ci interessa l'argomento di un testo, le parole piccole danno fastidio. Chi fa questo mestiere le chiama **parole vuote** e le toglie prima di contare. Scriviamo noi un piccolo elenco e teniamo solo le parole che non ne fanno parte.

```python
parole_vuote = {"e", "è", "che", "ché", "la", "il", "l", "i", "di", "del", "de",
                "nel", "per", "a", "una", "mi", "vi", "v", "ch", "ma", "ho", "io",
                "non", "com", "era", "più", "qual", "quel", "quanto", "so", "tant"}
piene = []
for parola in parole:
    if parola not in parole_vuote:
        piene.append(parola)

print(len(piene))
print(Counter(piene).most_common(3))
```

```text
41
[('selva', 2), ('via', 2), ('ben', 2)]
```

Si parte da una lista vuota, `piene`. Il ciclo guarda ogni parola, e la riga con `if` pone una condizione: «se la parola non è tra quelle vuote, aggiungila». Delle novanta parole ne restano quarantuno: più della metà del testo era fatto di parole piccole. Adesso in cima ci sono «selva» e «via», che è proprio ciò di cui parlano questi versi.

> **Prova tu.** Premi «Modifica» e togli `"era"` dall'elenco delle parole vuote. Come cambia la classifica? Decidere che cosa è «vuoto» è una scelta di chi studia il testo: il verbo essere, per te, porta significato oppure no?

### Cercare una forma, non una parola

Le espressioni regolari servono anche a cercare. Con una regola puoi trovare tutte le parole che cominciano allo stesso modo, oppure tutti gli anni citati in un testo di storia. Nel primo esempio usiamo ancora `inferno`.

```python
print(re.findall("selv[a-zà-ù]+", inferno.lower()))

storia = "Dante nacque nel 1265 e morì nel 1321. La Commedia fu stampata nel 1472."
print(re.findall("[0-9]{4}", storia))
```

```text
['selva', 'selva', 'selvaggia']
['1265', '1321', '1472']
```

La prima regola dice: le lettere «selv», seguite da una o più lettere qualsiasi. Trova «selva» due volte e anche «selvaggia», che ha la stessa radice. La seconda regola dice: una cifra da 0 a 9, ripetuta esattamente quattro volte. È un modo veloce per tirare fuori le date da una pagina.

> **Prova tu.** Premi «Modifica» e cambia `"selv"` in `"smarr"` oppure in `"pa"`. Che cosa ti aspetti? Poi aggiungi alla frase di storia un numero di tre cifre, come 800, e controlla se la regola lo trova.

### Un secondo autore

Per fare un confronto serve un altro testo. Prendiamo *L'infinito* di Leopardi, quasi per intero, e lo prepariamo come abbiamo fatto con Dante.

```python
leopardi = """Sempre caro mi fu quest'ermo colle,
e questa siepe, che da tanta parte
dell'ultimo orizzonte il guardo esclude.
Ma sedendo e mirando, interminati
spazi di là da quella, e sovrumani
silenzi, e profondissima quiete
io nel pensier mi fingo; ove per poco
il cor non si spaura. E come il vento
odo stormir tra queste piante, io quello
infinito silenzio a questa voce
vo comparando: e mi sovvien l'eterno,
e le morte stagioni, e la presente
e viva, e il suon di lei."""

parole_leopardi = re.findall("[a-zà-ù]+", leopardi.lower())
print(len(parole_leopardi))
print(Counter(parole_leopardi).most_common(3))
```

```text
86
[('e', 10), ('il', 4), ('mi', 3)]
```

I due brani hanno quasi la stessa lunghezza: novanta parole Dante, ottantasei Leopardi. Questo ci fa comodo, perché potremo confrontare i conti così come sono. E c'è già qualcosa che salta all'occhio: la congiunzione «e» compare dieci volte.

> **Prova tu.** Premi «Modifica» e cambia `most_common(3)` in `most_common(8)`. Tra le prime otto parole ce n'è almeno una «piena»?

### Due autori a confronto

Ora mettiamo i due autori uno accanto all'altro. Scegliamo quattro parole piccolissime, di quelle che si usano senza pensarci, e guardiamo quante volte le usa ciascuno. Servono `parole` e `parole_leopardi`, create nei riquadri precedenti.

```python
conta_dante = Counter(parole)
conta_leopardi = Counter(parole_leopardi)

for parola in ["e", "che", "il", "la"]:
    print(parola, conta_dante[parola], conta_leopardi[parola])
```

```text
e 2 10
che 3 1
il 0 4
la 3 1
```

In ogni riga il primo numero è di Dante, il secondo di Leopardi. In questi versi Leopardi lega le frasi con «e», Dante preferisce «che». A scuola questa insistenza sulla «e» si chiama polisindeto: qui la vedi misurata. Attenzione però: una dozzina di versi è troppo poco per dire qualcosa su un autore. Chi fa stilometria lavora su opere intere. Il metodo, però, è proprio questo.

> **Prova tu.** Premi «Modifica» e aggiungi alla lista altre parole piccole: `"di"`, `"non"`, `"mi"`, `"per"`. Su quali i due autori si somigliano? Poi aggiungi una parola «piena» come `"pensier"`: te lo aspettavi?

Hai contato le parole a mano e con `Counter`, hai ripulito un testo con le espressioni regolari e hai confrontato due autori. Se vuoi andare oltre, in fondo alla pagina trovi i notebook completi: lì si apre anche una raccolta di testi già pronta, con la libreria [NLTK](https://www.nltk.org/).

**Parole che ritroverai a informatica:** ciclo, dizionario, libreria, importare, espressione regolare, insieme, condizione, parole vuote (in inglese *stop words*).
