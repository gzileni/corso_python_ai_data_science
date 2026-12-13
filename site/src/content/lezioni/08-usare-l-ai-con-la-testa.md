---
numero: 8
titolo: "Usare l'AI con la testa"
sommario: "Quattro abitudini per studiare con un assistente senza farsi sostituire: verificare, proteggere, dichiarare, continuare a pensare."
durataVideo: 3
video: "video/08-usare-ai.mp4"
nelVideo:
  - "Lo stesso compito affrontato in due modi: farselo fare e farsi interrogare."
  - "Una risposta controllata passo passo, fino a trovare il punto che non regge."
  - "Che cosa non si scrive mai in una chat con un assistente."
parole:
  - termine: "Verifica"
    significato: "Controllare un'affermazione su una fonte indipendente, che puoi aprire e leggere."
  - termine: "Dato personale"
    significato: "Un'informazione che riguarda una persona riconoscibile: te, un compagno, un familiare."
  - termine: "Bias"
    significato: "Una distorsione sistematica. Un modello eredita quelle presenti nei testi su cui ha imparato."
  - termine: "Paternità"
    significato: "Chi ha fatto davvero il lavoro, e quindi chi ne risponde."
domande:
  - "Dove passa il confine tra farsi aiutare e farsi sostituire? È lo stesso per ogni materia?"
  - "Se un assistente traduce la versione meglio di te, che senso ha imparare a tradurre?"
  - "Quali regole vorresti che la tua classe si desse sull'uso di questi strumenti?"
pratica:
  - "2_ai/4_image.ipynb"
  - "2_ai/7_function_calling.ipynb"
oltre:
  - "2_ai/agents/1_start.ipynb"
avvisoPratica: "Questi notebook usano le API di Claude e richiedono una chiave API a pagamento: in classe li esegue chi insegna, proiettando lo schermo."
libri:
  - libro: "pythonlearn"
    dove: "Capitolo 13, «Utilizzo di servizi Web»"
---

## L'idea

Dalle lezioni precedenti sai tre cose: un assistente scrive continuazioni plausibili, ha imparato dagli esempi che ha visto, e usa lo stesso tono quando ha ragione e quando sbaglia. Da qui vengono quattro abitudini.

Non sono abitudini nuove. In storia le conosci già con un altro nome: **critica delle fonti**. Davanti a un documento ti chiedi chi lo ha scritto, come faceva a saperlo, e se un'altra fonte dice la stessa cosa. Un cronista medievale che racconta una battaglia di cent'anni prima non viene buttato via, e nemmeno creduto sulla parola: viene confrontato. Con un assistente si fa lo stesso. È una fonte comoda, veloce, spesso utile. Non è una fonte che si cita senza controllare.

Perché ti serve? Perché questi strumenti li userai comunque, a scuola e dopo. La differenza tra chi ne ricava qualcosa e chi ci rimette la fa il modo di usarli, non lo strumento.

## Verificare

Tratta ogni risposta come l'appunto di un compagno molto brillante e a volte distratto: utile per partire, mai sufficiente per consegnare. Date, nomi, citazioni e numeri si controllano su una fonte che puoi aprire, cioè il libro di testo, un dizionario, un'enciclopedia.

Un esempio. Chiedi una frase di Cicerone sull'amicizia, con l'opera e il paragrafo. La risposta può contenere una frase in bel latino, il titolo giusto e un numero di paragrafo sbagliato. Oppure una frase che Cicerone non ha mai scritto, ma che gli somiglia molto. Dalla forma non lo capisci: devi aprire il testo.

Se chiedi le fonti all'assistente, aprile. Una fonte che non esiste, o che dice un'altra cosa, è un errore frequente.

C'è poi un errore più difficile da vedere, perché non riguarda un singolo fatto. Un modello impara dai testi, e i testi hanno le loro distorsioni: parlano molto di alcuni autori, paesi e punti di vista, e poco di altri. Questa distorsione si chiama **bias**, e il modello la eredita. Se gli chiedi «dieci grandi scrittori» e l'elenco contiene quasi solo uomini europei, non è un giudizio sulla letteratura: è lo specchio di ciò che ha letto di più. Vale la pena chiedersi sempre che cosa manca.

## Proteggere

