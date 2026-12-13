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

Di algoritmi ne esegui da anni, senza chiamarli così. La divisione in colonna che hai imparato alle elementari è un algoritmo: la facevi giusta anche quando non avresti saputo spiegare perché funziona. Lo è il modo in cui cerchi una parola nel vocabolario di latino. Apri più o meno a metà, guardi la parola in cima alla pagina, decidi se andare avanti o indietro, e ripeti finché non trovi la voce. Lo sono le istruzioni per montare un mobile, quando sono scritte bene.

Anche a scuola, nelle materie che conosci meglio, lavori spesso per algoritmi. Pensa a come ti hanno insegnato a tradurre una frase latina. Primo: trova il verbo. Secondo: guarda la desinenza per capire persona e numero. Terzo: cerca un nominativo che vada d'accordo con il verbo, e quello è il soggetto. Quarto: cerca l'accusativo. E così via. Sono passi precisi, in un ordine preciso, e funzionano anche con una frase che non hai mai visto. Poi, certo, per fare una bella traduzione serve altro: sensibilità, conoscenza dell'autore, gusto. Ed è proprio qui la differenza che ci interessa. Un algoritmo cattura la parte del lavoro che si può ridurre a regole. Il resto rimane a te.

Perché ti serve saperlo? Perché oggi molte scelte che ti riguardano le fa un algoritmo. Quale video viene dopo quello che stai guardando, quale strada ti propone il navigatore, in che ordine compaiono i risultati di una ricerca. Non c'è niente di magico: qualcuno ha scritto dei passi, e una macchina li esegue. Se sai che cos'è un algoritmo, sai anche che quei passi li ha decisi una persona, con i suoi scopi, e che si possono discutere e cambiare. E quando più avanti nel corso parleremo di intelligenza artificiale, saprai da dove partire: anche lì, sotto, ci sono istruzioni eseguite una dopo l'altra.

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

Quasi tutti i programmi si costruiscono con tre mattoni: fare i passi **uno dopo l'altro**, **scegliere**, **ripetere**. Li vediamo uno alla volta, poi li mettiamo insieme.

Non devi installare niente: ogni riquadro di codice qui sotto si esegue dentro questa pagina. Premi il tasto «Esegui» e sotto il riquadro compare quello che il programma scrive. La prima volta ci vogliono alcuni secondi, perché la pagina deve preparare Python. Con il tasto «Modifica» puoi cambiare il codice quanto vuoi, senza paura: non puoi rompere niente. Se sbagli compare un messaggio di errore, e con «Ripristina» torni al codice di partenza. Vai in ordine, perché ogni riquadro può usare quello che è stato preparato nei precedenti.

### Un passo dopo l'altro

Il primo mattone è il più semplice, tanto che di solito non lo si nota: il computer esegue le righe dall'alto verso il basso, una alla volta, senza saltarne nessuna. Si chiama **sequenza**. Proviamo a calcolare quanti anni aveva Dante quando morì.

```python
nato = 1265
morto = 1321
anni = morto - nato
print("Dante visse circa", anni, "anni")
```

```text
Dante visse circa 56 anni
```

Le prime due righe danno un nome a due numeri, come nella prima lezione. La terza fa una sottrazione e dà un nome al risultato. La quarta lo scrive, in mezzo a due pezzi di testo. L'ordine conta: la terza riga funziona solo perché le prime due sono già state eseguite.

> **Prova tu.** Premi «Modifica» e nell'ultima riga scrivi `ani` al posto di `anni`, come per un errore di battitura. Premi «Esegui». Che cosa ti aspetti? Python si ferma con un `NameError`: gli hai chiesto di usare un nome che nessuna riga ha mai definito. Un essere umano avrebbe capito lo stesso, una macchina no. Poi correggi e prova a cambiare le date con quelle di un altro autore.

### Scegliere

Il secondo mattone è la scelta. Con `if`, che vuol dire «se», il programma controlla una condizione e prende una strada oppure un'altra. Qui decidiamo se un voto è sufficiente.

```python
voto = 7

if voto >= 6:
    print("Sufficiente")
else:
    print("Da recuperare")
```

```text
Sufficiente
```

`>=` vuol dire «maggiore o uguale». `else` vuol dire «altrimenti»: è la strada che si prende quando la condizione è falsa. Delle due righe con `print` ne viene eseguita una sola. Guarda gli spazi a inizio riga. In Python non sono decorazione: le righe spostate a destra sono quelle che dipendono dalla condizione. Si chiama **indentazione**.

