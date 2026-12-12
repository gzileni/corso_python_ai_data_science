---
numero: 2
titolo: "Che cos'è un algoritmo"
sommario: "Una serie di passi così precisi che chiunque, anche una macchina, può eseguirli senza capire perché funzionano."
durataVideo: 2
video: "video/02-algoritmo.mp4"
nelVideo:
  - "Una ricetta eseguita alla lettera: che cosa succede quando un passo è vago."
  - "Il metodo di Euclide per il massimo comun divisore, eseguito su due numeri."
  - "Lo stesso metodo consegnato a una macchina, che lo ripete senza stancarsi."
parole:
  - termine: "Algoritmo"
    significato: "Una sequenza finita di istruzioni precise che porta da un problema alla sua soluzione."
  - termine: "Input e output"
    significato: "Ciò che l'algoritmo riceve all'inizio e ciò che restituisce alla fine."
  - termine: "Passo"
    significato: "Una singola istruzione, così semplice da non lasciare dubbi su come eseguirla."
  - termine: "Programma"
    significato: "Un algoritmo scritto in un linguaggio che un computer sa eseguire."
domande:
  - "Quali algoritmi esegui ogni giorno senza chiamarli così?"
  - "Un algoritmo può essere ingiusto? Di chi è la responsabilità, se lo è?"
  - "Che differenza c'è tra seguire una regola e capirla?"
pratica:
  - "1_python_base/0b_function.ipynb"
  - "3_data_science/3_tsp_problem_complete.ipynb"
oltre:
  - "1_python_base/0a_eccezioni.ipynb"
  - "1_python_base/7a_classi.ipynb"
  - "1_python_base/7b_variabili_funzioni_multi_tipi.ipynb"
  - "1_python_base/0c_funzioni_asincrone.ipynb"
  - "3_data_science/1_analisi_grafi.ipynb"
  - "3_data_science/2_grafo_paesi_wikipedia.ipynb"
libri:
  - libro: "pythonlearn"
    dove: "Capitolo 1, «Perché dovresti imparare a programmare?», capitolo 4, «Funzioni», e capitolo 5, «Iterazione»"
  - libro: "thinkpython"
    dove: "Capitolo 3, «Functions»"
---

## L'idea

La parola *algoritmo* viene dal nome di un matematico persiano del IX secolo, al-Khwarizmi, che lavorava a Baghdad: nelle traduzioni latine dei suoi libri il nome diventò *Algoritmi*, e da lì è arrivato fino a noi. Ma gli algoritmi sono più antichi della parola.

Un **algoritmo** è un elenco di passi che porta da un problema alla sua soluzione. Ha tre qualità: ogni passo è preciso e non lascia spazio a interpretazioni; i passi prima o poi finiscono; partendo dagli stessi dati si arriva sempre allo stesso risultato.

Una ricetta ci somiglia, ma spesso bara: «sale quanto basta» va bene per una persona, non per una macchina. Un algoritmo non può dire «quanto basta».

## Un algoritmo di ventitré secoli fa

Negli *Elementi* di Euclide, al libro VII, c'è un metodo per trovare il massimo comun divisore di due numeri. Funziona così: dividi il più grande per il più piccolo e guarda il resto. Se il resto è zero, il più piccolo è la risposta. Altrimenti ricomincia, usando il più piccolo e il resto.

Proviamo con 48 e 18.

1. 48 diviso 18 fa 2, con resto 12. Il resto non è zero: continuo con 18 e 12.
2. 18 diviso 12 fa 1, con resto 6. Continuo con 12 e 6.
3. 12 diviso 6 fa 2, con resto 0. Mi fermo.

Il massimo comun divisore è 6. Per arrivarci non serve intuito e non serve nemmeno sapere perché il metodo funziona: basta eseguire. È questo che rende un algoritmo adatto a una macchina.

## Prova tu

Scrivi le istruzioni per mettere in ordine alfabetico cinque libri su uno scaffale, pensando che le eseguirà qualcuno che obbedisce alla lettera e non conosce l'alfabeto a memoria (ha solo una striscia con le lettere in ordine).

Scambia il foglio con un compagno ed eseguite le istruzioni dell'altro senza aggiungere niente di vostro. Dove vi siete bloccati? Ogni punto in cui avete dovuto «capire che cosa intendeva» è un passo che una macchina non avrebbe saputo fare.

## Al computer

Quasi tutti i programmi si costruiscono con tre mattoni: eseguire i passi **uno dopo l'altro**, **scegliere** in base a una condizione, **ripetere** finché serve. Il metodo di Euclide li usa tutti e tre, e in Python sta in cinque righe.

```python
def mcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

print(mcd(48, 18))
```

Il programma scrive `6`. La parola `while` vuol dire «finché»: finché il resto non è zero, ricomincia. Il segno `%` calcola il resto della divisione. E `def` dà un nome all'algoritmo: da quel momento `mcd` è una **funzione**, e si può riusare con qualsiasi coppia di numeri senza riscrivere i passi.

Nei notebook scrivi le tue prime funzioni. Poi incontri un problema famoso, quello del commesso viaggiatore: trovare il giro più breve che tocca un certo numero di città. È facile da enunciare e molto costoso da risolvere, e fa capire che non tutti gli algoritmi sono veloci come quello di Euclide.
