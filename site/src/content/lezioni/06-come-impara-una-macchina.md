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
libri:
  - libro: "ml-workshop"
    dove: "Capitolo 1, «Introduction to Scikit-Learn»; capitolo 2, sull'apprendimento senza etichette; capitolo 3, su come dividere gli esempi e misurare gli errori"
---

## L'idea

Nella lezione sugli algoritmi una persona scriveva i passi e la macchina li eseguiva. Per alcuni problemi, però, i passi non li sa scrivere nessuno. Prova a elencare le regole per riconoscere un messaggio di posta indesiderata: per ogni regola che trovi, esiste un messaggio che la aggira.

L'**apprendimento automatico** ribalta il metodo. Invece delle regole, si danno alla macchina migliaia di esempi già classificati: questi messaggi sono indesiderati, questi no. La macchina cerca che cosa distingue i due gruppi e ne ricava una regola sua, che chiamiamo **modello**.

È lo stesso modo in cui hai imparato la tua lingua. A tre anni nessuno ti ha spiegato la grammatica: hai ascoltato migliaia di frasi e a un certo punto hai cominciato a costruirne di tue. Un bambino che dice «ho aprito» non sta ripetendo, perché quella parola non l'ha mai sentita da nessuno. Ha ricavato una regola dagli esempi (dormire, dormito; finire, finito) e l'ha applicata a un caso nuovo. Sbaglia, ma sbaglia in un modo che dimostra che ha imparato una regola e non un elenco.

Succede qualcosa di simile in storia dell'arte. Dopo aver guardato molti quadri di Caravaggio ne riconosci uno mai visto, dal buio dello sfondo e dalla luce che taglia la scena. Se ti chiedono di scrivere le regole precise che usi, fai fatica. Le hai ricavate guardando, e funzionano lo stesso.

La macchina fa una cosa che somiglia a questa, con due differenze importanti. Ha bisogno di molti più esempi di te. E non capisce che cosa sta guardando: trova regolarità nei numeri, senza sapere che cosa sia una lettera, un quadro o una persona.

Perché ti serve saperlo? Perché questi programmi li usi già, tutti i giorni. Scelgono i video e le canzoni che il telefono ti propone. Traducono una pagina, correggono una parola mentre scrivi, riconoscono le facce nelle foto. Anche gli assistenti che rispondono alle domande con frasi intere sono modelli addestrati su esempi, e li incontrerai nelle prossime lezioni. Sempre più spesso un modello entra anche in decisioni serie: a chi dare un prestito, quale curriculum leggere per primo, quale esame medico guardare con più attenzione.

Non devi saperne costruire uno. Ma se sai come impara, sai anche che cosa chiedere: su quali esempi ha studiato? Qualcuno ha controllato come se la cava con casi nuovi? Quando sbaglia, chi ci rimette?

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