> **Prova tu.** Premi «Modifica» e cambia il voto in `5`, poi in `6`. Che cosa ti aspetti nei due casi? Poi cancella gli spazi davanti al primo `print` e premi «Esegui»: Python protesta con un `IndentationError`, perché non capisce più quale riga dipende dal «se».

### Ripetere

Il terzo mattone è la ripetizione, ed è quello in cui le macchine sono più brave di noi: non si annoiano e non si distraggono. Con `for` il programma ripete le stesse istruzioni per ogni elemento di un elenco. Qui scorriamo i voti di un quadrimestre.

```python
voti = [7, 5, 8, 6, 4]

for voto in voti:
    print("Voto:", voto)
```

```text
Voto: 7
Voto: 5
Voto: 8
Voto: 6
Voto: 4
```

`voti` è una lista, cioè un elenco tra parentesi quadre. La riga con `for` si legge quasi come una frase: «per ogni voto nell'elenco dei voti». A ogni giro il nome `voto` indica un elemento diverso: prima 7, poi 5, e così via fino alla fine. La riga spostata a destra viene eseguita una volta per ogni elemento.

> **Prova tu.** Premi «Modifica» e aggiungi due voti alla lista, separati da virgole. Quante righe ti aspetti adesso? Poi cambia l'ultima riga in `print("Voto:", voto + 1)`: hai appena alzato tutti i voti di un punto con una sola istruzione.

### Mettere insieme i mattoni

I tre mattoni diventano utili quando si combinano. Mettiamo una scelta dentro una ripetizione per contare quanti voti sono sufficienti. È quello che faresti a mano con il dito sul registro: scorri i voti e, ogni volta che ne trovi uno sufficiente, fai un segno. Usiamo la lista `voti` del riquadro precedente.

```python
sufficienti = 0

for voto in voti:
    if voto >= 6:
        sufficienti = sufficienti + 1

print("Voti sufficienti:", sufficienti, "su", len(voti))
```

```text
Voti sufficienti: 3 su 5
```

`sufficienti` parte da zero: è il foglio su cui fai i segni. La riga `sufficienti = sufficienti + 1` vuol dire «aggiungi un segno». È spostata a destra due volte, perché sta dentro il «se», che a sua volta sta dentro il «per ogni». L'ultima riga è tornata a sinistra: viene eseguita una volta sola, alla fine. `len` conta quanti elementi ha la lista.

> **Prova tu.** Premi «Modifica» e cambia la condizione in `voto >= 8`. Che numero ti aspetti? Poi sposta a destra l'ultima riga, allineandola con `if`, e premi «Esegui». Perché adesso la frase compare cinque volte?

### Ripetere finché serve

Con `for` sai in partenza quante volte ripetere: una per ogni elemento. A volte però non lo sai. Nel metodo di Euclide si continua «finché il resto non è zero», e nessuno sa in anticipo quanti passi serviranno. Per questo esiste `while`, che vuol dire «finché». Rifacciamo i conti di prima con 48 e 18, scrivendo ogni passo.

```python
a = 48
b = 18

while b != 0:
    resto = a % b
    print(a, "diviso", b, "dà resto", resto)
    a = b
    b = resto

print("Il massimo comun divisore è", a)
```

```text
48 diviso 18 dà resto 12
18 diviso 12 dà resto 6
12 diviso 6 dà resto 0
Il massimo comun divisore è 6
```

Il segno `%` calcola il resto di una divisione. Il segno `!=` vuol dire «diverso da». Le quattro righe spostate a destra sono un passo di Euclide: calcola il resto, scrivilo, poi il più piccolo prende il posto del più grande e il resto prende il posto del più piccolo. Dopo ogni passo Python torna su e rifà la domanda: `b` è diverso da zero? Quando la risposta è no, esce dal ciclo e scrive il risultato. Confronta le tre righe con i tre passi fatti a mano più sopra: sono gli stessi.

> **Prova tu.** Premi «Modifica» e cambia i due numeri in `1071` e `462`. Quanti passi ti aspetti? Poi prova con due numeri che non hanno divisori in comune, come `17` e `5`: quale risultato dà il metodo?

### Dare un nome all'algoritmo

