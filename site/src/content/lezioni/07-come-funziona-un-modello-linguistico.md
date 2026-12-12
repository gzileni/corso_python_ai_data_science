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

Hai pensato «vita» senza esitare. Non hai consultato niente: hai incontrato quella sequenza abbastanza volte da sapere come continua. Ora prova con «Ieri a pranzo ho mangiato…». Qui le continuazioni possibili sono molte, alcune più probabili di altre.

Un **modello linguistico** fa esattamente questo, e non fa altro. Riceve un testo e calcola quale pezzetto ha più probabilità di venire dopo. Lo aggiunge, rilegge tutto, calcola il successivo. Un paragrafo intero nasce così, un pezzetto alla volta.

Quei pezzetti si chiamano **token**: a volte sono parole intere, a volte parti di parola.

## Da dove gli viene quello che scrive

Il modello è stato addestrato, come nella lezione precedente, su una quantità enorme di testi. Da lì ha ricavato come si combinano le parole: la grammatica, lo stile, e anche moltissime informazioni, perché nei testi le informazioni ci sono.

Ma quello che ha imparato è *come continua un testo*, non *che cosa è vero*. Di solito le due cose coincidono: dopo «la capitale della Francia è» la continuazione più probabile è anche quella corretta. Non sempre, però.

## Perché sbaglia con tanta sicurezza

Chiedi a un modello la data di un evento poco noto, o una citazione precisa con numero di pagina. Può rispondere con una frase perfetta nella forma e falsa nei fatti. Si parla di **allucinazione**.

Non sta mentendo, perché per mentire bisogna sapere la verità. Sta facendo ciò per cui è costruito: produrre una continuazione plausibile. E il tono resta lo stesso quando ha ragione e quando ha torto, quindi dal tono non si capisce niente.

Due conseguenze pratiche. La stessa domanda, fatta due volte, può ricevere risposte diverse. E alcuni assistenti oggi possono cercare sul web e indicare le fonti: è un aiuto, a patto di aprirle e controllare che dicano davvero ciò che viene loro attribuito.

## Prova tu

Senza computer. Uno studente scrive alla lavagna l'inizio di una frase. Ognuno, su un foglio, scrive la parola che secondo lui viene dopo. Si contano le risposte: la più votata è la «continuazione più probabile» della classe. La si aggiunge alla lavagna e si ripete, per dieci parole.

Rileggete la frase ottenuta. È grammaticale? Ha senso? È vera? Avete appena fatto, a mano e lentamente, il lavoro di un modello linguistico.

## Al computer

Con quello che sai dalla lezione 4 puoi costruire un modello linguistico in miniatura. È minuscolo, ma l'idea è la stessa di quelli grandi.

### Un modello linguistico di cinque righe

Prendiamo un testo e chiediamoci: quale parola viene più spesso dopo «il»?

```python
from collections import Counter

testo = "il gatto dorme il gatto mangia il cane dorme"
parole = testo.split()

dopo_il = []
for i in range(len(parole) - 1):
    if parole[i] == "il":
        dopo_il.append(parole[i + 1])

print(Counter(dopo_il).most_common(1))
```

```text
[('gatto', 2)]
```

Il ciclo scorre le parole una per una. Ogni volta che trova «il», mette da parte la parola che viene subito dopo. Alla fine conta: dopo «il», in questo testo, la parola più probabile è «gatto».

Questo piccolo modello ha «imparato» da nove parole e guarda solo la parola precedente. Un modello vero impara da miliardi di frasi e tiene conto di tutto il testo che ha davanti. Ma la domanda è sempre la stessa: che cosa viene dopo?

Nota anche un'altra cosa. Il nostro modello dirà «il gatto» anche se nella stanza c'è un cane. Sa che cosa è frequente nei testi che ha visto, non che cosa è vero.

### Parlare con un modello vero

Un modello grande non sta sul tuo computer: sta su quelli di chi lo ha costruito. Un programma ci arriva attraverso una **API**, cioè uno sportello a cui i programmi fanno richieste. Mandi un testo, ricevi un testo.

Per usare lo sportello serve una **chiave API**: una password personale che dice chi sta chiedendo. Si paga a consumo, e il consumo si misura in token. Una chiave non si scrive mai in un file condiviso e non si mostra a nessuno.

### Due parole che troverai nei notebook

Il **prompt di sistema** è un testo di istruzioni generali che vale per tutta la conversazione: chi è l'interlocutore, in che tono rispondere, che cosa evitare. Cambiandolo, la stessa domanda riceve risposte molto diverse.

Un **embedding** è un testo trasformato in una lista di numeri, fatta in modo che testi di significato simile abbiano numeri vicini. È così che un programma trova i documenti che parlano dello stesso argomento, anche se usano parole diverse.

Nei notebook crei una chiave, fai la prima richiesta a Claude e generi un testo cambiando le istruzioni. In quelli sugli embedding, che non richiedono chiavi, misuri quanto due frasi si somigliano e cerchi un testo per significato.

**Parole che ritroverai a informatica:** ciclo, condizione, API, richiesta, chiave.