Quello che scrivi in una chat esce dal tuo quaderno. Non inserire dati personali, tuoi o di altri: nomi e cognomi dei compagni, indirizzi, numeri di telefono, fotografie di persone, questioni di salute o di famiglia. Se devi farti aiutare con un testo che parla di qualcuno, togli prima i nomi.

In pratica: invece di «la mia compagna Giulia Rossi, che abita in via Roma, ha litigato con me» puoi scrivere «una mia compagna ha litigato con me». Il consiglio che ricevi è lo stesso, e Giulia resta fuori.

Molti di questi servizi, inoltre, hanno un'età minima per l'uso: prima di aprire un account controlla le condizioni e parlane con un adulto.

## Dichiarare

Se hai usato un assistente per un compito, dillo, e di' come. «Mi sono fatto spiegare l'ablativo assoluto e poi ho tradotto da solo» è una cosa. Consegnare una traduzione non tua è un'altra, e non cambia se a farla è stata una macchina invece di un compagno.

È la stessa regola delle note e della bibliografia. Quando in un tema riporti l'idea di un critico, scrivi di chi è. Non lo fai per umiltà: lo fai perché chi legge deve sapere che cosa è tuo e che cosa no. La firma sotto un compito dice «di questo rispondo io».

Le regole le stabilisce il docente, materia per materia. Se non sono chiare, chiedi prima.

## Continuare a pensare

Lo stesso strumento può toglierti la fatica che ti fa imparare oppure aiutarti a farla meglio. La differenza sta in che cosa gli chiedi.

Davanti a una versione di latino, «traducimi questo passo» ti dà un testo e ti lascia come prima. «Non capisco la funzione di questo participio: fammi delle domande finché ci arrivo» ti lascia con qualcosa in più. Lo stesso vale per un tema: chiedere la scaletta finita è diverso dal chiedere quali obiezioni si possono fare alla tua.

Altre richieste che ti lasciano più preparato di prima:

- «Ho scritto questo riassunto del canto di Ulisse. Che cosa ho dimenticato?»
- «Interrogami sulle cause della prima guerra mondiale, una domanda alla volta, e non dirmi la risposta finché non ci provo.»
- «Questa è la mia traduzione. Indicami dove sbaglio, senza correggere tu.»

Una regola semplice: usa l'assistente per farti interrogare, non per farti sostituire.

## Prova tu

Questa attività si fa in classe, con l'account del docente e lo schermo proiettato.

Scegliete un argomento che conoscete bene, appena studiato. Fate all'assistente una domanda precisa e chiedete di indicare le fonti. Poi dividetevi in gruppi: ogni gruppo controlla un'affermazione della risposta sul libro di testo.

Quante affermazioni reggono? Ce n'è una imprecisa, o detta in modo troppo sicuro? Scrivete insieme una versione corretta della risposta, e confrontate quanto tempo ha richiesto scriverla e quanto controllarla.

## Al computer

Il codice qui sotto si esegue dentro questa pagina: in cima a ogni riquadro c'è il tasto «Esegui». La prima volta ci vogliono alcuni secondi, perché il browser deve preparare Python; poi è immediato. Con «Modifica» puoi cambiare qualsiasi cosa: non si rompe niente, e puoi sempre tornare al codice di partenza. Esegui i riquadri in ordine, dall'alto in basso, perché ognuno usa ciò che è stato preparato in quelli prima.

Una cosa va detta subito. In questa pagina non c'è Claude. Al suo posto c'è un **modello finto**: una funzione di poche righe che riconosce alcune parole chiave e risponde secondo regole scritte da noi. Tutto il resto è **vero**: gli strumenti, il giro tra modello e programma, i controlli. È come provare una scena con una controfigura: l'attore non è quello, ma i movimenti sono gli stessi. Le chiamate vere a Claude richiedono una chiave a pagamento e stanno nei notebook in fondo alla pagina.

### Uno strumento vero: contare le parole

Un modello linguistico, da solo, fa male i conti: scrive il numero che gli sembra probabile. Python invece conta senza sbagliare. Cominciamo allora da uno strumento, cioè da una funzione normale che fa un lavoro preciso.

```python
def conta_parole(testo):
    return len(testo.split())

print(conta_parole("Arma virumque cano"))
```

```text
3
```

Questa è una funzione come quelle della lezione 2. `split()` taglia il testo dove trova gli spazi, `len` conta i pezzi. Qui non c'è niente di finto e niente di intelligente: tre parole sono tre parole.