Finora, per cambiare i numeri, hai dovuto riscrivere il codice. Sarebbe più comodo dare un nome all'intero metodo e poi usarlo quante volte vuoi, come si usa un tasto della calcolatrice. In Python questo si fa con una **funzione**.

```python
def mcd(a, b):
    while b != 0:
        resto = a % b
        a = b
        b = resto
    return a

print(mcd(48, 18))
print(mcd(1071, 462))
print(mcd(17, 5))
```

```text
6
21
1
```

La parola `def` vuol dire «definisco». Dopo c'è il nome che hai scelto, `mcd`, e tra parentesi i dati che la funzione riceve: si chiamano **parametri**, e sono il suo input. Le righe spostate a destra sono i passi, gli stessi di prima. `return` è la risposta che la funzione restituisce, cioè il suo output. Attenzione: le prime sei righe da sole non calcolano niente. Insegnano a Python un metodo. Il calcolo avviene nelle ultime tre righe, quando la funzione viene **chiamata** con numeri veri.

> **Prova tu.** Premi «Modifica» e aggiungi in fondo una riga con due numeri scelti da te, per esempio `print(mcd(120, 84))`. Prima di premere «Esegui», calcola il risultato a mano con il metodo di Euclide. Coincide?

### Quando qualcosa va storto

Un buon algoritmo deve dire che cosa fare anche nei casi strani. Pensa a una funzione che calcola la media dei voti: che cosa succede se lo studente non ha ancora nessun voto? Bisognerebbe dividere per zero, e Python si ferma con un errore. Con `try` ed `except` possiamo prevedere il problema e rispondere in modo sensato.

```python
def media(voti):
    try:
        return sum(voti) / len(voti)
    except ZeroDivisionError:
        return "nessun voto"

print(media([7, 5, 8, 6, 4]))
print(media([]))
```

```text
6.0
nessun voto
```

`try` vuol dire «prova»: Python tenta di eseguire la riga che sta sotto. `sum` fa la somma degli elementi della lista e `len` li conta. Se va tutto bene, la funzione restituisce la media. Se invece la lista è vuota, la divisione per zero provoca un errore che si chiama `ZeroDivisionError`. La parola `except` vuol dire «tranne se»: dice che cosa fare in quel caso, al posto di fermarsi. `[]` è una lista vuota.

> **Prova tu.** Premi «Modifica», cancella le righe con `try` ed `except` e lascia dentro la funzione solo `return sum(voti) / len(voti)`, spostato a destra di quattro spazi. Premi «Esegui». La prima media esce ancora, poi il programma si ferma. Leggi l'ultima riga del messaggio: che cosa ti dice?

### Un problema facile da dire: il giro delle città

L'algoritmo di Euclide è veloce: pochi passi anche con numeri grandi. Non è sempre così. C'è un problema famoso, detto del **commesso viaggiatore**: devi visitare alcune città una volta sola e tornare al punto di partenza, facendo meno strada possibile. Proviamo con quattro città legate a Dante. Partiamo da Firenze, dove nacque, e tocchiamo Bologna, Verona e Ravenna. Per prima cosa scriviamo le distanze (in chilometri, arrotondate) e una funzione che misura un giro.

```python
km = {
    "Firenze": {"Bologna": 105, "Verona": 230, "Ravenna": 135},
    "Bologna": {"Firenze": 105, "Verona": 145, "Ravenna": 80},
    "Verona": {"Firenze": 230, "Bologna": 145, "Ravenna": 215},
    "Ravenna": {"Firenze": 135, "Bologna": 80, "Verona": 215},
}

def lunghezza(giro):
    totale = 0
    for i in range(len(giro) - 1):
        totale = totale + km[giro[i]][giro[i + 1]]
    return totale

print(lunghezza(["Firenze", "Bologna", "Verona", "Ravenna", "Firenze"]))
```

```text
600
```

`km` è un dizionario di dizionari, come le tabelle delle distanze che si trovano negli atlanti stradali: `km["Firenze"]["Verona"]` è la distanza tra Firenze e Verona. La funzione `lunghezza` riceve un giro, cioè una lista di città in ordine, e somma un tratto alla volta. `range` produce i numeri 0, 1, 2, 3: a ogni giro del ciclo `giro[i]` è la città in cui sei e `giro[i + 1]` è la successiva. Il risultato è la somma di quattro tratti: 105, 145, 215 e 135.

