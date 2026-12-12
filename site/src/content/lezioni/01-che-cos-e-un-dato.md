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
  - "1_python_base/14_postgres.ipynb"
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

## Un numero da solo non dice niente

Prendi il numero 38. Se è una temperatura corporea, hai la febbre. Se è un'età, sei un adulto. Se è il numero di una scarpa, non sappiamo ancora nulla di interessante. Il numero è identico: cambia il **contesto**, cioè che cosa è stato misurato, con quale unità, quando e da chi.

Per questo i dati si conservano quasi sempre in **tabelle**. Ogni riga è una cosa osservata (una persona, un libro, una giornata). Ogni colonna è una caratteristica, sempre la stessa per tutte le righe. È la colonna a dare il contesto al numero.

## Prova tu

Costruisci su un foglio una tabella con cinque autori che hai studiato quest'anno. Per ognuno scrivi: nome, secolo, lingua in cui scriveva, genere principale, numero di opere che hai letto in classe.

Poi rispondi: quali colonne contengono numeri e quali categorie? Su quali ha senso calcolare una media? E c'è una colonna su cui tu e il tuo compagno di banco avete scritto cose diverse per lo stesso autore?

Se è successo, hai appena scoperto il problema più comune di chi lavora con i dati: prima di contare bisogna mettersi d'accordo su come si scrive.

## Al computer

Adesso la stessa idea, scritta in Python. Leggi piano, una riga alla volta.

### Dare un nome a un dato

In Python un dato si conserva dandogli un nome. Il nome si chiama **variabile**.

```python
nome = "Giulia"
eta = 16
altezza = 1.68
print(nome, eta, altezza)
```

```text
Giulia 16 1.68
```

Il segno `=` vuol dire «d'ora in poi questo nome indica questo valore». Qui ci sono tre **tipi** di dato: un testo, scritto tra virgolette; un numero intero; un numero con la virgola, che in Python si scrive con il punto.

### Tenere insieme le caratteristiche di una cosa

Una persona non ha una sola caratteristica. Per tenerle insieme si usa un **dizionario**: ogni valore ha la sua etichetta.

```python
autore = {"nome": "Dante", "nato": 1265, "lingua": "volgare"}
print(autore["nato"])
```

```text
1265
```

Tra le parentesi quadre scrivi l'etichetta, e Python ti dà il valore. È come cercare una parola nel vocabolario: da qui il nome.

### Dalla scheda alla tabella

Una **lista** è un elenco, scritto tra parentesi quadre. Una lista di dizionari, tutti con le stesse etichette, è una tabella: ogni dizionario è una riga, ogni etichetta è una colonna.

```python
classe = [
    {"nome": "Anna", "altezza": 162},
    {"nome": "Luca", "altezza": 175},
    {"nome": "Sara", "altezza": 174},
]
print(classe[1]["nome"])
```

```text
Luca
```

Hai letto bene: `classe[1]` è Luca, non Anna. Python comincia a contare da zero, quindi il primo della lista è `classe[0]`. All'inizio sorprende, poi diventa un'abitudine.

Le tabelle vere hanno migliaia di righe e si conservano in file **CSV**: testo semplice, una riga per ogni cosa osservata, i valori separati da virgole. In Python si leggono con una libreria che si chiama **pandas**. Da quel momento puoi fare domande alla tabella: qual è la media di questa colonna, quali righe superano un certo valore.

Nei notebook costruisci un dizionario, leggi un file CSV e interroghi una tabella con pandas.

**Parole che ritroverai a informatica:** variabile, tipo di dato, lista, dizionario, indice.
