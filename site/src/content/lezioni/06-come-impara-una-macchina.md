---
numero: 6
titolo: "Come impara una macchina"
sommario: "Non le si scrivono le regole: le si mostrano esempi, e le regole se le ricava da sola. Con tutti i limiti degli esempi che ha visto."
durataVideo: 3
video: "video/06-macchina-impara.mp4"
nelVideo:
  - "Due modi di insegnare a riconoscere la posta indesiderata: scrivere le regole o mostrare esempi."
  - "Gli esempi divisi in due mucchi: quelli per studiare e quelli per la verifica."
  - "I due errori possibili, e perché non pesano allo stesso modo."
parole:
  - termine: "Apprendimento automatico"
    significato: "Costruire un programma mostrandogli esempi invece di scrivergli le regole. In inglese, machine learning."
  - termine: "Modello"
    significato: "Ciò che resta dopo l'addestramento: la regola che la macchina ha ricavato dagli esempi."
  - termine: "Addestramento e verifica"
    significato: "Gli esempi usati per imparare e quelli, tenuti da parte, usati per controllare se ha imparato davvero."
  - termine: "Falso positivo, falso negativo"
    significato: "Dire sì quando era no, e dire no quando era sì."
domande:
  - "Imparare dagli esempi è il modo in cui hai imparato a parlare. In che cosa la macchina fa diversamente da te?"
  - "Se gli esempi del passato contengono un'ingiustizia, che cosa impara la macchina?"
  - "In quali decisioni non accetteresti un errore, nemmeno raro?"
pratica:
  - "3_data_science/7_machine_learning.ipynb"
  - "3_data_science/10_regressione_logistica.ipynb"
  - "3_data_science/11_kmeans_clustering.ipynb"
oltre:
  - "3_data_science/8_ml_regressione_ols.ipynb"
  - "3_data_science/9_ml_regressione_ridge.ipynb"
libri:
  - libro: "ml-workshop"
    dove: "Capitolo 1, «Introduction to Scikit-Learn»; capitolo 2, sull'apprendimento senza etichette; capitolo 3, su come dividere gli esempi e misurare gli errori"
---

## L'idea

Nella lezione sugli algoritmi una persona scriveva i passi e la macchina li eseguiva. Per alcuni problemi, però, i passi non li sa scrivere nessuno. Prova a elencare le regole per riconoscere un messaggio di posta indesiderata: per ogni regola che trovi, esiste un messaggio che la aggira.

L'**apprendimento automatico** ribalta il metodo. Invece delle regole, si danno alla macchina migliaia di esempi già classificati: questi messaggi sono indesiderati, questi no. La macchina cerca che cosa distingue i due gruppi e ne ricava una regola sua, che chiamiamo **modello**.

## Studiare non è copiare le soluzioni

Come si capisce se ha imparato davvero? Nello stesso modo in cui lo si capisce a scuola: con una verifica su esercizi che non ha mai visto.

Per questo gli esempi vengono divisi in due mucchi. Il primo serve per l'**addestramento**. Il secondo resta chiuso in un cassetto e si usa solo alla fine, per la **verifica**. Un modello che risponde bene solo agli esempi su cui ha studiato è come uno studente che ha imparato a memoria le soluzioni: prende dieci sul compito già visto e si perde davanti a uno nuovo.

## Due modi di sbagliare

Un filtro per la posta può sbagliare in due direzioni. Può mettere tra gli indesiderati un messaggio buono (**falso positivo**) o lasciar passare un messaggio indesiderato (**falso negativo**).

I due errori non costano uguale, e quale sia il peggiore dipende dal caso. Per la posta, perdere una mail importante è più grave che riceverne una di pubblicità. Per un esame medico che cerca una malattia seria vale il contrario: è meglio un allarme in più, da controllare, che una malattia non vista.

Nessun modello azzera entrambi gli errori. Chi lo costruisce sceglie quale ridurre, e quella scelta non è tecnica: è una decisione su che cosa conta di più.

## Impara quello che c'è negli esempi

Un modello non sa nulla del mondo oltre agli esempi che ha ricevuto. Se gli esempi sono pochi, vecchi o sbilanciati, il modello lo sarà nello stesso modo, e lo sarà con l'aria sicura di una macchina.

## Prova tu

Un compagno pensa una regola segreta per dividere gli oggetti in «sì» e «no» (per esempio: è «sì» tutto ciò che contiene metallo). Senza dirla, classifica dieci oggetti dell'aula.

Il resto della classe osserva i dieci esempi e prova a classificare altri cinque oggetti. Quanti ne avete indovinati? Poi provate a dire la regola a parole: è la stessa che aveva in mente lui, o una diversa che funzionava sugli stessi esempi?

## Al computer

In Python l'apprendimento automatico si fa con una libreria che si chiama **scikit-learn**. Bastano poche righe per vedere una macchina che impara.

### Un modello piccolissimo

Sei studenti. Di ognuno sappiamo quante ore ha studiato e se è stato promosso: 1 vuol dire sì, 0 vuol dire no.

```python
from sklearn.tree import DecisionTreeClassifier

ore_di_studio = [[1], [2], [3], [6], [7], [8]]
promosso = [0, 0, 0, 1, 1, 1]

modello = DecisionTreeClassifier()
modello.fit(ore_di_studio, promosso)

print(modello.predict([[5]]))
```

```text
[1]
```

`fit` è il momento in cui la macchina studia gli esempi. `predict` è la domanda: «e chi ha studiato 5 ore?». La risposta è 1, promosso.

Nessuno ha scritto la regola «sopra le quattro ore e mezza sei promosso». Il modello l'ha ricavata dagli esempi. E qui si vede anche il limite: con sei esempi soli, quella regola vale poco. Chi ha studiato 4 ore? Il modello risponde comunque, con la stessa sicurezza.

Le ore di studio sono le **caratteristiche**: quello che il modello guarda. La colonna dei promossi è l'**etichetta**: la risposta giusta. Quando gli esempi hanno l'etichetta, l'apprendimento si dice **supervisionato**. Quando non ce l'hanno, e la macchina cerca da sola gruppi di esempi che si somigliano, si dice **non supervisionato**.

### I due mucchi

```python
from sklearn.model_selection import train_test_split

esempi = list(range(10))
studio, verifica = train_test_split(esempi, test_size=0.2)

print(len(studio), len(verifica))
```

```text
8 2
```

Dieci esempi: otto per studiare, due nel cassetto. `test_size=0.2` vuol dire «tienine da parte il 20%». La scelta è fatta a caso, ogni volta diversa, così nessuno può decidere quali esempi nascondere.

### Dare un voto agli errori

Anche i due errori hanno una misura. La **precisione** risponde a questa domanda: tra i messaggi che il modello ha segnalato, quanti erano davvero indesiderati? Il **richiamo** risponde a un'altra: tra tutti i messaggi indesiderati, quanti ne ha trovati? Di solito migliorare una misura peggiora l'altra.

Nei notebook segui un modello dall'inizio alla fine, ne addestri uno che risponde sì o no, e provi un metodo che trova gruppi senza etichette.

**Parole che ritroverai a informatica:** modello, addestramento, dati di prova, classificazione, libreria.