> **Prova tu.** Premi «Modifica» e scambia di posto due città in mezzo al giro, lasciando Firenze all'inizio e alla fine. Premi «Esegui». Il giro è diventato più corto o più lungo? Riesci a trovare a occhio l'ordine migliore?

### Provare tutti i giri possibili

Come si trova il giro più breve? Il metodo più sicuro è anche il più ingenuo: provare tutti gli ordini possibili e tenere il migliore. Con tre città da visitare gli ordini sono pochi, e possiamo farceli scrivere tutti. Usiamo la funzione `lunghezza` del riquadro precedente.

```python
from itertools import permutations

migliore = None
for tappe in permutations(["Bologna", "Verona", "Ravenna"]):
    giro = ["Firenze"] + list(tappe) + ["Firenze"]
    print(lunghezza(giro), "km:", " > ".join(giro))
    if migliore is None or lunghezza(giro) < lunghezza(migliore):
        migliore = giro

print("Il giro più breve è lungo", lunghezza(migliore), "km")
```

```text
600 km: Firenze > Bologna > Verona > Ravenna > Firenze
630 km: Firenze > Bologna > Ravenna > Verona > Firenze
590 km: Firenze > Verona > Bologna > Ravenna > Firenze
630 km: Firenze > Verona > Ravenna > Bologna > Firenze
590 km: Firenze > Ravenna > Bologna > Verona > Firenze
600 km: Firenze > Ravenna > Verona > Bologna > Firenze
Il giro più breve è lungo 590 km
```

`permutations` è uno strumento già pronto che produce, uno alla volta, tutti gli ordini possibili di un elenco. Per ogni ordine costruiamo il giro, aggiungendo Firenze in testa e in coda, e lo scriviamo con la sua lunghezza. `migliore` è il giro più corto trovato fin lì: all'inizio non c'è ancora (`None` vuol dire «niente»), poi viene sostituito ogni volta che ne arriva uno più breve. I giri sono sei, ma le lunghezze diverse sono solo tre: ogni giro compare anche al contrario, e fatto al contrario è lungo uguale.

> **Prova tu.** Torna al riquadro precedente, premi «Modifica» e cambia la distanza tra Bologna e Verona in `300` in tutti e due i punti in cui compare. Premi «Esegui» lì e poi qui. Il giro migliore è ancora lo stesso?

### Quando i passi diventano troppi

Sei giri si controllano in un attimo. Ma che cosa succede se le città aumentano? Il numero degli ordini possibili si calcola moltiplicando: con 3 città da visitare sono 3 × 2 × 1, con 4 sono 4 × 3 × 2 × 1, e così via. Questo conto si chiama **fattoriale**. Facciamolo fare a Python per alcuni casi.

```python
from math import factorial

for citta in [3, 5, 10, 15, 20]:
    print(citta, "città da visitare:", factorial(citta), "giri")
```

```text
3 città da visitare: 6 giri
5 città da visitare: 120 giri
10 città da visitare: 3628800 giri
15 città da visitare: 1307674368000 giri
20 città da visitare: 2432902008176640000 giri
```

Guarda come crescono i numeri. Con 10 città i giri sono più di tre milioni. Con 20 sono più di due miliardi di miliardi: anche un computer che ne controllasse un miliardo al secondo ci metterebbe decine di anni. L'algoritmo «provali tutti» è corretto, ma oltre una certa misura è inutilizzabile. Per questo chi organizza le consegne dei corrieri usa metodi più furbi, che trovano in fretta un giro buono senza garantire che sia il migliore. Un algoritmo non deve solo essere giusto: deve anche finire in un tempo ragionevole.

> **Prova tu.** Premi «Modifica» e aggiungi `25` e `30` alla lista. Riesci a leggere ad alta voce i numeri che escono? Poi pensa: quante città tocca in un giorno un corriere vero?

Se vuoi andare oltre, in fondo alla pagina trovi i notebook completi: lì ci sono altri esempi sulle funzioni e sugli errori, il problema del commesso viaggiatore con più città e una mappa disegnata, e le reti di collegamenti che gli informatici chiamano grafi.

**Parole che ritroverai a informatica:** sequenza, selezione, ciclo, condizione, indentazione, funzione, parametro, input e output, errore (eccezione), complessità.