Il codice che trovi qui sotto si esegue dentro questa pagina: in cima a ogni riquadro c'è il tasto «Esegui». In questa lezione la prima volta devi avere un po' di pazienza, anche mezzo minuto, perché la pagina deve caricare una libreria grande. Si chiama **[scikit-learn](https://scikit-learn.org/stable/)** ed è la più usata in Python per l'apprendimento automatico. Dopo il primo riquadro, gli altri rispondono in fretta.

Con il tasto «Modifica» puoi cambiare gli esempi e vedere che cosa impara la macchina. Non puoi rompere niente: se sbagli compare un messaggio di errore, correggi e riprova. Se ti perdi, con il tasto «Ripristina» torni al codice di partenza.

Esegui i riquadri in ordine, dall'alto verso il basso. Ognuno usa quello che è stato preparato nei precedenti.

### Un modello piccolissimo

Cominciamo con sei studenti. Di ognuno sappiamo quante ore ha studiato per la verifica e se è stato promosso: 1 vuol dire sì, 0 vuol dire no. Diamo questi sei esempi alla macchina e poi le facciamo una domanda su uno studente che non ha mai visto.

```python
from sklearn.tree import DecisionTreeClassifier

ore_di_studio = [[1], [2], [3], [6], [7], [8]]
promosso = [0, 0, 0, 1, 1, 1]

modello = DecisionTreeClassifier(random_state=0)
modello.fit(ore_di_studio, promosso)

print(modello.predict([[5]]))
```

```text
[1]
```

`DecisionTreeClassifier` è un tipo di modello che impara una serie di domande del tipo «ha studiato più di tot ore?». `fit` è il momento in cui la macchina studia gli esempi. `predict` è la domanda: «e chi ha studiato 5 ore?». La risposta è 1, promosso. Le doppie parentesi quadre servono perché ogni studente è a sua volta una piccola lista: qui contiene un solo numero, ma potrebbe contenerne tanti.

Nessuno ha scritto la regola «sopra le quattro ore e mezza sei promosso». Il modello l'ha ricavata dagli esempi, mettendo il confine a metà strada tra l'ultimo bocciato (3 ore) e il primo promosso (6 ore). `random_state=0` serve solo a fare in modo che tu e i tuoi compagni vediate lo stesso risultato.

Le ore di studio sono le **caratteristiche**: quello che il modello guarda. La lista dei promossi è l'**etichetta**: la risposta giusta. Quando gli esempi hanno l'etichetta, l'apprendimento si dice **supervisionato**.

> **Prova tu.** Premi «Modifica», cambia `[[5]]` in `[[4]]` e premi di nuovo «Esegui». Che cosa ti aspetti? Nessuno dei sei esempi diceva qualcosa su chi studia 4 ore, eppure il modello risponde con la stessa sicurezza.

### Cambiano gli esempi, cambia la regola

Il modello non conosce la scuola: conosce solo gli esempi. Immaginiamo allora un'insegnante più severa, che con 6 ore di studio non promuove. Gli studenti sono gli stessi del riquadro precedente, cambia una sola etichetta. Facciamo la stessa domanda di prima.

```python
promosso_severa = [0, 0, 0, 0, 1, 1]

modello_severo = DecisionTreeClassifier(random_state=0)
modello_severo.fit(ore_di_studio, promosso_severa)

print(modello_severo.predict([[5]]))
```

```text
[0]
```

Stesso programma, stessa domanda, risposta opposta. È cambiato un solo numero negli esempi: il quarto studente, quello delle 6 ore, ora ha etichetta 0. Il modello ha spostato il confine più in alto, tra 6 e 7 ore. Per questo chi sceglie gli esempi ha molto potere. Se gli esempi contengono un'abitudine ingiusta, il modello la impara come se fosse una legge.

> **Prova tu.** Premi «Modifica» e scrivi le etichette al contrario: `[1, 1, 1, 0, 0, 0]`, come se venisse promosso chi studia meno. Premi «Esegui». Che cosa prevede per chi studia 5 ore? La macchina si accorge che gli esempi sono assurdi?

### Una classe intera, con due sorprese

Sei esempi sono pochi. Prendiamo una classe di 24 studenti. Per semplicità il primo ha studiato 1 ora alla settimana, il secondo 2, e così via fino a 24. In genere è promosso chi studia più di 12 ore, ma nella realtà ci sono sempre eccezioni. Qui ne mettiamo due, e prima di tutto guardiamo i dati.

```python
import matplotlib.pyplot as plt

ore = list(range(1, 25))
promosso = [0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0,
            1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1]

plt.figure(figsize=(7, 3))
plt.scatter(ore, promosso, c=promosso, cmap="coolwarm", s=80)
plt.yticks([0, 1], ["bocciato", "promosso"])
plt.xlabel("Ore di studio alla settimana")
plt.title("Una classe di 24 studenti")
plt.show()
```

`list(range(1, 25))` è un modo veloce per scrivere la lista dei numeri da 1 a 24. `plt.scatter` disegna un punto per ogni studente: in orizzontale le ore, in verticale l'esito. Nel grafico vedi le due sorprese: chi ha studiato 6 ore è stato promosso lo stesso, chi ne ha studiate 17 è stato bocciato. Una giornata fortunata e una storta. Guardare i dati prima di darli a una macchina è sempre il primo passo.

### I due mucchi

Ora facciamo come nel video: dividiamo gli esempi in due mucchi. Su uno il modello studia. L'altro resta nel cassetto e serve per la verifica. La divisione la fa scikit-learn, tirando a sorte. Usiamo `ore` e `promosso` del riquadro precedente.

```python
from sklearn.model_selection import train_test_split

esempi = [[o] for o in ore]
studio, verifica, esito_studio, esito_verifica = train_test_split(
    esempi, promosso, test_size=8, random_state=8)

print(len(studio), len(verifica))
```

```text
16 8
```

La riga con `esempi` mette ogni numero di ore dentro una piccola lista, perché scikit-learn li vuole così, come nel primo riquadro. `train_test_split` restituisce quattro cose: gli esempi per studiare, quelli per la verifica, e le etichette degli uni e degli altri. `test_size=8` vuol dire «tienine da parte 8». La scelta è fatta a caso, così nessuno può decidere quali esempi nascondere. `random_state=8` fissa il sorteggio, per farci vedere a tutti gli stessi mucchi.

### Il voto sulla verifica

Addestriamo un modello sul mucchio di studio e poi gli diamo un voto. Il voto si chiama **accuratezza**: la parte di risposte giuste, da 0 (tutte sbagliate) a 1 (tutte giuste). Scegliamo un modello volutamente semplice, che può fare una sola domanda.

```python
semplice = DecisionTreeClassifier(max_depth=1, random_state=0)
semplice.fit(studio, esito_studio)

print("Sugli esempi studiati:", round(semplice.score(studio, esito_studio), 2))
print("Sulla verifica:", round(semplice.score(verifica, esito_verifica), 2))
```

```text
Sugli esempi studiati: 0.88
Sulla verifica: 1.0
```

`max_depth=1` è il limite: una sola domanda, cioè un solo confine tra bocciati e promossi. `score` fa rispondere il modello e conta quante ne azzecca. Sugli esempi studiati sbaglia 2 volte su 16: sono le due sorprese, che una regola semplice non può spiegare. Sulla verifica, davanti a 8 studenti mai visti, non sbaglia mai. Ha colto la regola generale e ha lasciato perdere le eccezioni.

> **Prova tu.** Torna al riquadro «I due mucchi», premi «Modifica», cambia `random_state=8` in `random_state=3` e premi «Esegui». Poi riesegui questo riquadro. I mucchi sono diversi: il voto sulla verifica è lo stesso? Un solo voto, su pochi esempi, dipende anche dalla fortuna del sorteggio. Alla fine rimetti `8` e riesegui tutti e due i riquadri.

### Imparare a memoria

Adesso togliamo il limite. Il nuovo modello può fare tutte le domande che vuole, finché non risponde giusto a ogni esempio su cui ha studiato. Sembra un modello migliore. Vediamo.

```python
a_memoria = DecisionTreeClassifier(random_state=0)
a_memoria.fit(studio, esito_studio)

print("Sugli esempi studiati:", round(a_memoria.score(studio, esito_studio), 2))
print("Sulla verifica:", round(a_memoria.score(verifica, esito_verifica), 2))
```

```text
Sugli esempi studiati: 1.0
Sulla verifica: 0.75
```

Sugli esempi studiati prende il massimo: 1, tutte giuste. Sulla verifica però va peggio del modello semplice. Per dare ragione anche alle due sorprese si è costruito regole strane, come «chi studia circa 6 ore è promosso, chi ne studia circa 17 è bocciato». Poi le ha applicate a studenti nuovi, e lì ha sbagliato. È lo studente che ha imparato a memoria le soluzioni. In inglese si chiama overfitting, in italiano **sovradattamento**: il modello si è adattato troppo agli esempi che ha visto.

Ecco perché serve il secondo mucchio. Guardando solo il primo numero avresti scelto il modello sbagliato.

> **Prova tu.** Premi «Modifica» e scrivi `DecisionTreeClassifier(max_depth=2, random_state=0)`, poi prova con `max_depth=3` e `max_depth=5`. Ogni volta premi «Esegui» e guarda i due numeri. Da quale profondità il modello comincia a imparare a memoria?

### Con pochi esempi

Che cosa succede se il modello studia poco? Riprendiamo il modello semplice, quello che andava bene, ma gli diamo solo i primi 4 esempi del mucchio di studio invece di 16.

```python
pochi = studio[:4]
esito_pochi = esito_studio[:4]

frettoloso = DecisionTreeClassifier(max_depth=1, random_state=0)
frettoloso.fit(pochi, esito_pochi)

print("Ha studiato su:", pochi)
print("Sulla verifica:", round(frettoloso.score(verifica, esito_verifica), 2))
```

```text
Ha studiato su: [[3], [23], [11], [24]]
Sulla verifica: 0.75
```

`studio[:4]` prende i primi quattro elementi di una lista. Il modello ha visto solo studenti con 3, 11, 23 e 24 ore di studio. Tra 11 e 23 non sa niente, e mette il confine a metà strada: 17 ore. Così boccia chi ha studiato 15 o 16 ore, e sulla verifica il voto scende. Il metodo è lo stesso di prima. Sono mancati gli esempi proprio nella zona dove si decide.

> **Prova tu.** Premi «Modifica», cambia i due `[:4]` in `[:8]`, poi in `[:12]`, e ogni volta premi «Esegui». Che cosa ti aspetti dal voto sulla verifica man mano che gli esempi aumentano?

### Contare i due errori

L'accuratezza conta gli errori, ma non dice di che tipo sono. Torniamo al filtro della posta del video. Dieci messaggi: nella prima lista c'è la verità (1 vuol dire indesiderato, 0 vuol dire buono), nella seconda quello che ha detto il filtro. Contiamo i due tipi di errore.

```python
verita = [1, 1, 1, 1, 0, 0, 0, 0, 0, 0]
filtro = [1, 1, 0, 0, 1, 0, 0, 0, 0, 0]

falsi_positivi = 0
falsi_negativi = 0
for vero, detto in zip(verita, filtro):
    if vero == 0 and detto == 1:
        falsi_positivi = falsi_positivi + 1
    if vero == 1 and detto == 0:
        falsi_negativi = falsi_negativi + 1

print("Messaggi buoni finiti tra gli indesiderati:", falsi_positivi)
print("Messaggi indesiderati lasciati passare:", falsi_negativi)
```

```text
Messaggi buoni finiti tra gli indesiderati: 1
Messaggi indesiderati lasciati passare: 2
```

`zip` scorre le due liste insieme, una coppia alla volta: che cosa era davvero il messaggio e che cosa ha detto il filtro. Il primo `if` riconosce il **falso positivo**: il messaggio era buono e il filtro ha dato l'allarme. Il secondo riconosce il **falso negativo**: era indesiderato e il filtro non se n'è accorto. Tre errori su dieci in tutto, ma non pesano uguale: quel messaggio buono finito nel cestino poteva essere la risposta di una scuola o di un datore di lavoro.

> **Prova tu.** Premi «Modifica» e rendi il filtro sospettoso: scrivi `filtro = [1, 1, 1, 1, 1, 1, 1, 0, 0, 0]`. Premi «Esegui». Quale errore sparisce? Quale cresce? Lo useresti per la tua posta?

### Dare un voto agli errori

Anche i due errori hanno una misura. La **precisione** risponde a questa domanda: tra i messaggi che il filtro ha segnalato, quanti erano davvero indesiderati? Il **richiamo** risponde a un'altra: tra tutti i messaggi indesiderati, quanti ne ha trovati? Le calcoliamo sulle liste del riquadro precedente.

```python
from sklearn.metrics import precision_score, recall_score

print("Precisione:", round(precision_score(verita, filtro), 2))
print("Richiamo:", round(recall_score(verita, filtro), 2))
```

```text
Precisione: 0.67
Richiamo: 0.5
```

Il filtro ha segnalato 3 messaggi e 2 erano davvero indesiderati: precisione 2 su 3, cioè 0.67. Gli indesiderati erano 4 e ne ha trovati 2: richiamo 2 su 4, cioè 0.5. Di solito migliorare una misura peggiora l'altra. Un filtro che segnala tutto trova tutti gli indesiderati, ma butta via anche la posta buona. Decidere quale delle due misure conta di più non è compito del programma: è una scelta di chi lo costruisce.

> **Prova tu.** Se nel riquadro precedente hai lasciato il filtro sospettoso, riesegui questo. Altrimenti torna su, scrivi `filtro = [1, 1, 1, 1, 1, 1, 1, 0, 0, 0]`, esegui e poi torna qui. Quale delle due misure sale fino a 1? Quale scende?

### Gruppi senza etichette

Finora ogni esempio aveva la risposta giusta accanto. A volte la risposta non c'è. Di nove studenti sappiamo solo quante ore di sport fanno alla settimana e quanti libri hanno letto in un anno. Nessuno li ha divisi in categorie. Chiediamo alla macchina di trovare da sola tre gruppi di studenti che si somigliano. Questo apprendimento si dice **non supervisionato**, e il metodo che usiamo si chiama k-means.

```python
from sklearn.cluster import KMeans
import matplotlib.pyplot as plt

ore_di_sport = [1, 1.5, 2, 3, 3.5, 4, 8, 9, 10]
libri_letti = [15, 14, 16, 8, 7, 9, 2, 1, 3]
studenti = list(zip(ore_di_sport, libri_letti))

gruppi = KMeans(n_clusters=3, n_init=10, random_state=0).fit_predict(studenti)

plt.figure(figsize=(6, 4))
plt.scatter(ore_di_sport, libri_letti, c=gruppi, cmap="viridis", s=120)
plt.xlabel("Ore di sport alla settimana")
plt.ylabel("Libri letti in un anno")
plt.title("Tre gruppi trovati senza etichette")
plt.show()
```

Qui ogni studente ha due caratteristiche invece di una: `zip` le mette in coppia. `n_clusters=3` è il numero di gruppi che chiediamo. `fit_predict` cerca i gruppi e dice a quale appartiene ogni studente. Nel grafico ogni colore è un gruppo. A noi viene da chiamarli «i lettori», «gli sportivi» e «un po' di tutto», ma questi nomi li mettiamo noi. La macchina ha visto solo punti vicini e punti lontani.

> **Prova tu.** Premi «Modifica», cambia `n_clusters=3` in `n_clusters=2` e premi «Esegui». Quali due gruppi vengono fusi? Poi prova con `n_clusters=4`. La macchina trova sempre il numero di gruppi che le chiedi, anche quando non ha molto senso: quanti siano i gruppi giusti lo decide una persona.

Se vuoi andare oltre, in fondo alla pagina trovi i notebook completi: lì segui un modello dall'inizio alla fine, ne addestri uno che risponde sì o no con un altro metodo, e provi k-means su centinaia di punti.

**Parole che ritroverai a informatica:** modello, addestramento, dati di prova, classificazione, etichetta, accuratezza, sovradattamento, libreria.
