---
numero: 5
titolo: "Leggere un grafico senza farsi ingannare"
sommario: "Media, mediana, assi tagliati e coincidenze: quattro controlli da fare prima di credere a un numero."
durataVideo: 3
video: "video/05-grafico.mp4"
nelVideo:
  - "Cinque stipendi e due modi di riassumerli che raccontano storie opposte."
  - "Lo stesso grafico con l'asse che parte da zero e con l'asse tagliato."
  - "Gelati e bagni in mare: due curve che salgono insieme senza che una causi l'altra."
parole:
  - termine: "Media"
    significato: "La somma dei valori divisa per quanti sono. Basta un valore estremo per spostarla molto."
  - termine: "Mediana"
    significato: "Il valore che sta in mezzo quando li metti in fila. Risente poco dei valori estremi."
  - termine: "Asse"
    significato: "La linea graduata di un grafico. Da dove parte e come è divisa cambia ciò che si vede."
  - termine: "Correlazione"
    significato: "Due grandezze che variano insieme. Non dice, da sola, che una sia la causa dell'altra."
domande:
  - "Quando un riassunto in un solo numero è utile, e quando nasconde più di quanto mostra?"
  - "Un grafico corretto può comunque essere usato per ingannare?"
  - "Ti viene in mente un caso in cui hai scambiato una coincidenza per una causa?"
pratica:
  - "3_data_science/4_matplotlib_pyplot.ipynb"
  - "3_data_science/5_matplotlib_pandas.ipynb"
  - "3_data_science/6_probabilità_statistica.ipynb"
oltre:
  - "1_python_base/15_numpy.ipynb"
libri:
  - libro: "pythonlearn"
    dove: "Capitolo 16, «Come visualizzare dati»"
  - libro: "ml-workshop"
    dove: "Capitolo 1, la parte sulla preparazione dei dati e sui valori anomali"
---

## L'idea

Un grafico è un argomento, come un discorso. Può essere onesto o tendenzioso, e chi lo guarda ha il diritto di fargli le stesse domande che farebbe a un oratore: che cosa stai misurando, con quali dati, e che cosa mi stai lasciando credere?

Bastano quattro controlli.

## Primo controllo: quale «in media»?

Cinque persone lavorano nello stesso ufficio. Quattro guadagnano 1.000, 1.200, 1.300 e 1.500 euro al mese. La quinta, che dirige l'ufficio, ne guadagna 10.000.

La **media** è 3.000 euro: la somma, 15.000, divisa per cinque. Eppure nessuno dei quattro impiegati si avvicina a quella cifra. La **mediana**, cioè il valore di chi sta in mezzo alla fila, è 1.300 euro, e descrive molto meglio la situazione di chi ci lavora.

Tutti e due i numeri sono corretti. Quando leggi «in media», chiediti quale dei due ti stanno dando e perché.

## Secondo controllo: da dove parte l'asse

Due barre alte 50 e 52 sembrano quasi uguali se l'asse verticale parte da zero. Se parte da 49, la seconda sembra il triplo della prima. I dati sono gli stessi: è cambiata solo la finestra da cui li guardi.

Un asse tagliato non è sempre una scorrettezza, a volte serve proprio a mostrare piccole variazioni. Ma va notato prima di giudicare quanto è grande una differenza.

## Terzo controllo: insieme non vuol dire a causa di

In estate crescono le vendite di gelati e crescono gli incidenti in mare. Le due curve salgono insieme, ma nessuno pensa che il gelato faccia annegare: c'è una terza cosa, il caldo, che spinge in alto entrambe.

Quando due grandezze si muovono insieme si parla di **correlazione**. Per dire che una causa l'altra servono altre prove.

## Quarto controllo: chi, quando, quanti

Ogni grafico serio dichiara la fonte dei dati, il periodo e quante osservazioni ci sono dietro. Una percentuale calcolata su dodici persone e una calcolata su dodicimila non pesano allo stesso modo.

## Prova tu

Cerca un grafico in un giornale, in un telegiornale o sui social. Applica i quattro controlli e scrivi una riga per ciascuno: quale riassunto usa, da dove parte l'asse, se suggerisce una causa, se dichiara fonte e numeri.

In classe, mettete insieme i grafici trovati e votate il più onesto e il più furbo.

## Al computer

Media e mediana si possono calcolare a mano, con quello che sai già.

### Con i mattoni di base

```python
stipendi = [1000, 1200, 1300, 1500, 10000]

media = sum(stipendi) / len(stipendi)
in_fila = sorted(stipendi)
mediana = in_fila[2]

print(media, mediana)
```

```text
3000.0 1300
```

`sum` fa la somma, `len` dice quanti sono: la media è una divisione. `sorted` mette i valori in fila dal più piccolo al più grande. In una fila di cinque, quello in mezzo è il terzo, cioè `in_fila[2]`, perché si conta da zero.

### Con una libreria

```python
from statistics import mean, median

stipendi = [1000, 1200, 1300, 1500, 10000]
print(mean(stipendi), median(stipendi))
```

```text
3000 1300
```

Stesso risultato, meno righe, e funziona anche quando i valori sono in numero pari. Un valore molto lontano dagli altri, come lo stipendio di chi dirige, si chiama **valore anomalo**. Prima di riassumere dei dati conviene cercarli e decidere che cosa farne.

### Un grafico è fatto di righe

```python
import matplotlib.pyplot as plt

plt.bar(["prima", "dopo"], [50, 52])
plt.ylim(0, 60)
plt.title("Asse da zero")
plt.show()
```

Questo programma non scrive niente: disegna. `plt.bar` fa le due barre. `plt.ylim(0, 60)` dice da dove parte e dove arriva l'asse verticale.

Prova a cambiare quella riga in `plt.ylim(49, 53)`: i dati sono gli stessi, e la seconda barra diventa tre volte la prima. Ogni scelta che hai imparato a controllare in un grafico corrisponde a una riga di codice. Se chi disegna non la scrive, sceglie il programma.

Nei notebook disegni i tuoi primi grafici con la libreria Matplotlib, li costruisci a partire da una tabella, e incontri le idee di base della statistica.

**Parole che ritroverai a informatica:** lista, funzione, libreria, media, mediana, grafico.
