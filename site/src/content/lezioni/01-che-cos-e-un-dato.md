---
numero: 1
titolo: "Che cos'è un dato"
sommario: "Dal censimento dei Romani ai like: un dato è un'osservazione scritta in modo che si possa confrontare con le altre."
durataVideo: 2
video: "video/01-dato.mp4"
nelVideo:
  - "Un censore romano conta i cittadini: perché scrivere le cose le rende confrontabili."
  - "Lo stesso numero, 38, che cambia significato a seconda di cosa misura."
  - "Una classe che diventa una tabella: una riga per persona, una colonna per caratteristica."
parole:
  - termine: "Dato"
    significato: "Un'osservazione registrata: un numero, una categoria, una data, un testo."
  - termine: "Variabile"
    significato: "La caratteristica che si osserva, per esempio il secolo in cui è vissuto un autore."
  - termine: "Tabella"
    significato: "Il modo più comune di ordinare i dati: le righe sono le cose osservate, le colonne le loro caratteristiche."
  - termine: "Contesto"
    significato: "Ciò che serve sapere per capire un dato: che cosa misura, quando, chi lo ha raccolto."
domande:
  - "Quali dati su di te esistono già senza che tu li abbia scritti di persona?"
  - "Un voto in pagella è un dato. Che cosa racconta e che cosa lascia fuori?"
  - "Chi decide quali caratteristiche contare e quali no? Con quali conseguenze?"
pratica:
  - "1_python_base/5_dictionaries.ipynb"
  - "1_python_base/16a_gestione_csv.ipynb"
  - "1_python_base/16_pandas.ipynb"
oltre:
  - "1_python_base/12_json.ipynb"
  - "1_python_base/7c_file_handling.ipynb"
libri:
  - libro: "pythonlearn"
    dove: "Capitolo 9, «Dizionari», e capitolo 7, «File»"
  - libro: "thinkpython"
    dove: "Capitolo 11, «Dictionaries»"
---

## L'idea

A Roma, ogni cinque anni, i cittadini si presentavano davanti ai censori e dichiaravano chi erano, quanti familiari avevano, che cosa possedevano. Da quelle dichiarazioni lo Stato ricavava chi doveva pagare, chi poteva votare e in quale gruppo, chi andava sotto le armi. Non era ancora informatica, ma era già quello che oggi chiamiamo raccolta di dati.

Un **dato** è un'osservazione messa per iscritto in una forma che permette di confrontarla con altre. «Marco è alto» è un'impressione. «Marco è alto 181 centimetri» è un dato: lo posso mettere accanto all'altezza di Giulia, fare una media, vedere chi è cresciuto di più in un anno.

