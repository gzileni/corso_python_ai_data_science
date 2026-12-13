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

Pensa a come leggi una fonte in storia. Davanti a una cronaca medievale o a un manifesto di propaganda non ti chiedi solo che cosa dice. Ti chiedi chi l'ha scritto, per chi, che cosa ha scelto di raccontare e che cosa ha lasciato fuori. Un grafico va letto allo stesso modo. Chi lo disegna sceglie quali dati mostrare, da dove far partire le linee, quale numero mettere nel titolo. Sono scelte, come lo sono le parole di un discorso. La retorica che studi in italiano ha qui il suo equivalente fatto di barre e di curve: l'iperbole è una barra ingrandita, l'omissione è un anno lasciato fuori dal disegno.

Perché ti serve? Perché i numeri ti arrivano addosso ogni giorno, anche se non farai mai un lavoro scientifico. «Lo stipendio medio è salito». «Nove dentisti su dieci lo consigliano». «Chi legge di più vive più a lungo». Un telegiornale mostra due barre, e una sembra enorme. Un politico dice che la disoccupazione è crollata, il suo avversario dice che è esplosa, e tutti e due mostrano un grafico. Senza qualche domanda pronta puoi solo fidarti o non fidarti. Con le domande giuste puoi controllare.

Ti serve anche per le cose tue. La media dei tuoi voti, il tempo che il telefono dice che hai passato sullo schermo, le stelline di un ristorante, le statistiche di un calciatore: sono tutti riassunti, e ogni riassunto butta via qualcosa. Un solo quattro in mezzo a tanti sette abbassa la media, ma non racconta come vai davvero a scuola. Una pizzeria con cinque stelle date da tre amici del proprietario non vale una con quattro stelle date da duemila clienti.

La buona notizia è che non serve matematica difficile. Serve l'abitudine di fermarsi un momento prima di credere, la stessa che usi quando un testo ti sembra troppo convincente.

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

Il codice che trovi qui sotto non è solo da leggere: si esegue dentro questa pagina. In cima a ogni riquadro c'è il tasto «Esegui». La prima volta ci vogliono alcuni secondi, perché la pagina deve preparare Python. Poi la risposta arriva quasi subito.

Con il tasto «Modifica» puoi cambiare numeri e parole e poi eseguire di nuovo. Non puoi rompere niente. Se sbagli, compare un messaggio di errore: correggi e riprova. Se ti perdi, con il tasto «Ripristina» torni al codice di partenza.

Esegui i riquadri in ordine, dall'alto verso il basso. Ognuno può usare quello che è stato preparato nei riquadri precedenti.

### La media, un passo alla volta

Partiamo dai cinque stipendi del video. Vogliamo un solo numero che li riassuma tutti. Il primo che viene in mente è la media: si mette tutto insieme e si divide in parti uguali.

```python
stipendi = [1200, 10000, 1000, 1500, 1300]

somma = sum(stipendi)
quanti = len(stipendi)
media = somma / quanti

print(somma, quanti, media)
```

```text
15000 5 3000.0
```

La prima riga crea una **lista**, cioè un elenco di valori tra parentesi quadre, e le dà il nome `stipendi`. `sum` fa la somma di tutti i valori. `len` dice quanti sono. La barra `/` è la divisione. La media è tutta qui: 15.000 diviso 5.

> **Prova tu.** Premi «Modifica», cambia `10000` in `2000` e premi di nuovo «Esegui». Di quanto scende la media? Poi rimetti `10000` ed esegui ancora, perché i prossimi riquadri usano questa lista.

### La mediana: chi sta in mezzo

Ora cerchiamo l'altro riassunto. Mettiamo le cinque persone in fila, da chi guadagna meno a chi guadagna di più, e guardiamo quella al centro. Usiamo la lista `stipendi` del riquadro precedente.

```python
in_fila = sorted(stipendi)
mediana = in_fila[2]

print(in_fila)
print(mediana)
```

```text
[1000, 1200, 1300, 1500, 10000]
1300
```

`sorted` mette i valori in ordine, dal più piccolo al più grande. Le parentesi quadre dopo il nome servono a prendere un solo elemento della fila. Python conta le posizioni partendo da zero: `in_fila[0]` è il primo, `in_fila[2]` è il terzo. In una fila di cinque, il terzo è quello in mezzo.

> **Prova tu.** Premi «Modifica» e scrivi `in_fila[4]` al posto di `in_fila[2]`. Quale stipendio ti aspetti di vedere? E con `in_fila[0]`?

### Lo stesso lavoro con una libreria

Contare a mano chi sta in mezzo va bene con cinque valori. Con cinquecento no. Per questo esistono le **librerie**: raccolte di strumenti già pronti, scritti da altri, che puoi prendere in prestito con la parola `import`.

```python
from statistics import mean, median

print(mean(stipendi))
print(median(stipendi))
```

```text
3000
1300
```

La prima riga dice: dalla libreria `statistics` prendi due strumenti, `mean` (media, in inglese) e `median` (mediana). Da quel momento li puoi usare come `sum` e `len`. I risultati sono gli stessi di prima, con meno righe e meno occasioni di sbagliare.

