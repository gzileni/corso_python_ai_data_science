---
numero: 7
titolo: "Come funziona un modello linguistico"
sommario: "Un assistente come ChatGPT o Claude scrive un pezzetto di testo alla volta, scegliendo ogni volta una continuazione probabile. Probabile non significa vera."
durataVideo: 3
video: "video/07-modello-linguistico.mp4"
nelVideo:
  - "Una frase lasciata a metà che tutta la classe completa allo stesso modo."
  - "La macchina che fa la stessa cosa, un pezzetto dopo l'altro, fino a scrivere un paragrafo."
  - "Una risposta scorrevole e sbagliata: da dove viene l'errore."
parole:
  - termine: "Modello linguistico"
    significato: "Un programma addestrato su moltissimi testi a continuare una sequenza di parole."
  - termine: "Token"
    significato: "Il pezzetto di testo con cui lavora il modello: una parola, una parte di parola, un segno di punteggiatura."
  - termine: "Prompt"
    significato: "Il testo che scriviamo al modello: la domanda, le istruzioni, il materiale da usare."
  - termine: "Allucinazione"
    significato: "Una risposta che suona bene ma contiene fatti inventati."
domande:
  - "Se un testo è scritto bene, siamo più portati a credergli? Vale anche per le persone?"
  - "Che differenza c'è tra sapere una cosa e saper scrivere una frase plausibile su quella cosa?"
  - "Per quali compiti basta una risposta plausibile, e per quali serve una risposta vera?"
pratica:
  - "2_ai/0_claude_apikey_create.ipynb"
  - "2_ai/1_claude_apikey_start.ipynb"
  - "2_ai/3_generate_text.ipynb"
oltre:
  - "2_ai/2_embedded.ipynb"
  - "2_ai/6_embedding.ipynb"
avvisoPratica: "I notebook da fare usano le API di Claude e richiedono una chiave API a pagamento: in classe li esegue chi insegna, proiettando lo schermo. I due sugli embedding non richiedono nessuna chiave."
libri:
  - libro: "pythonlearn"
    dove: "Capitolo 13, «Utilizzo di servizi Web», su che cosa sono le API e le chiavi"
---

## L'idea

Completa questa frase: «Nel mezzo del cammin di nostra…».

Hai pensato «vita» senza esitare. Non hai consultato niente: hai incontrato quella sequenza abbastanza volte da sapere come continua. Ora prova con «Ieri a pranzo ho mangiato…». Qui le continuazioni possibili sono molte, alcune più probabili di altre: «la pasta» è più probabile di «un'incudine». E se la frase fosse «Ieri a pranzo, a Tokyo, ho mangiato…»? Due parole in più, e le continuazioni probabili sono già cambiate.

Un **modello linguistico** fa esattamente questo, e non fa altro. Riceve un testo e calcola quale pezzetto ha più probabilità di venire dopo. Lo aggiunge, rilegge tutto, calcola il successivo. Un paragrafo intero nasce così, un pezzetto alla volta.

Quei pezzetti si chiamano **token**: a volte sono parole intere, a volte parti di parola. Una parola comune come «casa» di solito è un token solo. Una parola lunga e rara viene spezzata in più token, un po' come quando dividi in sillabe una parola che non conosci.

### Un mestiere che conosci già

Pensa a un filologo davanti a un manoscritto rovinato. In un punto la pergamena è bucata e manca una parola. Il filologo guarda le parole intorno, pensa a come scriveva quell'autore, e propone la parola più probabile. Spesso ci azzecca. Ma la sua resta una congettura: nelle edizioni serie viene segnalata, proprio perché plausibile non vuol dire certo.

Un modello linguistico fa congetture di questo tipo, una dopo l'altra, a grande velocità. La differenza è che non le segnala. Scrive la parola probabile con la stessa sicurezza con cui scriverebbe quella giusta.

Anche tu fai qualcosa di simile ogni giorno. Il telefono che ti suggerisce la parola successiva mentre scrivi un messaggio è un piccolo modello linguistico. E chi ha studiato Omero sa che un aedo, dopo «Achille», aveva sempre pronto «piè veloce»: una continuazione imparata a forza di sentirla.

## Da dove gli viene quello che scrive

