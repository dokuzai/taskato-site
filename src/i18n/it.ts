import { AI_PRICE } from '../lib/price.ts';
import type { Dict } from './es.ts';
const P = `${AI_PRICE} €`;

export const it: Dict = {
  mail: {
    subject: 'Vorrei saperne di più su Taskato', help: 'Aiuto Taskato', ai: 'Vorrei l’IA di Taskato', iphone: 'Vorrei l’app per iPhone',
    body: 'Ciao,\n\nmi piacerebbe vedere Taskato con il mio team.\n\nNome:\nAgenzia:\nCittà e paese:\nPersone nel team:\n\nGrazie.',
  },
  money: '{n} €',
  image: 'Una città in miniatura di mattina, con la scritta «Detto, fatto.»',
  pages: {
    home: { title: 'Taskato: attività a voce per agenzie immobiliari', desc: 'Il responsabile detta, ogni agente riceve la sua attività e Taskato la segue finché non è fatta. Per agenzie e reti immobiliari. Gratis per sempre.' },
    product: { title: 'Gestione delle attività per agenzie immobiliari', name: 'Prodotto', desc: 'Attività dettate, visite con il percorso, avvisi, piani d’azione, contatti e completamento per ufficio: tutto quello che fa Taskato per un’agenzia immobiliare.' },
    pricing: { title: `Prezzi: gratis per sempre, IA a ${P} al mese`, name: 'Prezzi', desc: `Taskato è gratis per sempre, per tutto il team della tua agenzia immobiliare. Le funzioni di intelligenza artificiale costano ${P} al mese a persona.` },
    faq: { title: 'Domande frequenti', name: 'Domande', desc: 'Come si comincia, cosa è gratis, cosa fa l’intelligenza artificiale, dove funziona Taskato e cosa succede ai dati della tua agenzia.' },
    security: { title: 'Sicurezza e privacy dei tuoi dati', name: 'Sicurezza', desc: 'Chi vede ogni attività, dove stanno i dati della tua agenzia, quanto dura una nota vocale e quali fornitori sono coinvolti.' },
    contact: { title: 'Parla con noi e chiedi una demo', name: 'Contatti', desc: 'Raccontaci come lavora la tua agenzia immobiliare e ti mostriamo Taskato con un team come il tuo.' },
    about: { title: 'Chi siamo', name: 'Chi siamo', desc: 'Perché esiste Taskato: in un’agenzia immobiliare le cose da fare si danno a voce. Chi siamo e per chi lo facciamo.' },
    help: { title: 'Aiuto: accedere, installare l’app e dettare', name: 'Aiuto', desc: 'Come accedere a Taskato, installare l’app, provare la demo, dettare attività, ricevere avvisi ed eliminare il tuo account.' },
    remove: { title: 'Eliminare il tuo account', name: 'Eliminare il tuo account', desc: 'Come chiederci di eliminare il tuo account Taskato, quali dati si cancellano e quali conserva la tua agenzia.' },
    notice: { title: 'Note legali (bozza)', name: 'Note legali', desc: 'Bozza delle note legali. Richiede una revisione legale.' },
    privacy: { title: 'Informativa sulla privacy (bozza)', name: 'Privacy', desc: 'Bozza dell’informativa sulla privacy. Richiede una revisione legale.' },
    cookies: { title: 'Informativa sui cookie (bozza)', name: 'Cookie', desc: 'Bozza dell’informativa sui cookie. Richiede una revisione legale.' },
    terms: { title: 'Termini e condizioni (bozza)', name: 'Termini', desc: 'Bozza dei termini e condizioni. Richiede una revisione legale.' },
    app: { title: 'Privacy dell’app (bozza)', name: 'Privacy dell’app', desc: 'Quali dati usano le app Taskato per iPhone e Android, per cosa e con chi. Richiede una revisione legale.' },
    thanks: { title: 'Messaggio ricevuto', name: 'Messaggio ricevuto', desc: 'Abbiamo ricevuto il tuo messaggio.' },
    error: { title: 'Messaggio non inviato', name: 'Messaggio non inviato', desc: 'Non è stato possibile inviare il messaggio.' },
    notfound: { title: 'Pagina non trovata', name: 'Pagina non trovata', desc: 'La pagina che cerchi non esiste.' },
  },
  chrome: {
    skip: 'Vai al contenuto', home: 'pagina iniziale', main: 'Principale', foot: 'Piè di pagina', menu: 'Menu', language: 'Lingua',
    login: 'Accedi', access: 'Chiedi l’accesso', accessFree: 'Chiedi l’accesso', talk: 'Parla con noi', android: 'App per Android', cookies: 'Impostazioni cookie',
    offer: 'Taskato è anche in italiano', close: 'Chiudi',
  },
  cta: { title: 'Provalo con il tuo team', lead: 'Chiedi l’accesso, ti attiviamo e cominci a distribuire attività. Gratis per sempre.' },

  home: {
    h1: ['Detto,', 'fatto.'],
    lead: 'Taskato trasforma quello che detti in attività per ogni agente della tua agenzia immobiliare e le segue finché non sono fatte.',
    day: 'Guarda come va',
    pins: { office: 'Jacopo, in ufficio', goya: 'Via Margutta 14', carlos: 'Carlo', wait: 'Non accettata', head: 'Marta, direzione', initials: ['JO', 'CR', 'AM', 'MG'] },
    say: {
      label: 'Affida qualcosa al tuo team', who: 'Per', when: 'Quando', place: 'Dove', ask: 'Per chi è?',
      examples: [
        ['Una visita', 'Carlo deve mostrare domani alle undici l’attico di via Margutta 14 alla famiglia Conti'],
        ['Una telefonata', 'Giusy, chiama il signor Pavesi oggi alle cinque per confermare l’offerta'],
        ['Delle foto', 'Lucia deve fare venerdì le foto del negozio di via Garibaldi'],
      ],
    },
    live: {
      say: 'Crea l’attività', check: 'Conferma e invia', sent: 'Affida un’altra cosa', noWho: 'Da scegliere', noWhen: 'Senza data', noPlace: 'Senza indirizzo', knows: '{who} lo sa già',
      done: '{who} ha già l’attività. È una prova: da qui non parte nulla.',
      mic: 'Muovi la città con la tua voce', micOn: 'Parla: la città ti sente. Non si registra nulla. Ferma', micOff: 'Il microfono non è disponibile in questo browser',
    },
    accept: { h2: 'Carlo la accetta con un tocco', p: 'Gli arriva sul telefono o su Telegram, ovunque sia. Se non può, lo dice e propone un altro orario. Jacopo lo vede subito.', now: 'adesso', task: 'Mostrare l’attico di via Margutta 14 alla famiglia Conti', from: 'Da Jacopo Orlandi. Oggi, 11:00', no: 'Rifiuta', yes: 'Accetta' },
    remind: { h2: 'Mezz’ora prima, l’avviso', p: 'Con l’indirizzo, il percorso e il telefono del cliente. Carlo non deve cercare nulla.', task: 'Via Margutta 14, attico', from: 'Famiglia Conti, tra 30 minuti', no: 'Chiama', yes: 'Indicazioni' },
    tell: { h2: '«Com’è andata la visita?»', p: 'Carlo lo racconta tornando alla macchina. Taskato lo annota e propone il passo dopo.', quote: '«Gli è piaciuto tantissimo. Vogliono tornare sabato mattina con i genitori.»', done: 'Visita fatta', next: 'Il prossimo passo', then: 'Seconda visita, sabato mattina' },
    stuck: { h2: 'Se qualcosa si blocca, si sa', p: 'Andrea non risponde da mezz’ora. Jacopo riceve un solo avviso e affida l’attività a un’altra persona senza chiamare nessuno.', task: 'Chiedere la visura di via del Corso 120', wait: 'Andrea non l’ha ancora accettata', no: 'Ricordaglielo', yes: 'Dalla a un altro' },
    network: { h2: 'Marta vede tutta la rete in un colpo d’occhio', p: 'Cosa è stato fatto e cosa è in ritardo, per ufficio e per persona. Senza chiedere report.', title: 'Attività fatte in tempo', offices: ['Milano Brera', 'Napoli Chiaia', 'Roma Prati', 'Roma Trastevere'], note: 'Persone e numeri di esempio.' },
    phones: {
      h2: 'Un’app che nessuno deve imparare', label: 'Schermate dell’app',
      now: 'Provala adesso su un telefono Android, senza account: <a android>scaricala</a> e tocca <strong>«Prova la demo»</strong>.',
      items: [
        ['Chi dirige un ufficio', 'detta e vede come va il suo team.', 'Schermata di dettatura dell’app: «Ti ascolto…» e l’onda della voce.'],
        ['Ogni agente', 'apre l’app e vede la giornata in ordine.', 'Schermata di un’agente: attività in ritardo, di oggi e prossime.'],
        ['La direzione', 'sa quali uffici hanno bisogno di aiuto.', 'Schermata della direzione: completamento di tutta la rete e di ogni ufficio.'],
      ],
    },
    where: 'Su <strong>iPhone</strong>, su <strong>Android</strong> e sul <strong>web</strong>. Con gli avvisi su <strong>Telegram</strong> e per <strong>email</strong>, e le visite nel <strong>tuo calendario</strong>. Ti capisce anche <strong>Claude</strong>, se preferisci chiederlo al tuo assistente.',
    all: 'Tutto quello che fa Taskato',
    price: { h2: 'Gratis per sempre. L’IA, solo per chi la usa.', free: 'Per sempre. Attività, appuntamenti, avvisi, app e completamento per ufficio.', ai: 'Con l’intelligenza artificiale', aiText: 'Al mese a persona, IVA esclusa. Dettare attività, chiuderle parlando e un bot che ti capisce.', more: 'Cosa comprende ognuno', offer: 'Taskato con IA', per: 'Al mese, a persona' },
    faq: { h2: 'Prima di cominciare', all: 'Tutte le domande' },
    dawn: 'Domani alle otto tutti sanno cosa fare.',
  },

  building: { label: 'Persone che usano l’IA in un team di {n}', month: 'al mese', none: 'Nessuno usa l’IA. Tutto il team, gratis.', all: 'Tutto il team con l’IA.', one: '1 persona con l’IA. Le altre {rest}, gratis.', some: '{n} persone con l’IA. Le altre {rest}, gratis.', butOne: '{n} persone con l’IA. L’altra, gratis.', value: '{n} con l’IA, {sum} euro al mese' },

  product: {
    h1: 'Da «ci pensi tu?» a «fatto»', lead: `Tutto quello che fa Taskato, nell’ordine in cui ti serve. Ciò che è segnato con IA costa ${P} al mese a persona; il resto è gratis.`, ai: 'Con IA',
    give: {
      title: 'Affidare', lead: 'Basta una frase. Va bene anche scrivere.',
      items: [
        ['Dettare', 'Di’ chi, cosa e quando, come lo diresti al telefono. Taskato riconosce il tuo team, anche dal soprannome, e prepara l’attività.'],
        ['Controllare prima di inviare', 'Vedi cosa ha capito e correggi quello che serve. Nessuno riceve nulla finché non confermi.'],
        ['Più persone in un appuntamento', 'Una mostra l’appartamento e un’altra porta le chiavi. Ognuna vede la sua parte e come vanno le altre.'],
        ['Modelli e ripetizioni', 'Quello che chiedi ogni settimana si crea con un tocco, o da solo.'],
        ['Piani d’azione', 'Entra un immobile, arriva un acquirente o si fa una visita, e parte la sequenza di attività che hai scelto tu.'],
      ],
    },
    work: {
      title: 'Fare', lead: 'Ogni agente vede le sue, in ordine.',
      items: [
        ['Oggi, in ritardo e prossime', 'Apri l’app ed è tutto lì. Su iPhone e su Android c’è anche un widget con la giornata.'],
        ['Accettare, rifiutare o posticipare', 'Chi non può lo dice con un motivo o propone un altro giorno, e il responsabile decide con un tocco.'],
        ['Chiamare, scrivere o andare', 'Il contatto, l’indirizzo e il percorso sono dentro l’attività.'],
        ['Commenti e file', 'La visura, le foto o il contratto, accanto all’attività a cui appartengono.'],
        ['Raccontare com’è andata', 'Alla fine lo dici ad alta voce. Restano il risultato e, se serve, l’attività successiva.'],
      ],
    },
    follow: {
      title: 'Seguire', lead: 'Senza rincorrere nessuno. Muovi la giornata e guarda chi avvisa Taskato, e quando.',
      items: [
        ['Mezz’ora prima', 'Un avviso sul telefono prima di ogni appuntamento.'],
        ['Se qualcosa si blocca', 'Un’attività non accettata o fuori orario arriva al responsabile, una volta sola e in orario di lavoro.'],
        ['Il riepilogo del mattino', 'Alle otto, le cose di oggi e quelle in ritardo. Il lunedì, la settimana per email.'],
        ['Completamento per ufficio', 'La direzione vede cosa va bene e cosa è in ritardo, per ufficio e per persona, settimana per settimana.'],
        ['Valutare il lavoro', 'Il responsabile può lasciare delle stelle e una frase sulle attività fatte.'],
      ],
    },
    link: {
      title: 'Collegare', lead: 'Si aggiunge a quello che usate già.',
      items: [
        ['Telegram', 'Le attività arrivano in chat con i loro pulsanti, e da lì si accettano, si chiudono e si affidano.'],
        ['Il tuo calendario', 'Gli appuntamenti si aggiungono ad Apple, Google o Outlook.'],
        ['CSV e API', 'Porta le attività da un altro programma con un file, o collegalo direttamente.'],
        ['Claude e altri assistenti', 'Chiedi al tuo assistente di guardare, creare o chiudere attività in Taskato, con i tuoi stessi permessi.'],
        ['WhatsApp', 'Ci stiamo lavorando. Non è ancora disponibile.'],
      ],
    },
    plan: {
      title: 'E a volte nemmeno quella. Scegli cosa è successo in agenzia e guarda cosa si mette in moto.', label: 'Cosa è successo',
      items: [
        { when: 'Entra un immobile', steps: [['Oggi', 'Fare le foto', 'Lucia'], ['Domani', 'Chiedere la visura', 'Andrea'], ['Tra 2 giorni', 'Pubblicare l’annuncio', 'Lucia'], ['Tra 7 giorni', 'Dire al proprietario come va', 'Carlo']] },
        { when: 'Arriva un acquirente', steps: [['Oggi', 'Chiamarlo e capire cosa cerca', 'Carlo'], ['Domani', 'Mandargli tre appartamenti adatti', 'Carlo'], ['Tra 3 giorni', 'Proporgli la prima visita', 'Giuseppina']] },
        { when: 'Si fa una visita', steps: [['Oggi', 'Chiedere che impressione hanno avuto', 'Carlo'], ['Domani', 'Riferirlo al proprietario', 'Carlo'], ['Tra 4 giorni', 'Proporre una seconda visita', 'Giuseppina']] },
      ],
    },
    today: ['Ritirare le chiavi di via del Corso 120', 'Mostrare l’attico di via Margutta 14', 'Chiamare il signor Pavesi per l’offerta', 'Portare il contratto dal notaio'],
    left: { all: 'La giornata di Giuseppina: {n} attività', some: 'Ne restano {n}', one: 'Ne resta una', none: 'Tutto fatto.' },
    hour: 'Ora del giorno',
    news: [
      ['È ancora presto', 'Fino alle otto, niente.'],
      ['A Giuseppina', 'Oggi hai 4 attività. La prima è alle 9:30.'],
      ['A Jacopo', 'Carlo ha accettato: mostrare l’attico di via Margutta 14.'],
      ['A Carlo', 'Tra mezz’ora, via Margutta 14. Ecco il percorso.'],
      ['A Carlo', 'Com’è andata la visita?'],
      ['A Jacopo', 'Andrea non ha ancora accettato la visura. La dai a un’altra persona?'],
      ['A nessuno', 'Gli avvisi di ritardo aspettano domani.'],
    ],
    chat: {
      title: 'Così arriva un’attività su Telegram. Rispondi tu al posto di Carlo.', task: 'Mostrare l’attico di via Margutta 14', info: ['Alla famiglia Conti. Domani alle 11:00.', 'Da Jacopo.'],
      keys: [['Accetta', 'Fatto. Ti avviso mezz’ora prima, con il percorso.'], ['Rifiuta', 'Va bene. Qual è il motivo? Lo dico a Jacopo, così cerca un’altra persona.'], ['Altro giorno', 'Che giorno ti va bene? Lo propongo a Jacopo.']],
    },
    end: 'Domani, la prima attività',
  },

  pricing: {
    h1: 'Gratis per sempre', lead: 'Taskato non costa nulla. Se qualcuno vuole usare l’intelligenza artificiale, si paga solo per quella persona.',
    month: 'al mese', slider: 'Quante persone useranno l’IA? Accendi la città.',
    live: { none: 'Nessuno usa l’IA. Tutto il team, gratis.', one: 'Una persona con l’IA. Il resto del team, gratis.', some: '{n} persone con l’IA. Il resto del team, gratis.', value: 'Persone: {n}. {sum} euro al mese' },
    freeTitle: 'Tutto questo costa 0 €', freeLead: 'Per tutto il team, senza scadenza e senza carta.',
    free: ['Attività e appuntamenti per tutto il team', 'App per iPhone e Android, e il web', 'Avvisi sul telefono, su Telegram e per email', 'Avviso al responsabile se qualcosa si blocca', 'Piani d’azione, modelli e attività che si ripetono', 'Archivio di contatti e immobili', 'Completamento per ufficio e per persona', 'Importazione via CSV e API'],
    aiTitle: `Con l’IA, ${P} al mese a persona`, aiLead: 'Chi affida molte attività al giorno se ne accorge subito. Chi le riceve soltanto non ne ha bisogno. Decidi tu per chi. I primi 10 utilizzi di ogni mese sono gratis per ogni persona.', without: 'Gratis', with: 'Con IA',
    pairs: [
      ['Affidare un’attività', 'Compili un modulo breve.', 'Lo dici. L’attività si scrive da sola.'],
      ['Chiuderla', 'La segni come fatta.', 'Racconti com’è andata e resta il risultato, con la prossima cosa da fare.'],
      ['Su Telegram', 'Rispondi con i pulsanti.', 'Scrivi o parli, come a una persona.'],
    ],
    write: 'Scrivici per attivarla', small: 'Non si può ancora acquistare online. I prezzi sono IVA esclusa.', about: 'Sul prezzo', end: 'Comincia da quello che è gratis',
  },

  faq: {
    h1: 'Cosa vuoi sapere?', lead: 'Sui tetti c’è già chi chiede. Tocca un dubbio o scrivi il tuo.', label: 'La tua domanda', placeholder: 'Quanto costa?', ask: 'Chiedi',
    all: 'Tutte le risposte', missing: 'Manca la tua? <a contact>Scrivici</a> e ti risponde una persona.', none: 'Questa non l’abbiamo scritta', noneText: '<a contact>Chiedicelo</a> e ti risponde una persona.',
    topics: { start: 'Cominciare', price: 'Prezzo', day: 'Ogni giorno', data: 'I tuoi dati' },
    items: {
      free: { k: 'prezzo costa costo pagare gratuito tariffa', q: 'È davvero gratis per sempre?', a: 'Sì. Attività, appuntamenti, avvisi, app, archivio e completamento per ufficio sono gratis, senza scadenza. Si paga solo l’intelligenza artificiale, e solo per chi la usa.' },
      ai: { k: 'ia ai dettare prezzo 20 euro', q: 'Cosa comprende la parte di intelligenza artificiale?', a: `Dettare attività, chiuderle raccontando com’è andata e parlare con il bot a parole tue. Costa ${P} al mese a persona, IVA esclusa. I primi 10 utilizzi di ogni mese sono gratis per ogni persona. Senza, le attività si scrivono in un modulo breve e tutto il resto funziona allo stesso modo.` },
      buy: { k: 'ia ai comprare acquistare pagare abbonamento', q: 'Come attivo l’intelligenza artificiale?', a: 'Scrivici e lo vediamo insieme. Non si può ancora acquistare online.' },
      start: { k: 'registrazione iscrizione accesso creare account entrare provare demo iniziare', q: 'Come comincio?', a: 'Chiedi l’accesso con il nome della tua agenzia e la tua email. Controlliamo la richiesta e ti arriva un’email per entrare come responsabile. Da lì inviti il tuo team.' },
      wrong: { k: 'errore sbaglia correggere dettatura', q: 'E se capisce male quello che dico?', a: 'Prima di inviare vedi l’attività con la persona, la data e il luogo, e correggi quello che serve. Se manca qualcosa, lo chiede. Nessuno riceve nulla finché non confermi.' },
      install: { k: 'scaricare applicazione installazione telegram', q: 'I miei agenti devono installare qualcosa?', a: 'Non è obbligatorio. Possono usare l’app, il web, oppure ricevere e chiudere le loro attività da Telegram.' },
      phones: { k: 'ios apple cellulare telefono scaricare tablet ipad computer', q: 'Funziona su iPhone e su Android?', a: 'Sì, e anche sul web. L’app per Android si scarica da questo sito. Quella per iPhone è in fase di prova: ti invitiamo quando ti diamo l’accesso.' },
      whatsapp: { k: 'whatsapp messaggi', q: 'E WhatsApp?', a: 'Ci stiamo lavorando. Oggi gli avvisi arrivano sul telefono, su Telegram e per email.' },
      crm: { k: 'gestionale getrix miogest importare excel integrare programma', q: 'Sostituisce il mio CRM?', a: 'No. Taskato distribuisce e segue il lavoro del team. Puoi portare attività da altri programmi con un file CSV o via API.' },
      who: { k: 'privacy permessi capo vedere sicurezza', q: 'Chi vede le mie attività?', a: 'Tu, chi te le ha affidate e i responsabili che stanno sopra nell’organigramma. Un responsabile vede i suoi uffici; un agente, solo le sue attività e gli appuntamenti che condivide.' },
      voice: { k: 'audio registrazione voce privacy cancellare conservare salva', q: 'Che fine fanno le note vocali?', a: 'L’audio si cancella da solo dopo 30 giorni. Viene trascritto, e il testo passa a un modello linguistico che prepara l’attività; l’audio non arriva mai a quel modello.' },
      langs: { k: 'lingua inglese spagnolo italiano', q: 'In quali lingue è?', a: 'L’app è in spagnolo, inglese e italiano, e ogni persona sceglie la sua.' },
      us: { k: 'azienda societa contatto assistenza dokuz telefono parlare', q: 'Chi c’è dietro?', a: 'DOKUZ AI FZCO. Scrivi a gert@dokuz.ai e ti risponde una persona.' },
    },
  },

  security: {
    h1: 'Ognuno vede le sue cose', lead: 'I nomi, i telefoni e gli indirizzi dei tuoi clienti sono delicati. Il database consegna a ogni persona solo quello che la riguarda.', as: 'Guarda la città come',
    roles: [['Agente', 'Carlo vede le sue attività e gli appuntamenti che condivide. Quelle degli altri, no.'], ['Responsabile', 'Jacopo vede quello del suo ufficio. Quello che succede in un altro, no.'], ['Direzione', 'Marta vede tutti gli uffici della rete.']],
    tasks: ['Mostrare l’attico', 'Ritirare le chiavi', 'Foto del negozio', 'Chiamare un proprietario', 'Preparare il contratto', 'Visura', 'Pubblicare un annuncio', 'Rogito dal notaio', 'Prima visita'],
    audio: { h2: 'L’audio si cancella dopo 30 giorni', lead: 'Da solo, senza che nessuno lo chieda. La trascrizione resta con l’attività.', label: 'La nota vocale svanisce in 30 giorni; il testo rimane.', days: ['Oggi', 'Giorno 15', 'Giorno 30'] },
    way: {
      h2: 'Il viaggio di una nota vocale', lead: 'Se nessuno detta né parla con il bot, non interviene nessun modello.',
      items: [
        ['La tua voce', 'Va dal tuo telefono a un servizio di trascrizione, negli Stati Uniti.'],
        ['Solo il testo', 'Lo legge un modello linguistico, Claude di Anthropic o Gemini di Google, secondo la scelta della tua agenzia. Anche questo negli Stati Uniti. L’audio non gli arriva mai.'],
        ['Il tuo via libera', 'Controlli l’attività. Finché non confermi, nessuno riceve nulla.'],
        ['Francoforte', 'Il database, l’accesso e i file sono in Europa.'],
      ],
    },
    also: { h2: 'Inoltre', items: [['Tutto resta annotato', 'Chi ha creato, cambiato, accettato o chiuso ogni attività, e a che ora.'], ['Senza password', 'Si entra con un codice che arriva all’email di lavoro, e solo se l’agenzia ti ha invitato.']] },
    lack: { h2: 'Quello che ci manca', items: [['Certificazioni', 'Oggi non abbiamo né ISO 27001 né SOC 2.'], ['Testi legali definitivi', 'Sono bozze in attesa di revisione legale. DOKUZ AI FZCO è una società degli Emirati Arabi Uniti, e anche questo è in revisione.']] },
    more: 'L’elenco dei fornitori e i tempi di conservazione sono nella pagina sulla <a app>privacy dell’app</a>. Se alla tua agenzia serve altro, <a contact>chiedicelo</a>.',
  },

  about: {
    h1: 'In agenzia le cose da fare si dicono a voce', lead: 'Taskato nasce da qui: è lo strumento che si adatta a questa abitudine, non il contrario.',
    heard: ['«Chi ha le chiavi di via Margutta?»', '«Giusy, chiami tu il signor Pavesi?»', '«Qualcuno faccia le foto domani»', '«È stata chiesta la visura?»'],
    big: ['Una visita, delle chiavi, una <strong>visura</strong>. In un’agenzia immobiliare quasi tutto si chiede <strong>di passaggio</strong>, andando a fare altro. E quello che si chiede di passaggio <strong>si dimentica</strong>.', 'Per questo Taskato ascolta, lo annota, lo dà a chi tocca e <strong>non lo molla finché non è fatto</strong>.'],
    whom: ['Per chi', 'Agenzie immobiliari in Italia, Spagna e America Latina, con più uffici e persone che non stanno quasi mai davanti a un computer.'],
    we: ['Chi siamo', 'DOKUZ AI FZCO, una società registrata nella zona franca IFZA, a Dubai (Emirati Arabi Uniti). Facciamo software con l’intelligenza artificiale.', 'I dati della società sono nelle <a notice>note legali</a>.'],
    end: ['Ti rispondiamo noi', 'Diamo l’accesso alle agenzie una alla volta. Chiedilo o raccontaci come lavorate.'],
  },

  contact: {
    h1: 'Affidaci qualcosa', lead: 'Raccontaci come lavora la tua agenzia e ti mostriamo Taskato con un team come il tuo.', direct: 'Hai già deciso? <a access>Chiedi l’accesso gratis</a>', card: 'La nostra prossima attività',
    live: { answer: 'Risponderti', answerTo: 'Rispondere a {name}', from: ', di {company}', team: '{n} persone', crm: 'usano {crm}', soon: 'Entro uno o due giorni lavorativi', quote: '«{text}»' },
  },
  form: {
    name: 'Nome e cognome', email: 'Email', company: 'Agenzia', country: 'Paese', choose: 'Scegli…', team: 'Persone nel team', levels: 'Livelli nell’organigramma', crm: 'CRM che usate', crmHint: 'es. Getrix, Miogest, HubSpot…', channel: 'Canale preferito', more: 'Aggiungi altri dettagli (facoltativo)', message: 'C’è altro che dovremmo sapere?',
    waitlist: 'Voglio ricevere novità su Taskato per email. È facoltativo e posso cancellarmi quando voglio.',
    privacy: 'Ho letto l’<a privacy>informativa sulla privacy</a> e accetto che DOKUZ AI FZCO tratti i miei dati per rispondere a questa richiesta.',
    send: 'Invia il messaggio', mail: 'Preferisci l’email? <a mail>Scrivi a gert@dokuz.ai</a>.',
    live: {
      sending: 'Invio in corso…', rate: 'Hai inviato diversi messaggi di fila. Aspetta qualche minuto o scrivici per email.', send: 'Non siamo riusciti a inviare il tuo messaggio. Riprova tra qualche minuto o scrivici per email.', invalid: 'Controlla i campi segnati.', net: 'Nessuna connessione. Controlla la rete e riprova.',
    },
  },
  thanks: { title: 'Ce l’abbiamo', lead: 'Ti abbiamo mandato una conferma per email. Ti rispondiamo entro uno o due giorni lavorativi.', pin: 'Il tuo messaggio', back: 'Torna alla pagina iniziale' },
  error: { title: 'Il tuo messaggio non è partito', lead: 'Forse mancano il nome, l’email, il paese o la casella della privacy. Succede anche quando si invia più volte di fila.', back: 'Torna al modulo', write: 'Scrivi a gert@dokuz.ai' },
  notfound: { title: 'A questo indirizzo non abita nessuno', lead: 'Forse il link è sbagliato o la pagina ha traslocato.', pin: 'Nemmeno qui', back: 'Torna alla pagina iniziale', ask: 'Fai una domanda' },

  help: {
    h1: 'Ti diamo una mano?', lead: 'L’essenziale per cominciare. Se qualcosa non funziona, <a mail>scrivici</a>.', label: 'Argomenti di aiuto',
    topics: [
      { id: 'accedere', short: 'Accedere', title: 'Accedere', text: ['Ti serve un invito della tua agenzia. Scrivi la tua email di lavoro nell’app o sul <a login>web</a>: ti arriva un’email con un <strong>codice di 6 cifre</strong> e un link. Il codice scade dopo un’ora.', 'Non ti arriva? Guarda nella cartella dello spam e controlla che sia la stessa email con cui ti hanno invitato. Se ancora non arriva, chiedi al tuo responsabile di invitarti di nuovo.', 'La tua agenzia non usa ancora Taskato? <a access>Chiedi l’accesso</a>.'] },
      { id: 'installare', short: 'Installare l’app', title: 'Installare l’app', text: ['<strong>Android:</strong> <a android>scarica l’app</a> e aprila. Il telefono ti chiederà il permesso di installarla dal browser.', '<strong>iPhone:</strong> l’app è in fase di prova. <a iphone>Scrivici</a> e ti mandiamo l’invito.'] },
      { id: 'demo', short: 'Provare senza account', title: 'Provare senza account', text: ['Nella schermata iniziale dell’app tocca <strong>«Prova la demo»</strong> e scegli una persona di esempio. I dati sono inventati e nulla esce dal telefono.'] },
      { id: 'dettare', short: 'Dettare un’attività', title: 'Dettare un’attività', text: ['Se guidi un team, tocca <strong>«Detta un’attività»</strong>, di’ chi, cosa e quando, controlla la scheda e tocca <strong>«Conferma e invia»</strong>. Finché non confermi, non parte nulla.'] },
      { id: 'avvisi', short: 'Avvisi', title: 'Avvisi', text: ['Arrivano sul telefono se hai l’app e hai accettato le notifiche. In <strong>Opzioni</strong> puoi collegare Telegram e scegliere se li vuoi anche per email.'] },
      { id: 'account', short: 'Eliminare il tuo account', title: 'Eliminare il tuo account', text: ['Nell’app, apri <strong>Opzioni</strong> e tocca <strong>Elimina il mio account</strong>. Qui trovi <a remove>cosa si cancella e cosa si conserva</a>.'] },
    ],
    spokenLabel: 'Esempio: Giusy deve mostrare domani alle undici l’attico di via Margutta 14',
    spoken: '«<b>Giusy<small>chi</small></b> deve <b>mostrare<small>cosa</small></b> <b>domani alle undici<small>quando</small></b> <b>l’attico di via Margutta 14<small>dove</small></b>»',
    still: 'Ancora non funziona?', write: 'Scrivi a <a mail>gert@dokuz.ai</a>. Rispondiamo nei giorni lavorativi.', app: 'Privacy dell’app',
  },

  cookies: {
    text: 'Usiamo cookie analitici (Google Analytics) per sapere quante persone visitano il sito e quali pagine interessano. Si attivano solo se li accetti. Maggiori informazioni nell’<a cookies>informativa sui cookie</a>.',
    technical: '<strong>Tecnici</strong> (sempre attivi): ricordano la tua scelta sui cookie.', analytics: '<strong>Analitici</strong>: Google Analytics 4, statistiche d’uso anonime e aggregate.',
    reject: 'Rifiuta', set: 'Personalizza', save: 'Salva la scelta', accept: 'Accetta',
  },
  draft: '<strong>BOZZA: modello in attesa di revisione legale.</strong> Questo testo è un punto di partenza, non una consulenza legale né un documento vincolante. I campi tra parentesi quadre <code>[DA COMPLETARE: …]</code> vanno completati e tutto il contenuto deve essere rivisto da un avvocato prima di pubblicare il servizio. Se le versioni differiscono, fa fede quella spagnola.',
};
