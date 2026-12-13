# Corso Python AI + Data Science

## Un adulto accanto

[Python per chi ama le lettere](https://gzileni.github.io/corso_python_ai_data_science/python-umanistico/) accompagna il libro con sedici esercizi indipendenti. Non servono chiavi API né account. Gli [approfondimenti facoltativi](https://gzileni.github.io/corso_python_ai_data_science/approfondimenti/) raccolgono i temi che richiedono una chiave o un'installazione. Il sorgente della pagina è in [site/src/pages/python-umanistico.astro](site/src/pages/python-umanistico.astro).

## Descrizione del Corso

Questo corso copre i fondamenti di Python con un focus su applicazioni di intelligenza artificiale e data science. Gli studenti impareranno a utilizzare librerie popolari come NumPy, pandas, scikit-learn e TensorFlow per analizzare dati, costruire modelli predittivi e sviluppare soluzioni AI.

## Libri

- [Guida Python](./books/python-guide.pdf)
- [Think Python](./books/thinkpython.pdf)
- [Python per tutti](./books/pythonlearn.pdf)
- [I libri su Python](https://www.python.it/doc/libri)

## Il sito del corso

Le otto lezioni, con video, teoria e notebook, sono su
<https://gzileni.github.io/corso_python_ai_data_science/>.

## La chiave API per i notebook con Claude

Alcuni notebook della cartella `2_ai` parlano con Claude e richiedono una **chiave API**: una lunga
fila di lettere e numeri che dice al servizio chi sta chiedendo e a chi mandare il conto. Tutto il
resto del corso funziona senza.

| Notebook | Chiave richiesta |
| --- | --- |
| `0_claude_apikey_create`, `1_claude_apikey_start`, `3_generate_text`, `4_image`, `7_function_calling`, `agents/1_start` | `ANTHROPIC_API_KEY` |
| `2_embedded`, `6_embedding` | nessuna |
| `5_audio` | `OPENAI_API_KEY` (API OpenAI) |

La stessa guida, con più spiegazioni, è sul sito:
<https://gzileni.github.io/corso_python_ai_data_science/chiave/>.

### Prima di cominciare

- **È a pagamento.** Creare la chiave è gratuito, ma ogni richiesta a Claude costa qualcosa. Per
  tutti i notebook del corso bastano pochi euro di credito.
- **È personale e segreta.** Chi la legge può usarla, a tue spese.
- **Non è obbligatoria.** In classe la usa chi insegna, proiettando lo schermo.
- **Chi ha meno di 18 anni** non crea un account proprio: chiede a chi insegna o a un genitore.

### 1. Creare la chiave

Il sito di Anthropic è in inglese; i nomi dei pulsanti possono cambiare un po' nel tempo.

1. Apri <https://platform.claude.com/settings/keys> ed entra, o crea un account con la tua email.
2. In **Billing** carica il credito minimo. Senza credito la chiave non funziona. Lascia spenta la
   ricarica automatica, così non spendi più di quanto hai caricato.
3. In **API keys** premi **Create Key**, dalle un nome (per esempio `corso-colab`) e conferma.
4. Copia subito la chiave, che comincia con `sk-ant-`: viene mostrata **una volta sola**.

### 2. Salvarla in Colab

1. Apri un notebook del corso in Colab e premi l'icona a forma di **chiave** nella colonna a sinistra
   (Secret).
2. Premi **Aggiungi nuovo secret**. Nome: `ANTHROPIC_API_KEY`, scritto esattamente così. Valore: la
   chiave copiata.
3. Accendi l'interruttore **Accesso da notebook**. Il secret vale per tutti i tuoi notebook, ma
   l'interruttore va acceso la prima volta in ognuno.
4. Esegui `2_ai/0_claude_apikey_create.ipynb`: conferma che la chiave è stata trovata. Se scrive
   «Chiave non trovata», ricontrolla il nome e l'interruttore.

### Sul proprio computer

I notebook leggono la variabile d'ambiente `ANTHROPIC_API_KEY`. Va impostata nel terminale prima di
avviare JupyterLab:

```bash
export ANTHROPIC_API_KEY="sk-ant-..."     # Mac e Linux
setx ANTHROPIC_API_KEY "sk-ant-..."       # Windows, poi riapri il terminale
```

### Avvertenze

- **Mai nel codice.** Non incollare la chiave in una cella o in un file del repository: finirebbe su
  GitHub insieme al notebook.
- **Se l'hai mostrata, cancellala.** Proiettata per sbaglio, incollata in una chat, finita in una
  foto: eliminala dalla pagina delle chiavi e creane una nuova.
- **Una chiave per ogni uso.** Creane una solo per il corso, ed eliminala a corso finito.
- **Metti un tetto alla spesa** dalla pagina **Limits**, e controlla i consumi in **Usage**.
- **Niente dati personali nelle richieste**: quello che scrivi a Claude lascia il tuo computer.
- **In classe, una chiave sola**: quella di chi insegna. Non va distribuita agli studenti.

I notebook usano il modello `claude-opus-5-5`. Il nome è in una riga sola all'inizio di ogni
notebook: si può sostituire con un modello più piccolo per spendere meno.

Il notebook `5_audio` usa le API OpenAI, perché Claude non lavora con l'audio: la chiave si crea su
<https://platform.openai.com/api-keys> e si legge dalla variabile d'ambiente `OPENAI_API_KEY`.
Valgono le stesse avvertenze.