Il modello è stato addestrato, come nella lezione precedente, su una quantità enorme di testi. Da lì ha ricavato come si combinano le parole: la grammatica, lo stile, e anche moltissime informazioni, perché nei testi le informazioni ci sono.

Attenzione a un punto. Il modello non conserva quei testi e non li va a rileggere quando gli fai una domanda. Conserva solo numeri: miliardi di numeri, regolati durante l'addestramento, che servono a calcolare le probabilità. Non c'è un archivio in cui cercare. C'è un calcolo.

Ma quello che ha imparato è *come continua un testo*, non *che cosa è vero*. Di solito le due cose coincidono: dopo «la capitale della Francia è» la continuazione più probabile è anche quella corretta. Non sempre, però.

## Perché sbaglia con tanta sicurezza

Chiedi a un modello la data di un evento poco noto, o una citazione precisa con numero di pagina. Può rispondere con una frase perfetta nella forma e falsa nei fatti. Si parla di **allucinazione**.

Non sta mentendo, perché per mentire bisogna sapere la verità. Sta facendo ciò per cui è costruito: produrre una continuazione plausibile. E il tono resta lo stesso quando ha ragione e quando ha torto, quindi dal tono non si capisce niente.

Un esempio. «Dante scrisse la Commedia» e «Petrarca scrisse il Canzoniere» sono frasi vere. «Dante scrisse il Canzoniere» è costruita allo stesso modo, suona altrettanto bene, ed è falsa. Più un argomento è raro nei testi su cui il modello ha imparato, più è facile che succeda una cosa del genere. Tra poco, al computer, lo vedrai accadere con i tuoi occhi.

Due conseguenze pratiche. La stessa domanda, fatta due volte, può ricevere risposte diverse: il modello non prende sempre il pezzetto più probabile, ma ne estrae uno a sorte tra quelli probabili. E alcuni assistenti oggi possono cercare sul web e indicare le fonti: è un aiuto, a patto di aprirle e controllare che dicano davvero ciò che viene loro attribuito.

## Perché ti serve saperlo

Non devi costruire un modello linguistico. Ma lo userai, a scuola e dopo, e conviene sapere con che cosa hai a che fare.

Se sai che il modello continua un testo, capisci tre cose utili. Primo: come scrivi la domanda conta, perché è l'inizio del testo che lui deve continuare. Secondo: una risposta scritta bene non è per questo una risposta vera, e le date, i nomi e le citazioni vanno controllati. Terzo: per riassumere, riformulare o proporre idee, dove basta una risposta plausibile, questi strumenti sono molto utili. È sui fatti precisi che devi stare attento.

È lo stesso spirito critico che usi quando leggi una fonte in storia: chi parla, da dove lo sa, come posso verificarlo.

## Prova tu

Senza computer. Uno studente scrive alla lavagna l'inizio di una frase. Ognuno, su un foglio, scrive la parola che secondo lui viene dopo. Si contano le risposte: la più votata è la «continuazione più probabile» della classe. La si aggiunge alla lavagna e si ripete, per dieci parole.

Rileggete la frase ottenuta. È grammaticale? Ha senso? È vera? Avete appena fatto, a mano e lentamente, il lavoro di un modello linguistico.

## Al computer

Il codice qui sotto si esegue dentro questa pagina: in cima a ogni riquadro c'è il tasto «Esegui». La prima volta ci vogliono alcuni secondi, perché il browser deve preparare Python; poi è immediato. Con «Modifica» puoi cambiare qualsiasi cosa: non si rompe niente, e puoi sempre tornare al codice di partenza. Esegui i riquadri in ordine, dall'alto in basso, perché ognuno usa ciò che è stato preparato in quelli prima.

Una cosa va detta subito. Qui non parliamo con Claude: costruiamo un **modellino giocattolo**, una simulazione di poche righe. Il meccanismo è lo stesso dei modelli grandi, in piccolissimo. Le chiamate vere a Claude richiedono una chiave a pagamento e stanno nei notebook in fondo alla pagina.

### Spezzare una frase in token

Un modello non lavora sulle frasi intere: per prima cosa le spezza in pezzetti, i token. Scriviamo una funzione che lo fa in modo semplificato. Stacca i segni di punteggiatura dalle parole, mette tutto in minuscolo e taglia a ogni spazio.