### Un valore lontano da tutti gli altri

Un valore molto diverso dagli altri, come lo stipendio di chi dirige l'ufficio, si chiama **valore anomalo**. Facciamo un esperimento: calcoliamo i due riassunti prima senza di lui e poi con lui, e guardiamo quale dei due si sposta.

```python
senza_capo = [1200, 1000, 1500, 1300]
con_capo = senza_capo + [10000]

print("Senza chi dirige:", mean(senza_capo), median(senza_capo))
print("Con chi dirige:", mean(con_capo), median(con_capo))
```

```text
Senza chi dirige: 1250 1250.0
Con chi dirige: 3000 1300
```

Il segno `+` tra due liste le unisce: `con_capo` è la lista di prima con un valore in più. In ogni riga dell'uscita il primo numero è la media, il secondo la mediana. È bastata una persona per portare la media da 1.250 a 3.000 euro. La mediana si è mossa di appena 50 euro. Quando i valori sono in numero pari, come i quattro della prima riga, non c'è uno solo in mezzo: la mediana è a metà strada tra i due centrali.

> **Prova tu.** Premi «Modifica», cambia `10000` in `100000` e premi di nuovo «Esegui». Che cosa ti aspetti dalla media? E dalla mediana? Chi vuole far sembrare ricco quell'ufficio, quale dei due numeri metterà nel titolo?

### Un grafico è fatto di righe