I dati non sono solo numeri. Sono dati anche le **categorie** (il genere letterario di un'opera: epica, lirica, tragedia), le **date**, i **luoghi** e i **testi** stessi. Un verso dell'Eneide è un dato tanto quanto la temperatura di stamattina.

Di dati ne hai intorno più di quanti pensi, e quasi nessuno ha a che fare con un computer. Il registro di classe è una raccolta di dati: una riga per studente, una colonna per ogni giorno, e dentro presenze, assenze, voti. Lo è lo schedario di una biblioteca, dove ogni libro ha la sua scheda con autore, titolo, anno e scaffale. Lo sono i registri delle parrocchie, in cui per secoli si sono annotati battesimi, matrimoni e sepolture: gli storici li usano ancora oggi per sapere quante persone vivevano in un paese e a che età morivano.

Chi studia storia conosce già il modo giusto di guardare un dato, anche se lo chiama in un altro modo. Davanti a una **fonte** ti chiedi sempre: chi l'ha scritta? Quando? Per quale scopo? Che cosa ha lasciato fuori? Un dato va letto con le stesse domande. Il censore contava i cittadini maschi adulti, non le donne e non gli schiavi. Il numero che scriveva era esatto, eppure raccontava solo una parte di Roma. Nessun dato è «la realtà»: è sempre una scelta su che cosa guardare e su come scriverlo.

Perché ti serve? Perché oggi quasi tutto quello che fai lascia un dato: un like, una canzone ascoltata fino in fondo, un tragitto in autobus con l'abbonamento. Su quei dati qualcuno decide che cosa mostrarti, e su dati come quelli imparano i programmi di intelligenza artificiale che incontrerai più avanti nel corso. Chi sa che cos'è un dato sa anche fare le domande giuste: da dove viene questo numero? Che cosa conta e che cosa ignora? È la stessa abitudine critica che usi su un testo, portata su una tabella.

## Un numero da solo non dice niente

Prendi il numero 38. Se è una temperatura corporea, hai la febbre. Se è un'età, sei un adulto. Se è il numero di una scarpa, non sappiamo ancora nulla di interessante. Il numero è identico: cambia il **contesto**, cioè che cosa è stato misurato, con quale unità, quando e da chi.

Per questo i dati si conservano quasi sempre in **tabelle**. Ogni riga è una cosa osservata (una persona, un libro, una giornata). Ogni colonna è una caratteristica, sempre la stessa per tutte le righe. È la colonna a dare il contesto al numero.

## Prova tu

Costruisci su un foglio una tabella con cinque autori che hai studiato quest'anno. Per ognuno scrivi: nome, secolo, lingua in cui scriveva, genere principale, numero di opere che hai letto in classe.

Poi rispondi: quali colonne contengono numeri e quali categorie? Su quali ha senso calcolare una media? E c'è una colonna su cui tu e il tuo compagno di banco avete scritto cose diverse per lo stesso autore?

Se è successo, hai appena scoperto il problema più comune di chi lavora con i dati: prima di contare bisogna mettersi d'accordo su come si scrive.

## Al computer

Adesso la stessa idea, scritta in Python. Non devi installare niente: ogni riquadro di codice qui sotto si esegue dentro questa pagina. Premi il tasto «Esegui» e sotto il riquadro compare quello che il programma scrive. La prima volta ci vogliono alcuni secondi, perché la pagina deve preparare Python: aspetta con calma. Con il tasto «Modifica» puoi cambiare il codice quanto vuoi. Non puoi rompere niente: se sbagli, compare un messaggio di errore, e con il tasto «Ripristina» torni al codice di partenza.

Vai in ordine, dal primo riquadro all'ultimo, perché ognuno può usare quello che è stato preparato nei precedenti. Leggi piano, una riga alla volta.

### Dare un nome a un dato

Cominciamo dalla cosa più semplice: conservare tre dati su una persona. In Python un dato si conserva dandogli un nome. Quel nome si chiama **variabile**. Poi chiediamo al programma di mostrarci che cosa ha conservato.

```python
nome = "Giulia"
eta = 16
altezza = 1.68
print(nome, eta, altezza)
```

```text
Giulia 16 1.68
```

Il segno `=` vuol dire «d'ora in poi questo nome indica questo valore». Non è l'uguale della matematica: è più simile a un'etichetta incollata su una scatola. La parola `print` significa «scrivi»: tra le parentesi metti le cose che vuoi vedere, separate da virgole. I nomi li scegli tu, ma senza spazi e senza accenti: per questo c'è scritto `eta` e non «età».

> **Prova tu.** Premi «Modifica», metti il tuo nome al posto di `"Giulia"` (lascia le virgolette) e la tua età al posto di `16`, poi premi di nuovo «Esegui». Che cosa ti aspetti di leggere?

### Testi e numeri non sono la stessa cosa

Nel riquadro di prima c'erano tre **tipi** di dato diversi: un testo, un numero intero, un numero con la virgola. Per Python la differenza conta molto, perché con i numeri si fanno i conti e con i testi no. Chiediamogli di dirci il tipo di ciascuno, e poi vediamo che cosa cambia. Usiamo le variabili del riquadro precedente.

```python
print(type(nome))
print(type(eta))
print(type(altezza))
print(eta + 1)
print("16" + "1")
```

```text
<class 'str'>
<class 'int'>
<class 'float'>
17
161
```

`type` chiede a Python «di che tipo è questo dato?». Le risposte sono abbreviazioni inglesi: `str` è un testo (da *string*, cioè una fila di caratteri), `int` è un numero intero, `float` è un numero con la virgola, che in Python si scrive con il punto. Guarda le ultime due righe. `eta + 1` fa una somma e dà 17. `"16" + "1"` invece dà `161`: tra virgolette sono due testi, e il `+` li attacca uno all'altro come due parole.

> **Prova tu.** Premi «Modifica» e cambia l'ultima riga in `print("16" + 1)`, cioè un testo più un numero. Premi «Esegui». Compare un errore: leggilo fino all'ultima riga. Python ti sta dicendo che non sa sommare un testo e un numero. Un errore non è un guasto, è una risposta.

### Tenere insieme le caratteristiche di una cosa

Una persona, un libro o un autore non hanno una sola caratteristica. Tre variabili sparse sono scomode: meglio una scheda unica, come quelle di uno schedario. In Python la scheda si chiama **dizionario**: ogni valore ha davanti la sua etichetta.

```python
autore = {"nome": "Dante", "nato": 1265, "lingua": "volgare"}
print(autore["nato"])
print(autore)
```

```text
1265
{'nome': 'Dante', 'nato': 1265, 'lingua': 'volgare'}
```

Il dizionario si scrive tra parentesi graffe. Ogni voce ha la forma `etichetta: valore`, e le voci sono separate da virgole. Per leggere un valore scrivi il nome del dizionario e, tra parentesi quadre, l'etichetta che ti interessa. È come cercare una parola nel vocabolario: cerchi la voce e trovi la definizione. Da qui il nome.

> **Prova tu.** Premi «Modifica» e cambia la seconda riga in `print(autore["morto"])`. Premi «Esegui». Che cosa ti aspetti? Nella scheda quell'etichetta non c'è, e Python risponde con un errore che si chiama `KeyError`: «non trovo questa voce». Poi rimetti `"nato"`.

### Correggere e completare una scheda

Una scheda non è scritta una volta per tutte. Si può aggiungere una voce che mancava e correggere una voce imprecisa. Qui aggiungiamo l'anno di morte di Dante e precisiamo la lingua. Poi rileggiamo tutta la scheda, una voce per riga. La scheda `autore` è quella del riquadro precedente.

```python
autore["morto"] = 1321
autore["lingua"] = "volgare fiorentino"

for etichetta, valore in autore.items():
    print(etichetta, "->", valore)
```

```text
nome -> Dante
nato -> 1265
lingua -> volgare fiorentino
morto -> 1321
```

Le prime due righe usano lo stesso `=` di prima. Se l'etichetta non c'era, viene aggiunta. Se c'era già, il valore vecchio viene sostituito. Le ultime due righe sono una novità che ritroverai nella prossima lezione: `for` vuol dire «per ogni». Si legge così: per ogni voce della scheda, scrivi l'etichetta, una freccia e il valore. La riga spostata a destra è quella che viene ripetuta.

> **Prova tu.** Premi «Modifica» e aggiungi, subito sotto la seconda riga, una voce nuova: `autore["opera"] = "Commedia"`. Premi «Esegui». Quante righe ti aspetti adesso?

### Dalla scheda alla tabella

Una scheda descrive una sola cosa. Per descriverne tante servono tante schede, tutte fatte allo stesso modo. Una **lista** è un elenco, scritto tra parentesi quadre. Una lista di dizionari con le stesse etichette è una tabella: ogni dizionario è una riga, ogni etichetta è una colonna.

```python
classe = [
    {"nome": "Anna", "altezza": 162},
    {"nome": "Luca", "altezza": 175},
    {"nome": "Sara", "altezza": 173},
]
print(len(classe))
print(classe[1]["nome"])
```

```text
3
Luca
```

`len` conta quanti elementi ha la lista: tre persone. Poi hai letto bene: `classe[1]` è Luca, non Anna. Python comincia a contare da zero, quindi il primo della lista è `classe[0]`. Il numero tra parentesi quadre si chiama **indice**. All'inizio sorprende, poi diventa un'abitudine.

> **Prova tu.** Premi «Modifica» e cambia l'ultima riga per far scrivere il nome di Anna. Poi prova con `classe[3]` e premi «Esegui». Le persone sono tre: perché Python dice che l'indice è «fuori dalla lista»?

### Fare una domanda alla tabella

Una tabella serve a rispondere a domande. Proviamo con la più classica: qual è l'altezza media? Il metodo è quello che useresti a mano. Scorri le righe una alla volta, sommi le altezze, alla fine dividi per il numero di persone. La tabella `classe` è quella del riquadro precedente.

```python
totale = 0
for persona in classe:
    print(persona["nome"], persona["altezza"])
    totale = totale + persona["altezza"]

print("Media:", totale / len(classe))
```

```text
Anna 162
Luca 175
Sara 173
Media: 170.0
```

`totale` parte da zero, come un foglio bianco su cui fare la somma. A ogni giro `persona` è una riga diversa della tabella, cioè una scheda. La riga `totale = totale + ...` si legge da destra: prendi il totale di adesso, aggiungi l'altezza di questa persona, e chiama `totale` il risultato. Il segno `/` è la divisione.

> **Prova tu.** Torna al riquadro precedente, premi «Modifica» e aggiungi una quarta persona, copiando una riga e cambiando nome e altezza. Premi «Esegui» lì e poi di nuovo qui. La media è cambiata come ti aspettavi?

### Una tabella scritta come testo: il CSV

Le tabelle vere hanno migliaia di righe, e nessuno le scrive con graffe e virgolette. Si conservano in file **CSV**: testo semplice, una riga per ogni cosa osservata, i valori separati da virgole. La prima riga contiene i nomi delle colonne. Qui il testo lo scriviamo dentro il programma, e chiediamo a una **libreria** di nome **[pandas](https://pandas.pydata.org/)** di trasformarlo in una tabella. Una libreria è una raccolta di strumenti già pronti, scritti da altri.

```python
import io
import pandas as pd

testo_csv = """autore,nato,lingua,genere,opere_lette
Catullo,-84,latino,lirica,2
Virgilio,-70,latino,epica,1
Orazio,-65,latino,lirica,3
Dante,1265,volgare,poema,1
Petrarca,1304,volgare,lirica,3
Boccaccio,1313,volgare,novella,2
"""
tabella = pd.read_csv(io.StringIO(testo_csv))
print(tabella)
```

```text
      autore  nato   lingua   genere  opere_lette
0    Catullo   -84   latino   lirica            2
1   Virgilio   -70   latino    epica            1
2     Orazio   -65   latino   lirica            3
3      Dante  1265  volgare    poema            1
4   Petrarca  1304  volgare   lirica            3
5  Boccaccio  1313  volgare  novella            2
```

`import` vuol dire «vai a prendere questi strumenti». Le tre virgolette `"""` aprono e chiudono un testo lungo più righe. L'ultima istruzione legge quel testo come se fosse un file e ne fa una tabella: `io.StringIO` serve solo a far credere a pandas che il testo sia un file. I numeri a sinistra, da 0 a 5, li ha aggiunti pandas: sono gli indici delle righe. Nota anche una scelta: gli anni avanti Cristo sono scritti con il meno davanti. È un accordo su come si scrive, proprio come nell'esercizio su carta.

> **Prova tu.** Premi «Modifica» e aggiungi una riga con un autore che hai studiato, per esempio `Leopardi,1798,italiano,lirica,4`, subito sotto quella di Boccaccio. Rispetta l'ordine delle colonne e non mettere spazi dopo le virgole. Premi «Esegui» e controlla che la tabella abbia una riga in più.

### Interrogare la tabella con pandas

Ora che la tabella esiste, le domande diventano brevissime. Non serve più scorrere le righe a mano come abbiamo fatto con le altezze: pandas lo fa per noi. Facciamo tre domande alla `tabella` del riquadro precedente: quanti autori ci sono, quante opere abbiamo letto in media per autore, qual è l'anno di nascita più antico.

```python
print(len(tabella))
print(tabella["opere_lette"].mean())
print(tabella["nato"].min())
```

```text
6
2.0
-84
```

`tabella["opere_lette"]` prende una colonna intera, con la stessa scrittura che usavi per leggere una voce del dizionario. Il punto seguito da una parola chiede di fare un'operazione su quella colonna: `mean` è la media, `min` è il valore più piccolo. Il più piccolo è -84, cioè l'84 avanti Cristo, l'anno di Catullo.

> **Prova tu.** Premi «Modifica» e sostituisci `min` con `max`. Che anno ti aspetti? Poi prova a chiedere la media della colonna `"lingua"`. Compare un errore: ha senso fare la media di parole? È la stessa domanda che ti sei fatto su carta.

### Scegliere solo alcune righe

Spesso non interessa tutta la tabella, ma solo una parte: gli autori latini, i libri di un certo secolo, gli studenti di una classe. Questa operazione si chiama **filtro**. Si scrive una condizione, e pandas tiene solo le righe che la rispettano.

```python
latini = tabella[tabella["lingua"] == "latino"]
print(latini)
```

```text
     autore  nato  lingua  genere  opere_lette
0   Catullo   -84  latino  lirica            2
1  Virgilio   -70  latino   epica            1
2    Orazio   -65  latino  lirica            3
```

Il doppio uguale `==` è una domanda: «la lingua è uguale a latino?». Un uguale solo, invece, dà un nome a qualcosa, come hai visto all'inizio. Pandas fa la domanda a ogni riga e tiene quelle per cui la risposta è sì. Il risultato è una nuova tabella più piccola, a cui abbiamo dato il nome `latini`.

> **Prova tu.** Premi «Modifica» e cambia la condizione in `tabella["opere_lette"] >= 2`, cioè «almeno due opere lette». Quante righe ti aspetti? Poi prova `tabella["nato"] < 0`: chi resta?

### Dalla tabella al grafico

Una colonna di numeri si legge a fatica. Un disegno si capisce a colpo d'occhio. Chiudiamo con un grafico a barre: una barra per autore, alta quanto il numero di opere lette. Usiamo un'altra libreria, **[matplotlib](https://matplotlib.org/)**, che serve a disegnare. La prima volta può metterci qualche secondo in più.

```python
import matplotlib.pyplot as plt

plt.bar(tabella["autore"], tabella["opere_lette"])
plt.title("Opere lette in classe")
plt.show()
```

`plt.bar` disegna le barre: prima dici che cosa scrivere sotto ciascuna (la colonna degli autori), poi quanto deve essere alta (la colonna delle opere). `plt.title` mette il titolo e `plt.show` mostra il disegno. Hai appena fatto il percorso completo di chi lavora con i dati: raccoglierli, metterli in tabella, interrogarli, mostrarli.

> **Prova tu.** Premi «Modifica» e cambia il titolo del grafico. Poi sostituisci `tabella["opere_lette"]` con `tabella["nato"]` e premi «Esegui». Perché alcune barre vanno verso il basso?

Se vuoi andare oltre, in fondo alla pagina trovi i notebook completi: lì ci sono più esempi sui dizionari, sui file CSV veri e su pandas, e un altro modo molto diffuso di scrivere i dati, che si chiama JSON.

**Parole che ritroverai a informatica:** variabile, tipo di dato, stringa, lista, dizionario, indice, libreria, filtro.