```python
def spezza(frase):
    for segno in ".,;:!?":
        frase = frase.replace(segno, " " + segno + " ")
    return frase.lower().split()

verso = "Nel mezzo del cammin di nostra vita, mi ritrovai."
token = spezza(verso)
print(token)
print("Token:", len(token))
```

```text
['nel', 'mezzo', 'del', 'cammin', 'di', 'nostra', 'vita', ',', 'mi', 'ritrovai', '.']
Token: 11
```

`def` crea una funzione, come nella lezione 2: da qui in poi `spezza` è un nostro attrezzo. Il ciclo `for` passa i segni uno per uno e mette uno spazio prima e dopo ciascuno. Poi `split()` taglia la frase dove trova gli spazi. Nota che anche la virgola e il punto sono token: per il modello contano come le parole.

La nostra è una versione semplificata. Nei modelli veri un token è spesso un pezzo di parola: «ritrovai» potrebbe diventare «ritrov» più «ai».

> **Prova tu.** Premi «Modifica», sostituisci il verso con una frase tua, con un punto di domanda in fondo, e premi di nuovo «Esegui». Quanti token ti aspetti?

### Il testo da cui il modellino impara

Un modello impara dai testi che gli vengono dati. Al nostro diamo sette frasi brevi di storia della letteratura, tutte vere. È tutto il suo «mondo»: non saprà nient'altro.

```python
testo = """
Dante scrisse la Commedia. Petrarca scrisse il Canzoniere.
Boccaccio scrisse il Decameron. Dante amava Beatrice.
Petrarca amava Laura. Dante incontrò Virgilio nella selva.
Virgilio guidò Dante nella selva oscura.
"""

parole = spezza(testo)
print("Il modellino ha letto", len(parole), "token")
print(parole[:10])
```

```text
Il modellino ha letto 36 token
['dante', 'scrisse', 'la', 'commedia', '.', 'petrarca', 'scrisse', 'il', 'canzoniere', '.']
```

Le tre virgolette `"""` permettono di scrivere un testo su più righe. Poi usiamo `spezza`, la funzione del riquadro precedente. `parole[:10]` vuol dire «i primi dieci elementi della lista», giusto per dare un'occhiata.

Claude ha imparato da una quantità di testo che una persona non riuscirebbe a leggere in migliaia di vite. Il nostro modellino da 36 token. L'idea però è la stessa.

### La tabella «dopo questa parola, quali vengono»

Adesso la parte centrale. Scorriamo il testo e, per ogni parola, prendiamo nota di quale parola viene subito dopo. Alla fine abbiamo una tabella: per ogni parola, l'elenco delle continuazioni e quante volte le abbiamo viste.

```python
from collections import Counter

dopo = {}
for i in range(len(parole) - 1):
    adesso = parole[i]
    prossima = parole[i + 1]
    if adesso not in dopo:
        dopo[adesso] = Counter()
    dopo[adesso][prossima] += 1

print("dante   ->", dict(dopo["dante"]))
print("scrisse ->", dict(dopo["scrisse"]))
print("amava   ->", dict(dopo["amava"]))
```

```text
dante   -> {'scrisse': 1, 'amava': 1, 'incontrò': 1, 'nella': 1}
scrisse -> {'la': 1, 'il': 2}
amava   -> {'beatrice': 1, 'laura': 1}
```

`dopo` è un dizionario, come le schede della lezione 1. La chiave è una parola. Il valore è un `Counter`, cioè un contatore: tiene il conto di quante volte ogni parola è venuta dopo. Il ciclo guarda le parole a coppie: quella di adesso e la prossima.

Leggi la seconda riga dell'uscita: dopo «scrisse» è venuto una volta «la» e due volte «il». Questa tabella è tutto ciò che il modellino «sa». Non sa chi era Dante. Sa solo che cosa di solito gli viene dopo. Nei modelli grandi al posto di questa tabella ci sono miliardi di numeri, ma servono alla stessa cosa.

> **Prova tu.** Premi «Modifica», cambia `dopo["amava"]` in `dopo["nella"]` e premi di nuovo «Esegui». Che cosa ti aspetti di trovare dopo «nella»?

### Prevedere la parola successiva

Con la tabella possiamo fare la domanda che un modello linguistico si fa in continuazione: dopo questa parola, qual è la più probabile? Trasformiamo i conteggi in percentuali, così si leggono meglio.