> **Prova tu.** Premi «Modifica», metti al posto del verso di Virgilio una frase tua e premi di nuovo «Esegui». Quante parole ti aspetti?

### Un secondo strumento: una tabella di temperature

Un modello non sa che tempo fa oggi: ha imparato da testi del passato. Un programma invece può andare a guardare. Nel notebook lo strumento chiede la temperatura a un servizio meteo in rete. Qui la rete non c'è, quindi usiamo una tabella scritta a mano, con numeri inventati.

```python
temperature = {"Firenze": 14, "Ravenna": 11, "Bari": 17}

def temperatura(citta):
    return temperature[citta]

print(temperatura("Bari"), "gradi a Bari")
```

```text
17 gradi a Bari
```

`temperature` è un dizionario: a ogni città corrisponde un numero. La funzione `temperatura` va a leggere il numero giusto. Lo strumento è vero, nel senso che è una vera funzione Python. Sono i dati a essere inventati.

> **Prova tu.** Premi «Modifica», aggiungi al dizionario la tua città con una temperatura, chiedi quella al posto di Bari e premi di nuovo «Esegui».

### Il modello finto chiede uno strumento

Ecco la controfigura. `modello_finto` riceve una domanda e decide che cosa gli serve. Non risponde subito: se riconosce che serve uno strumento, **chiede** al programma di usarlo, dicendo quale e con quale valore.

```python
def modello_finto(domanda):
    if "temperatura" in domanda:
        for citta in temperature:
            if citta in domanda:
                return {"strumento": "temperatura", "valore": citta}
    if "parole" in domanda and "«" in domanda:
        verso = domanda.split("«")[1].split("»")[0]
        return {"strumento": "conta_parole", "valore": verso}
    return {"testo": "Rispondo senza strumenti, con quello che ho imparato dai testi."}

richiesta = modello_finto("Che temperatura c'è adesso a Bari?")
print(richiesta)
```

```text
{'strumento': 'temperatura', 'valore': 'Bari'}
```

Guarda l'uscita: non è una risposta, è una richiesta. Dice «mi serve lo strumento `temperatura`, con il valore Bari». Il modello vero fa lo stesso: quando gli serve uno strumento si ferma e lo chiede.

Questa è la parte finta. Il nostro `modello_finto` cerca la parola «temperatura» e il nome di una città, oppure la parola «parole» e un verso tra virgolette: sono regole rigide, scritte da noi con degli `if`. Claude non ha regole del genere. Capisce la richiesta anche se è scritta in cento modi diversi, perché calcola la continuazione più probabile, e la continuazione più probabile di quella domanda è «chiedo lo strumento del meteo».

> **Prova tu.** Premi «Modifica», cambia la domanda in `"Fa freddo oggi a Bari?"` e premi di nuovo «Esegui». Il modello finto capisce ancora? Perché?

### Il programma esegue, il modello no

Il modello ha solo chiesto. A eseguire la funzione è il programma, cioè tu. Usiamo la `richiesta` del riquadro precedente: cerchiamo lo strumento con quel nome e lo facciamo lavorare.

```python
strumenti = {"conta_parole": conta_parole, "temperatura": temperatura}

nome = richiesta["strumento"]
valore = richiesta["valore"]
risultato = strumenti[nome](valore)

print("Strumento richiesto:", nome)
print("Valore:", valore)
print("Risultato:", risultato)
```

```text
Strumento richiesto: temperatura
Valore: Bari
Risultato: 17
```

`strumenti` è un dizionario un po' speciale: i suoi valori sono funzioni. Con `strumenti[nome]` prendiamo la funzione che ha quel nome, e con `(valore)` la eseguiamo.

Questo passaggio è importante, ed è tutto vero. Un modello non può fare niente da solo: può solo chiedere. Chi programma decide quali strumenti mettere nell'elenco. Se uno strumento non c'è, il modello non può usarlo.

### Il giro completo

Mettiamo insieme i tre passi in una sola funzione. Il modello chiede, il programma esegue, e il risultato torna al modello, che scrive la risposta per la persona.

