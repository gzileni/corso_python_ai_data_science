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
  - "2_ai/5_audio.ipynb"
  - "2_ai/agents/1_start.ipynb"
avvisoPratica: "Questi notebook usano ancora le API OpenAI di inizio 2025 e sono in riscrittura. Richiedono una chiave API a pagamento: in classe li esegue il docente, proiettando lo schermo."
libri:
  - libro: "pythonlearn"
    dove: "Capitolo 13, «Utilizzo di servizi Web»"
---

## L'idea

Dalle lezioni precedenti sai tre cose: un assistente scrive continuazioni plausibili, ha imparato dagli esempi che ha visto, e usa lo stesso tono quando ha ragione e quando sbaglia. Da qui vengono quattro abitudini.

## Verificare

Tratta ogni risposta come l'appunto di un compagno molto brillante e a volte distratto: utile per partire, mai sufficiente per consegnare. Date, nomi, citazioni e numeri si controllano su una fonte che puoi aprire, cioè il libro di testo, un dizionario, un'enciclopedia.

Se chiedi le fonti all'assistente, aprile. Una fonte che non esiste, o che dice un'altra cosa, è un errore frequente.

## Proteggere

Quello che scrivi in una chat esce dal tuo quaderno. Non inserire dati personali, tuoi o di altri: nomi e cognomi dei compagni, indirizzi, numeri di telefono, fotografie di persone, questioni di salute o di famiglia. Se devi farti aiutare con un testo che parla di qualcuno, togli prima i nomi.

Molti di questi servizi, inoltre, hanno un'età minima per l'uso: prima di aprire un account controlla le condizioni e parlane con un adulto.

## Dichiarare

Se hai usato un assistente per un compito, dillo, e di' come. «Mi sono fatto spiegare l'ablativo assoluto e poi ho tradotto da solo» è una cosa. Consegnare una traduzione non tua è un'altra, e non cambia se a farla è stata una macchina invece di un compagno.

Le regole le stabilisce il docente, materia per materia. Se non sono chiare, chiedi prima.

## Continuare a pensare

Lo stesso strumento può toglierti la fatica che ti fa imparare oppure aiutarti a farla meglio. La differenza sta in che cosa gli chiedi.

Davanti a una versione di latino, «traducimi questo passo» ti dà un testo e ti lascia come prima. «Non capisco la funzione di questo participio: fammi delle domande finché ci arrivo» ti lascia con qualcosa in più. Lo stesso vale per un tema: chiedere la scaletta finita è diverso dal chiedere quali obiezioni si possono fare alla tua.

Una regola semplice: usa l'assistente per farti interrogare, non per farti sostituire.

## Prova tu

Questa attività si fa in classe, con l'account del docente e lo schermo proiettato.

Scegliete un argomento che conoscete bene, appena studiato. Fate all'assistente una domanda precisa e chiedete di indicare le fonti. Poi dividetevi in gruppi: ogni gruppo controlla un'affermazione della risposta sul libro di testo.

Quante affermazioni reggono? Ce n'è una imprecisa, o detta in modo troppo sicuro? Scrivete insieme una versione corretta della risposta, e confrontate quanto tempo ha richiesto scriverla e quanto controllarla.

## Al computer

Un assistente non lavora solo con il testo scritto. Può ricevere un'immagine e descriverla, ascoltare un audio e trascriverlo. Valgono le stesse quattro abitudini: quello che dice di vedere in una fotografia va verificato come ogni altra risposta, e una fotografia di persone è un dato personale.

### Dare uno strumento a un modello

Un modello linguistico, da solo, fa male i conti: scrive il numero che gli sembra probabile. Python invece conta senza sbagliare.

```python
def conta_parole(testo):
    return len(testo.split())

print(conta_parole("Arma virumque cano"))
```

```text
3
```

Questa è una funzione come quelle della lezione 2. Chi programma può descriverla al modello: «se ti serve contare le parole, c'è questo strumento». Quando arriva una domanda di quel tipo, il modello non inventa la risposta: chiede al programma di eseguire la funzione, e usa il risultato. Si chiama *function calling*, cioè «chiamata di funzione».

È una divisione dei compiti sensata. Il modello capisce la richiesta, il programma fa il lavoro preciso.

### Quando il modello fa più passi da solo

Un **agente** è un modello che ripete questo giro più volte senza aspettare una persona: sceglie uno strumento, legge il risultato, decide il passo successivo.

Più autonomia vuol dire più lavoro fatto. Vuol dire anche più punti in cui un errore passa inosservato, perché nessuno guarda ogni passo. Per questo a un agente si danno pochi strumenti, limiti chiari, e una persona che controlla prima delle azioni importanti.

### Che cosa hai imparato in otto lezioni

Sai che cos'è un dato e come si mette in tabella. Sai leggere un programma una riga alla volta, e riconosci variabili, liste, dizionari, cicli e funzioni. Sai contare le parole di un testo, leggere un grafico con sospetto, spiegare come impara una macchina e perché un modello linguistico può sbagliare con sicurezza.

Sono le basi su cui lavora chi fa data science e intelligenza artificiale. Il passo successivo è la pratica: riapri i notebook, cambia gli esempi, rompi qualcosa e aggiustalo.

Nei notebook fai analizzare un'immagine a un modello e gli dai una funzione da usare.

**Parole che ritroverai a informatica:** funzione, parametro, valore di ritorno, API, agente.