```python
def probabilita(parola):
    conteggi = dopo[parola]
    totale = sum(conteggi.values())
    for seguente, volte in conteggi.most_common():
        print(f"  {seguente}: {volte} su {totale}, cioè {volte / totale:.0%}")

print("Dopo «scrisse»:")
probabilita("scrisse")
print("La più probabile:", dopo["scrisse"].most_common(1)[0][0])
```

```text
Dopo «scrisse»:
  il: 2 su 3, cioè 67%
  la: 1 su 3, cioè 33%
La più probabile: il
```

`most_common()` mette le continuazioni in ordine, dalla più frequente alla meno frequente. `sum(...)` fa il totale, e la divisione dà la probabilità. La scritta `:.0%` serve solo a mostrare il numero come percentuale senza decimali.

Il modellino guarda soltanto l'ultima parola. È il suo grande limite: dopo «scrisse» propone «il» senza chiedersi chi stia scrivendo. Un modello vero tiene conto di tutto il testo che ha davanti, anche di pagine intere.

> **Prova tu.** Premi «Modifica», metti `"dante"` al posto di `"scrisse"` nelle ultime tre righe e premi di nuovo «Esegui». Quante continuazioni diverse ti aspetti?

### Scrivere una frase, una parola alla volta

Ora facciamo scrivere il modellino. Parte da una parola, estrae a sorte la successiva tra quelle possibili (le più frequenti hanno più probabilità di uscire), la aggiunge e ricomincia. Si ferma quando arriva a un punto.

```python
import random

def genera(inizio, seme):
    dado = random.Random(seme)
    frase = [inizio]
    while frase[-1] != "." and len(frase) < 10:
        conteggi = dopo[frase[-1]]
        scelta = dado.choices(list(conteggi), weights=list(conteggi.values()))[0]
        frase.append(scelta)
    return " ".join(frase)

print(genera("dante", seme=4))
```

```text
dante scrisse la commedia .
```

`frase[-1]` è l'ultima parola scritta finora. Il ciclo `while` ripete finché l'ultima parola non è un punto, e in ogni caso si ferma a dieci parole. `dado.choices(...)` estrae a sorte una continuazione: `weights` dice che chi è comparso più volte ha più probabilità.

Il **seme** è il numero da cui parte il sorteggio. Con lo stesso seme esce sempre la stessa frase: per questo tu e il tuo compagno di banco vedete lo stesso risultato. È esattamente il gioco fatto in classe alla lavagna, con il computer al posto dei foglietti.

> **Prova tu.** Premi «Modifica», cambia `seme=4` in `seme=5` e premi di nuovo «Esegui». Che cosa ti aspetti: la stessa frase o un'altra?

### Stesso inizio, frasi diverse

Che cosa succede se cambiamo il seme, cioè se ripetiamo il sorteggio? Usiamo `genera`, definita nel riquadro precedente, quattro volte di fila con quattro semi diversi.

```python
for seme in [4, 7, 1, 11]:
    print(seme, "->", genera("dante", seme))
```

```text
4 -> dante scrisse la commedia .
7 -> dante amava beatrice .
1 -> dante scrisse il decameron .
11 -> dante amava laura .
```

Stesso inizio, quattro frasi. Ecco perché un assistente può darti due risposte diverse alla stessa domanda: a ogni pezzetto c'è un sorteggio tra le continuazioni probabili.

Ora rileggi le quattro frasi con attenzione. Le prime due sono vere. Le altre due?

> **Prova tu.** Premi «Modifica», cambia i numeri nella lista dei semi e cambia `"dante"` in `"petrarca"`, poi premi di nuovo «Esegui». Che cosa ti aspetti che scriva su Petrarca?

### Il modellino inventa: un'allucinazione in piccolo

«Dante scrisse il Decameron» non c'era nel testo di partenza, ed è falso. Controlliamolo in modo sistematico: generiamo sei frasi e, per ognuna, guardiamo se compare nel testo che il modellino ha letto.

```python
frasi_lette = " ".join(parole)

for seme in [4, 7, 1, 3, 11, 2]:
    frase = genera("dante", seme)
    if frase in frasi_lette:
        giudizio = "c'era nel testo"
    else:
        giudizio = "INVENTATA"
    print(f"{frase:30} {giudizio}")
```