```python
def chiedi(domanda):
    richiesta = modello_finto(domanda)
    if "testo" in richiesta:
        return richiesta["testo"]
    risultato = strumenti[richiesta["strumento"]](richiesta["valore"])
    if richiesta["strumento"] == "temperatura":
        return f"A {richiesta['valore']} ci sono {risultato} gradi."
    return f"Il verso «{richiesta['valore']}» ha {risultato} parole."

print(chiedi("Che temperatura c'è adesso a Firenze?"))
print(chiedi("Quante parole ha il verso «Nel mezzo del cammin di nostra vita»?"))
print(chiedi("Chi era Virgilio?"))
```

```text
A Firenze ci sono 14 gradi.
Il verso «Nel mezzo del cammin di nostra vita» ha 7 parole.
Rispondo senza strumenti, con quello che ho imparato dai testi.
```

Questo giro si chiama *function calling*, cioè «chiamata di funzione». È una divisione dei compiti sensata: il modello capisce la richiesta e scrive la frase, il programma fa il lavoro preciso. Il numero 14 non è inventato: viene dalla tabella. Il numero 7 non è «probabile»: è contato.

Nella simulazione l'ultima frase è composta con uno stampo fisso (`f"A ... ci sono ... gradi."`). Un modello vero la scrive di volta in volta, con parole sue.

> **Prova tu.** Premi «Modifica», aggiungi una quarta riga con `print(chiedi("Che temperatura c'è a Milano?"))` e premi di nuovo «Esegui». Milano non è nella tabella: che cosa ti aspetti che succeda?

### Come si descrive uno strumento a Claude

Nel giro vero, il modello non vede il codice della funzione. Vede una descrizione: come si chiama lo strumento, a che cosa serve, quali valori vuole. Il codice qui sotto non si esegue in questa pagina, perché richiede una chiave API: si esegue nei notebook in fondo alla pagina.

```py
strumenti = [
    {
        "name": "temperatura",
        "description": "Restituisce la temperatura attuale, in gradi Celsius, in una città.",
        "input_schema": {
            "type": "object",
            "properties": {
                "citta": {"type": "string", "description": "Il nome della città"},
            },
            "required": ["citta"],
        },
    }
]
```

Più la descrizione è chiara, meglio il modello capisce quando usare lo strumento. Questo elenco si passa nella richiesta con `tools=strumenti`. Nel notebook lo strumento chiede latitudine e longitudine invece del nome della città, ma la forma è la stessa.

E questa è la richiesta vera a Claude, nella sua forma più semplice, senza strumenti. Anche questa richiede la chiave e si esegue nei notebook:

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

### Un agente decide il passo successivo

Un **agente** è un modello che ripete il giro più volte senza aspettare una persona: sceglie uno strumento, legge il risultato, decide il passo successivo. Per simularlo ci serve una funzione che guardi il compito e gli appunti presi finora, e dica che cosa fare adesso.

```python
def prossimo_passo(compito, appunti):
    verso = compito.split("«")[1].split("»")[0]
    if verso not in appunti:
        return {"strumento": "conta_parole", "valore": verso}
    for citta in temperature:
        if citta in compito and citta not in appunti:
            return {"strumento": "temperatura", "valore": citta}
    return {"testo": "Ho finito. Ecco che cosa ho trovato: " + str(appunti)}

compito = "Conta le parole di «Arma virumque cano» e dimmi la temperatura a Firenze e a Ravenna."
print(prossimo_passo(compito, {}))
```

```text
{'strumento': 'conta_parole', 'valore': 'Arma virumque cano'}
```

`appunti` è un dizionario che all'inizio è vuoto: `{}`. Ci finiranno i risultati, uno per ogni cosa già fatta. La funzione controlla che cosa manca ancora. Se il verso non è stato contato, chiede di contarlo. Se manca una città, chiede quella. Se non manca niente, scrive la risposta finale.

Anche questa è la parte finta: l'ordine dei passi lo abbiamo deciso noi, con gli `if`. Un agente vero decide da solo, leggendo il compito e i risultati ottenuti fino a quel momento.

### L'agente al lavoro, passo dopo passo

Ora il ciclo, che è la parte vera. Chiede al modello il prossimo passo, esegue lo strumento, scrive il risultato negli appunti e ricomincia. Si ferma quando il modello ha finito, oppure quando ha fatto troppi passi.