Passiamo dai numeri ai disegni. Immagina il corso di teatro della scuola: l'anno scorso aveva 50 iscritti, quest'anno 52. Disegniamo due barre con **[Matplotlib](https://matplotlib.org/)**, la libreria per i grafici più usata in Python.

```python
import matplotlib.pyplot as plt

plt.figure(figsize=(6, 4))
plt.bar(["anno scorso", "quest'anno"], [50, 52])
plt.ylim(0, 60)
plt.ylabel("Iscritti")
plt.title("Iscritti al corso di teatro")
plt.show()
```

Questo riquadro non scrive niente: disegna, e la figura compare qui sotto. `plt` è il soprannome che diamo alla libreria per non riscrivere ogni volta il nome intero. `plt.bar` fa le barre: prima le etichette, poi le altezze. `plt.ylim(0, 60)` dice da dove parte e dove arriva l'asse verticale. `plt.ylabel` e `plt.title` mettono le scritte, `plt.show()` mostra il risultato. Le due barre sono quasi uguali, come i due numeri.

### Lo stesso grafico, con l'asse tagliato

Adesso cambiamo una riga sola. I dati restano 50 e 52. Cambia il punto da cui parte l'asse verticale: non più da zero, ma da 49.

```python
import matplotlib.pyplot as plt

plt.figure(figsize=(6, 4))
plt.bar(["anno scorso", "quest'anno"], [50, 52])
plt.ylim(49, 53)
plt.ylabel("Iscritti")
plt.title("Boom di iscritti al corso di teatro")
plt.show()
```

La seconda barra adesso è alta il triplo della prima. Nessun numero è falso. Il grafico però fa vedere solo la punta delle barre, come una foto scattata da molto vicino, e il titolo fa il resto. Ogni scelta che hai imparato a controllare in un grafico corrisponde a una riga di codice. Se chi disegna non la scrive, sceglie il programma al posto suo.

> **Prova tu.** Premi «Modifica» e cambia `plt.ylim(49, 53)` in `plt.ylim(49.9, 52.1)`, poi premi «Esegui». Quanto sembra grande la differenza adesso? Poi prova `plt.ylim(0, 500)`: riesci a far sparire del tutto la differenza?

### Una tabella di dati

Per il terzo controllo servono più numeri. Prendiamo sei mesi in una località di mare. Per ogni mese segniamo quanti gelati vende un chiosco (in centinaia) e quanti bagnanti in difficoltà soccorrono i bagnini. I numeri sono inventati, ma l'andamento è quello vero. Li mettiamo in una tabella con **[pandas](https://pandas.pydata.org/)**, la libreria di Python per le tabelle.

```python
import pandas as pd

tabella = pd.DataFrame({
    "mese": ["apr", "mag", "giu", "lug", "ago", "set"],
    "gelati": [20, 35, 60, 90, 95, 55],
    "soccorsi": [5, 15, 40, 80, 85, 35],
})

print(tabella)
```

```text
  mese  gelati  soccorsi
0  apr      20         5
1  mag      35        15
2  giu      60        40
3  lug      90        80
4  ago      95        85
5  set      55        35
```

`pd.DataFrame` costruisce la tabella. Tra le parentesi graffe ogni riga del codice è una colonna: prima il nome tra virgolette, poi la lista dei valori. La colonna di numeri a sinistra, da 0 a 5, la aggiunge pandas per numerare le righe. Come sempre, parte da zero.

### Due linee che salgono insieme

Una tabella si legge male. Disegniamo le due colonne come due linee, mese dopo mese. Usiamo la `tabella` del riquadro precedente.

```python
import matplotlib.pyplot as plt

plt.figure(figsize=(6, 4))
plt.plot(tabella["mese"], tabella["gelati"], marker="o", label="Gelati venduti (centinaia)")
plt.plot(tabella["mese"], tabella["soccorsi"], marker="o", label="Bagnanti soccorsi")
plt.xlabel("Mese")
plt.title("Gelati e soccorsi in mare")
plt.legend()
plt.show()
```

`tabella["gelati"]` prende una sola colonna della tabella. `plt.plot` disegna una linea: prima che cosa mettere in orizzontale, poi che cosa in verticale. `label` è il nome della linea e `plt.legend()` lo mostra nel riquadro in alto. Le due linee salgono e scendono insieme. Chi guarda in fretta potrebbe concludere che i gelati sono pericolosi.

> **Prova tu.** Premi «Modifica» e aggiungi, prima di `plt.xlabel`, questa riga: `plt.plot(tabella["mese"], [16, 20, 25, 29, 30, 25], marker="o", label="Temperatura")`. Premi «Esegui». Che cosa fa la terza linea? Quale delle tre spiega le altre due?

### Misurare quanto vanno insieme

«Salgono insieme» si può dire con un numero. Si chiama **correlazione** e va da -1 a 1. Vicino a 1 vuol dire che quando una grandezza sale, sale anche l'altra. Vicino a 0 vuol dire che ognuna va per conto suo. Vicino a -1 vuol dire che quando una sale l'altra scende. Aggiungiamo alla tabella la temperatura e facciamo tre confronti.

```python
tabella["temperatura"] = [16, 20, 25, 29, 30, 25]

print("Gelati e soccorsi:", round(tabella["gelati"].corr(tabella["soccorsi"]), 2))
print("Temperatura e gelati:", round(tabella["temperatura"].corr(tabella["gelati"]), 2))
print("Temperatura e soccorsi:", round(tabella["temperatura"].corr(tabella["soccorsi"]), 2))
```

```text
Gelati e soccorsi: 0.99
Temperatura e gelati: 0.98
Temperatura e soccorsi: 0.96
```

La prima riga aggiunge una colonna nuova alla tabella. `.corr` calcola la correlazione tra due colonne, `round(..., 2)` la arrotonda a due cifre dopo la virgola. Tutti e tre i numeri sono vicini a 1. Il computer non sa distinguere tra i tre casi: per lui gelati e soccorsi sono legati quanto temperatura e gelati. Che sia il caldo a spingere la gente a comprare gelati e a fare il bagno lo sai tu, perché conosci il mondo. La correlazione dice che due cose si muovono insieme. Non dice mai perché.

> **Prova tu.** Premi «Modifica» e sostituisci i valori della temperatura con numeri che non c'entrano niente, per esempio le pagine lette da te in quei mesi: `[120, 30, 150, 20, 140, 40]`. Premi «Esegui». Che cosa ti aspetti dai due numeri in cui compare quella colonna?

### Pochi dati, molti dati

Ultimo controllo: quanti. Immagina una scuola dove esattamente metà degli studenti preferisce il mare e metà la montagna. Facciamo un sondaggio: prima chiediamo a 10 persone prese a caso, poi a 10.000. Il computer può simulare le risposte tirando a sorte.

```python
import random

random.seed(2)

def sondaggio(persone):
    mare = 0
    for _ in range(persone):
        if random.random() < 0.5:
            mare = mare + 1
    return round(100 * mare / persone, 1)

print("Su 10 persone:", sondaggio(10), "% preferisce il mare")
print("Su 10000 persone:", sondaggio(10000), "% preferisce il mare")
```

```text
Su 10 persone: 30.0 % preferisce il mare
Su 10000 persone: 50.4 % preferisce il mare
```

`random` è la libreria del caso. `random.random()` estrae un numero a sorte tra 0 e 1: se è sotto 0.5 contiamo una persona per il mare, e così ognuno ha una probabilità su due. `def` costruisce uno strumento nuovo, che abbiamo chiamato `sondaggio`: ripete l'estrazione per tutte le persone e restituisce la percentuale. `random.seed(2)` fissa il punto di partenza della sorte, così tu e i tuoi compagni vedete gli stessi numeri.

La risposta vera è 50. Con diecimila persone ci arriviamo quasi esatti. Con dieci persone no, e un titolo costruito su quel sondaggio racconterebbe una scuola che non esiste.

> **Prova tu.** Premi «Modifica», cambia `random.seed(2)` in `random.seed(4)`, poi in `random.seed(5)`, e ogni volta premi «Esegui». Quale delle due percentuali cambia molto da una prova all'altra? Quale resta quasi ferma?

Se vuoi andare oltre, in fondo alla pagina trovi i notebook completi: altri tipi di grafico con Matplotlib, i grafici costruiti a partire da una tabella e le idee di base della statistica.

**Parole che ritroverai a informatica:** lista, funzione, libreria, media, mediana, valore anomalo, tabella, grafico, correlazione.