```text
dante scrisse la commedia .    c'era nel testo
dante amava beatrice .         c'era nel testo
dante scrisse il decameron .   INVENTATA
dante scrisse il canzoniere .  INVENTATA
dante amava laura .            INVENTATA
dante nella selva .            INVENTATA
```

`frase in frasi_lette` chiede: questa frase compare, tale e quale, nel testo di partenza? Se no, il modellino l'ha composta da solo, cucendo pezzi di frasi diverse.

Guarda le frasi inventate. Le prime tre sono grammaticali e suonano bene, ma sono false: Dante non scrisse il Decameron né il Canzoniere, e non amava Laura. L'ultima non è nemmeno una frase compiuta. Nessuno ha insegnato al modellino a dire il falso: gli abbiamo dato solo frasi vere. Ma lui ha imparato quali parole stanno bene una dopo l'altra, non quali fatti sono veri. Dopo «scrisse il» vanno bene sia «canzoniere» sia «decameron», chiunque sia il soggetto.

Questa è un'allucinazione, in piccolo. I modelli grandi sbagliano molto meno, perché guardano tutto il contesto e hanno letto moltissimo. Ma la radice dell'errore è questa.

> **Prova tu.** Premi «Modifica» nel riquadro del testo di partenza, aggiungi una frase vera, per esempio `Ariosto scrisse il Furioso.`, e premi «Esegui» in quel riquadro e in tutti quelli successivi, in ordine. Il modellino ha più materiale: inventa di meno o di più?

### Quanto costa: il conto dei token

I modelli veri si pagano a consumo, e il consumo si misura in token: quelli che mandi (la domanda) e quelli che ricevi (la risposta). Facciamo un conto con prezzi inventati, solo per capire come funziona.

```python
domanda = "Chi scrisse il Decameron?"
risposta = "Il Decameron fu scritto da Giovanni Boccaccio, intorno al 1350."

token_entrata = len(spezza(domanda))
token_uscita = len(spezza(risposta))
print("Token in entrata:", token_entrata)
print("Token in uscita:", token_uscita)

# Prezzi inventati: 1 centesimo ogni 1000 token in entrata, 5 in uscita
centesimi = token_entrata * 1 / 1000 + token_uscita * 5 / 1000
print("Una domanda costa", round(centesimi, 3), "centesimi")
print("Diecimila domande costano", round(centesimi * 10000 / 100, 2), "euro")
```

```text
Token in entrata: 5
Token in uscita: 12
Una domanda costa 0.065 centesimi
Diecimila domande costano 6.5 euro
```

La riga che comincia con `#` è un commento: Python la salta, serve a chi legge. `round(numero, 3)` arrotonda a tre cifre dopo la virgola.

Una domanda sola costa pochissimo. Ma un programma può farne migliaia senza che nessuno se ne accorga, e il conto sale. Nota anche che di solito i token in uscita costano più di quelli in entrata: una risposta lunga pesa più di una domanda lunga. I prezzi veri cambiano da modello a modello e sono pubblicati da chi li offre.

> **Prova tu.** Premi «Modifica», allunga la risposta con un'altra frase e premi di nuovo «Esegui». Di quanto ti aspetti che salga il costo?

### La chiamata vera a Claude

Fin qui abbiamo usato il modellino. Parlare con un modello vero è diverso, perché un modello grande non sta sul tuo computer: sta su quelli di chi lo ha costruito. Un programma ci arriva attraverso una **API**, cioè uno sportello a cui i programmi fanno richieste. Mandi un testo, ricevi un testo.

Per usare lo sportello serve una **chiave API**: una password personale che dice chi sta chiedendo, e a chi mandare il conto. Una chiave non si scrive mai in un file condiviso e non si mostra a nessuno.

Il codice qui sotto è la richiesta vera. In questa pagina non si può eseguire, perché richiede una chiave API: si esegue nei notebook in fondo alla pagina.

```py
import anthropic

client = anthropic.Anthropic()
risposta = client.messages.create(
    model="claude-opus-5-5",
    max_tokens=1000,
    system="Sei un tutor paziente. Rispondi in italiano semplice.",
    messages=[{"role": "user", "content": "Che cos'è un token?"}],
)
print("".join(b.text for b in risposta.content if b.type == "text"))
```