```python
appunti = {}
massimo_passi = 5

for passo in range(1, massimo_passi + 1):
    mossa = prossimo_passo(compito, appunti)
    if "testo" in mossa:
        print(f"Passo {passo}: {mossa['testo']}")
        break
    risultato = strumenti[mossa["strumento"]](mossa["valore"])
    appunti[mossa["valore"]] = risultato
    print(f"Passo {passo}: usa {mossa['strumento']}({mossa['valore']!r}) -> {risultato}")
else:
    print("Mi fermo: troppi passi.")
```

```text
Passo 1: usa conta_parole('Arma virumque cano') -> 3
Passo 2: usa temperatura('Firenze') -> 14
Passo 3: usa temperatura('Ravenna') -> 11
Passo 4: Ho finito. Ecco che cosa ho trovato: {'Arma virumque cano': 3, 'Firenze': 14, 'Ravenna': 11}
```

Leggi l'uscita come un diario. Tre volte l'agente usa uno strumento, la quarta volta scrive la risposta. `break` interrompe il ciclo quando il lavoro è finito. Il ramo `else` in fondo scatta solo se il ciclo arriva alla fine senza `break`, cioè se i passi non sono bastati.

`massimo_passi` è un limite di sicurezza, ed è una cosa seria. Più passi un agente fa da solo, più lavoro sbriga. Ma ci sono anche più punti in cui un errore passa inosservato, perché nessuno guarda ogni passo. Per questo a un agente si danno pochi strumenti, limiti chiari, e una persona che controlla prima delle azioni importanti. Stampare ogni passo, come qui, serve proprio a questo: poter rileggere che cosa ha fatto.

> **Prova tu.** Premi «Modifica», cambia `massimo_passi = 5` in `massimo_passi = 2` e premi di nuovo «Esegui». Che cosa ti aspetti che scriva l'agente?

### Le istruzioni generali cambiano la risposta

Il **prompt di sistema** è il testo di istruzioni generali che vale per tutta la conversazione. Nella lezione hai visto la differenza tra farsi tradurre un passo e farsi interrogare. Con il prompt di sistema si può chiedere al modello di comportarsi sempre nel secondo modo. Lo simuliamo.

```python
def modello_finto_con_istruzioni(sistema, domanda):
    if "non dare la soluzione" in sistema:
        return "Proviamo insieme. Qual è il verbo? E in che caso è «arma»?"
    return "«Canto le armi e l'eroe»."

domanda = "Traduci: «Arma virumque cano»."

print("Senza istruzioni particolari:")
print(" ", modello_finto_con_istruzioni("Rispondi in italiano.", domanda))
print("Con un tutor:")
print(" ", modello_finto_con_istruzioni("Sei un tutor: non dare la soluzione, fai domande.", domanda))
```

```text
Senza istruzioni particolari:
  «Canto le armi e l'eroe».
Con un tutor:
  Proviamo insieme. Qual è il verbo? E in che caso è «arma»?
```

La domanda è identica, la risposta no. Nella simulazione c'è un semplice `if` che cerca le parole «non dare la soluzione». In un modello vero non c'è nessun `if`: le istruzioni sono testo che viene prima della domanda, e spostano le probabilità di tutto ciò che il modello scriverà dopo.

Nella richiesta vera a Claude, che hai visto più su, il prompt di sistema è la riga `system=...`. Puoi scriverne uno anche tu, in una chat: «Fammi da tutor. Non darmi la soluzione, fammi una domanda alla volta.»

> **Prova tu.** Premi «Modifica», cambia la seconda istruzione in `"Sei un tutor severo."` e premi di nuovo «Esegui». Che risposta ti aspetti, e perché?

### Controllare ciò che dice il modello

Prima abitudine: verificare. Anche questo si può fare con un programma, se hai una fonte di cui ti fidi. Qui la fonte è un piccolo dizionario scritto da noi, come se fosse l'indice del libro di letteratura. Le affermazioni «del modello» le scriviamo a mano: una è giusta, una è sbagliata, una riguarda un'opera che la fonte non cita.

```python
fonte = {
    "Divina Commedia": "Dante Alighieri",
    "Canzoniere": "Francesco Petrarca",
    "Decameron": "Giovanni Boccaccio",
}
dice_il_modello = [
    ("Divina Commedia", "Dante Alighieri"),
    ("Decameron", "Francesco Petrarca"),
    ("Orlando furioso", "Ludovico Ariosto"),
]
for opera, autore in dice_il_modello:
    if opera not in fonte:
        print(f"{opera}: NON VERIFICATA, la fonte non ne parla")
    elif fonte[opera] == autore:
        print(f"{opera}: confermata")
    else:
        print(f"{opera}: SMENTITA, la fonte dice {fonte[opera]}")
```

