# Fogli di viaggio · v11.2

App per servizi giornalieri e tour, pensata per essere facile anche per chi
non ha dimestichezza con la tecnologia: pulsanti grandi, parole semplici,
salvataggio automatico. Richiede un hosting statico HTTPS o un server locale
sul dispositivo. Il primo caricamento prepara la copia offline. PDF,
fotografie e tour vengono elaborati e salvati sul dispositivo.

L'indirizzo ufficiale è
[Fogli di viaggio su GitHub Pages](https://giomaglione75-crypto.github.io/app-spese-viaggio/).
La [v10](https://giomaglione75-crypto.github.io/fogli-di-viaggio-app/) rimane
disponibile per il trasferimento tramite copia completa. Le istruzioni
operative sono in `GUIDA.md`.

## Novità della v11.2

- **Correggi questa giornata**: la giornata torna nel modulo conservando il
  PDF originale dell'azienda e i campi già compilati. Al salvataggio
  sostituisce la precedente, senza doppioni, e i PDF vengono rifatti.
- **Annulla questa giornata**: per i servizi saltati, senza inventare
  chilometri o destinazioni. Resta traccia con la scritta ANNULLATA, ma
  chilometri e spese non entrano nei totali e nei rimborsi.
- **Cancella questa giornata**: elimina solo quella giornata, con conferma
  chiara. Il resto del tour resta e i suoi PDF vengono rifatti.
- **Salvataggio prima di condividere**: Condividi e Scarica PDF salvano e
  verificano prima la giornata e il documento. Se il salvataggio fallisce,
  l'operazione si ferma e l'app dice cosa fare.
- **Archivio semplice**: tutto lo storico sta in un unico blocco
  **ARCHIVIO SPESE**, raggruppato per anno e mese espandibile e ricercabile,
  senza liste duplicate fuori.
- **Installazione guidata** per Android e iPhone, passo passo.
- **Google Drive facoltativo**: toccando **Collega Google Drive** e
  scegliendo il proprio account, l'app crea da sola le cartelle
  **App Spese Viaggio → Fogli di Viaggio, Spese, Promemoria rimborsi,
  Archivio spese**, divise per anno e mese, e salva i documenti da sola.
  In Archivio spese restano solo le ultime 3 copie complete, per non
  riempire il cloud. Chi non collega Drive continua come sempre, con tutto
  salvato sul telefono.
- **Aggiornamento automatico**: all'apertura con internet l'app controlla
  da sola. Quando la nuova versione è pronta e la giornata è salvata,
  l'aggiornamento parte da solo senza interrompere il lavoro; i dati
  restano sul telefono.

## Struttura

- `index.html`, `style.css` e `app.js` gestiscono interfaccia, dati,
  archivio e copia completa.
- `gestione-tour.js` calcola i chilometri, riordina le giornate e raggruppa
  l'archivio per mese.
- `installazione.js` guida l'installazione su Android e iPhone.
- `drive-sync.js` collega Google Drive, crea le cartelle per mese e
  sincronizza con coda offline.
- `pdf-servizio.js` e `pdf-fields.js` interpretano il modello aziendale
  testuale supportato.
- `pdf-resoconto.js`, `pdf-tour.js` e `pdf-impaginazione.js` generano i PDF
  sul dispositivo.
- `logo-modello.png` contiene la sola parte grafica del modello senza PDF di
  servizio, recapiti o registrazioni. Quando la lettura del PDF di servizio
  lo consente, l'app può riprendere l'intestazione originale.
- `manifest.webmanifest`, `service-worker.js` e le immagini delle icone
  abilitano l'installazione e l'uso offline.

L'unica libreria inclusa è pdf-lib 1.17.1, distribuita con licenza MIT in
`LICENSE-pdf-lib.md`. L'app usa anche le funzioni del browser per
archiviazione IndexedDB, PDF, foto, condivisione e installazione.

Per preparare un futuro aggiornamento, allineare la versione in
`index.html`, in `app.js` e nel service worker. La PWA verifica
l'allineamento prima di usare i nuovi file. L'archivio dati mantiene nome e
formato fra aggiornamenti sullo stesso indirizzo, e le copie complete dei
formati precedenti (v1-v4) restano importabili.