Si legge così. `model` dice a quale modello stai scrivendo. `max_tokens` è il tetto: la risposta non può superare quel numero di token, e quindi quel costo. `messages` contiene la tua domanda. `system` è il **prompt di sistema**: istruzioni generali che valgono per tutta la conversazione, cioè chi è l'interlocutore e in che tono rispondere. Cambiandolo, la stessa domanda riceve risposte molto diverse.

Nota la somiglianza con il nostro `genera`: anche lì davamo un inizio e ricevevamo una continuazione. La differenza sta nella grandezza di ciò che c'è in mezzo.

### Parole trasformate in numeri

Ultima idea. Come fa un programma a sapere che «re» e «regina» hanno a che fare l'una con l'altra, e «mela» no? Con un **embedding**: ogni parola diventa una lista di numeri, e parole di significato simile hanno numeri simili. Qui i numeri li scriviamo a mano, tre per parola: quanto la parola ha a che fare con il potere, con le persone, con il cibo.

```python
#              potere  persona  cibo
vettori = {
    "re":         [0.9, 0.9, 0.0],
    "regina":     [0.9, 0.8, 0.1],
    "imperatore": [1.0, 0.9, 0.0],
    "contadino":  [0.1, 0.9, 0.3],
    "mela":       [0.0, 0.1, 0.9],
    "pera":       [0.0, 0.0, 1.0],
}

for parola in ["re", "regina", "mela"]:
    print(parola, vettori[parola])
```

```text
re [0.9, 0.9, 0.0]
regina [0.9, 0.8, 0.1]
mela [0.0, 0.1, 0.9]
```

Una lista di numeri come questa si chiama vettore. Guarda «re» e «regina»: i tre numeri sono quasi uguali. «mela» è tutta un'altra cosa.

Questa è una simulazione molto semplificata. In un embedding vero i numeri non sono tre ma centinaia o migliaia, non li scrive nessuno a mano e non hanno un nome come «potere» o «cibo»: li ricava un modello, dai testi. L'effetto però è quello che vedi: significati vicini, numeri vicini.

### Misurare quanto due parole si somigliano

Per dire «quanto sono vicini» due vettori serve una misura. La più usata si chiama **similarità del coseno**: dà un numero vicino a 1 se i due vettori puntano nella stessa direzione, vicino a 0 se non hanno niente in comune. La calcoliamo a mano, usando i vettori del riquadro precedente.

```python
import math

def somiglianza(a, b):
    prodotto = sum(x * y for x, y in zip(a, b))
    lunghezza_a = math.sqrt(sum(x * x for x in a))
    lunghezza_b = math.sqrt(sum(y * y for y in b))
    return prodotto / (lunghezza_a * lunghezza_b)

for altra in ["regina", "imperatore", "contadino", "mela"]:
    print(f"re e {altra}: {somiglianza(vettori['re'], vettori[altra]):.2f}")
```

```text
re e regina: 0.99
re e imperatore: 1.00
re e contadino: 0.74
re e mela: 0.08
```

Non serve capire ogni passaggio del calcolo. `zip(a, b)` mette in coppia i numeri dei due vettori, primo con primo, secondo con secondo. Si moltiplicano le coppie, si sommano, e si divide per le lunghezze dei due vettori. `math.sqrt` è la radice quadrata.

Conta il risultato: «re» è molto vicino a «regina» e a «imperatore», un po' meno a «contadino», lontanissimo da «mela». Il programma non sa che cosa sia un re. Ma con questi numeri può trovare i testi che parlano dello stesso argomento anche quando usano parole diverse. È così che funziona la ricerca «per significato».

> **Prova tu.** Premi «Modifica» nel riquadro dei vettori, aggiungi una riga per `"pane"` con tre numeri scelti da te, premi «Esegui» lì, poi qui aggiungi `"pane"` alla lista e premi di nuovo «Esegui». A quale parola ti aspetti che sia più vicino?

### Dalla pagina ai notebook

Nei notebook in fondo alla pagina si lavora con gli strumenti veri. Crei una chiave, fai la prima richiesta a Claude e generi un testo cambiando il prompt di sistema. In quelli sugli embedding, che non richiedono chiavi, misuri quanto due frasi intere si somigliano e cerchi un testo per significato. I notebook a pagamento li esegue chi insegna, proiettando lo schermo.

**Parole che ritroverai a informatica:** funzione, ciclo, condizione, dizionario, probabilità, seme, vettore, API, richiesta, chiave.