```text
Divina Commedia: confermata
Decameron: SMENTITA, la fonte dice Giovanni Boccaccio
Orlando furioso: NON VERIFICATA, la fonte non ne parla
```

Il controllo è vero: confronta ogni affermazione con la fonte e dà uno di tre giudizi. `if`, `elif`, `else` sono le tre strade: l'opera non c'è nella fonte, c'è e l'autore coincide, c'è e l'autore è un altro.

Guarda bene la terza riga. L'Orlando furioso è davvero di Ariosto. Ma la nostra fonte non lo dice, quindi il programma non può confermarlo. «Non verificata» non vuol dire «falsa»: vuol dire «devo cercare un'altra fonte». È la differenza tra ciò che è vero e ciò che hai controllato.

> **Prova tu.** Premi «Modifica», aggiungi alla fonte la riga `"Orlando furioso": "Ludovico Ariosto",` e premi di nuovo «Esegui». Che cosa cambia nella terza riga?

### Prima di inviare: un controllo sui dati personali

Seconda abitudine: proteggere. Un programma può dare un'occhiata a un messaggio prima che parta e avvisare se contiene qualcosa che non dovrebbe uscire. Qui controlliamo due cose: i nomi di un elenco della classe (inventato) e le sequenze lunghe di cifre, che potrebbero essere un numero di telefono.

```python
nomi_della_classe = ["Giulia", "Rossi", "Matteo", "Bianchi"]

def controlla(messaggio):
    avvisi = []
    for parola in messaggio.replace(",", " ").replace(".", " ").split():
        if parola in nomi_della_classe:
            avvisi.append("nome: " + parola)
        if parola.isdigit() and len(parola) >= 9:
            avvisi.append("forse un telefono: " + parola)
    return avvisi

print(controlla("Giulia Rossi mi ha scritto dal 3331234567, che cosa rispondo?"))
print(controlla("Una compagna mi ha scritto un messaggio scortese, che cosa rispondo?"))
```

```text
['nome: Giulia', 'nome: Rossi', 'forse un telefono: 3331234567']
[]
```

La funzione guarda le parole una per una. `isdigit()` chiede: questa parola è fatta solo di cifre? Se sì, ed è lunga almeno nove cifre, la segnala. La lista vuota `[]` nella seconda riga vuol dire «nessun avviso»: il messaggio riscritto senza nomi può partire.

Un controllo così semplice è vero, ma non basta: non riconosce un indirizzo, un soprannome, una fotografia. Il controllo migliore resti tu, prima di premere invio.

> **Prova tu.** Premi «Modifica», scrivi un messaggio tuo dentro `controlla("...")` e premi di nuovo «Esegui». Riesci a scrivere un dato personale che il programma non vede?

### Oltre il testo: le immagini

Un assistente non lavora solo con il testo scritto. Può ricevere un'immagine e descriverla, ascoltare un audio e trascriverlo. Valgono le stesse quattro abitudini: quello che dice di vedere in una fotografia va verificato come ogni altra risposta, e una fotografia di persone è un dato personale.

### Che cosa hai imparato in otto lezioni

Sai che cos'è un dato e come si mette in tabella. Sai leggere un programma una riga alla volta, e riconosci variabili, liste, dizionari, cicli e funzioni. Sai contare le parole di un testo, leggere un grafico con sospetto, spiegare come impara una macchina e perché un modello linguistico può sbagliare con sicurezza.

Sono le basi su cui lavora chi fa data science e intelligenza artificiale. Il passo successivo è la pratica: torna sui riquadri di queste pagine, cambia gli esempi, rompi qualcosa e aggiustalo.

Nei notebook in fondo alla pagina, che richiedono una chiave e in classe esegue chi insegna, si vede tutto questo con Claude al posto del modello finto: gli si fa analizzare un'immagine, gli si dà una funzione da usare, e poi lo si guarda lavorare da solo come agente.

**Parole che ritroverai a informatica:** funzione, parametro, valore di ritorno, dizionario, ciclo, condizione, API, strumento, agente.
