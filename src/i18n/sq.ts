import { AI_PRICE } from '../lib/price.ts';
import type { Dict } from './es.ts';
const P = `${AI_PRICE} €`;

export const sq: Dict = {
  mail: {
    subject: 'Dua të di më shumë për Taskato', help: 'Ndihmë me Taskato', ai: 'Dua inteligjencën artificiale në Taskato', iphone: 'Dua aplikacionin për iPhone',
    body: 'Përshëndetje,\n\ndo të doja ta shihja Taskato me ekipin tim.\n\nEmri:\nAgjencia:\nQyteti dhe shteti:\nPersona në ekip:\n\nFaleminderit.',
  },
  money: '{n} €',
  image: 'Një qytet shqiptar në miniaturë në mëngjes, me fjalët «U tha, u bë.»',
  pages: {
    home: { title: 'Taskato: detyra me zë për agjencitë imobiliare', desc: 'Drejtuesi flet, çdo agjent merr detyrën e vet dhe Taskato e ndjek derisa të kryhet. Për agjenci imobiliare dhe rrjete zyrash. Falas përgjithmonë.' },
    product: { title: 'Menaxhimi i detyrave për agjenci imobiliare', name: 'Produkti', desc: 'Detyra me zë, vizita me itinerar, kujtesa, plane veprimi, kontakte dhe rezultate sipas zyrës: gjithçka që bën Taskato për një agjenci imobiliare.' },
    pricing: { title: `Çmimet: falas, me IA ${P} në muaj`, name: 'Çmimet', desc: `Taskato është falas përgjithmonë për gjithë ekipin e agjencisë suaj imobiliare. Funksionet e inteligjencës artificiale kushtojnë ${P} në muaj për person.` },
    faq: { title: 'Pyetje të shpeshta', name: 'Pyetje', desc: 'Si t’ia filloni, çfarë është falas, çfarë bën inteligjenca artificiale, ku punon Taskato dhe çfarë ndodh me të dhënat e agjencisë suaj.' },
    security: { title: 'Siguria e të dhënave tuaja', name: 'Siguria', desc: 'Kush e sheh çdo detyrë, ku ruhen të dhënat e agjencisë, sa kohë jeton një mesazh zanor dhe cilët ofrues marrin pjesë.' },
    contact: { title: 'Na shkruani dhe kërkoni një prezantim', name: 'Kontakt', desc: 'Na tregoni si punon agjencia juaj imobiliare dhe do t’ju tregojmë Taskato me një ekip si i juaji.' },
    about: { title: 'Rreth nesh', name: 'Rreth nesh', desc: 'Pse ekziston Taskato: në një agjenci imobiliare punët ndahen duke folur. Kush jemi dhe për kë e bëjmë.' },
    help: { title: 'Ndihmë: hyrja, instalimi dhe diktimi', name: 'Ndihmë', desc: 'Si të hyni në Taskato, të instaloni aplikacionin, të provoni demon, të diktoni detyra, të merrni njoftime dhe të fshini llogarinë.' },
    remove: { title: 'Fshini llogarinë', name: 'Fshini llogarinë', desc: 'Si të na kërkoni ta fshijmë llogarinë tuaj në Taskato, cilat të dhëna fshihen dhe çfarë i mbetet agjencisë suaj.' },
    notice: { title: 'Njoftim ligjor (draft)', name: 'Njoftim ligjor', desc: 'Draft i njoftimit ligjor. Kërkon shqyrtim ligjor.' },
    privacy: { title: 'Politika e privatësisë (draft)', name: 'Privatësia', desc: 'Draft i politikës së privatësisë. Kërkon shqyrtim ligjor.' },
    cookies: { title: 'Politika e cookies (draft)', name: 'Cookies', desc: 'Draft i politikës së cookies. Kërkon shqyrtim ligjor.' },
    terms: { title: 'Kushtet e përdorimit (draft)', name: 'Kushtet', desc: 'Draft i kushteve të përdorimit. Kërkon shqyrtim ligjor.' },
    app: { title: 'Privatësia e aplikacionit (draft)', name: 'Privatësia e aplikacionit', desc: 'Cilat të dhëna përdorin aplikacionet Taskato për iPhone dhe Android, përse dhe me kë. Kërkon shqyrtim ligjor.' },
    thanks: { title: 'Mesazhi u mor', name: 'Mesazhi u mor', desc: 'E morëm mesazhin tuaj.' },
    error: { title: 'Mesazhi nuk u dërgua', name: 'Mesazhi nuk u dërgua', desc: 'Mesazhi juaj nuk mundi të dërgohej.' },
    notfound: { title: 'Faqja nuk u gjet', name: 'Faqja nuk u gjet', desc: 'Faqja që kërkoni nuk ekziston.' },
  },
  chrome: {
    skip: 'Kalo te përmbajtja', home: 'faqja kryesore', main: 'Menuja kryesore', foot: 'Menuja e poshtme', menu: 'Menuja', language: 'Gjuha',
    login: 'Hyni', access: 'Filloni', accessFree: 'Filloni falas', talk: 'Na shkruani', android: 'Aplikacioni Android', cookies: 'Cilësimet e cookies',
    offer: 'Taskato është edhe në shqip', close: 'Mbyll',
  },
  cta: { title: 'Provojeni me ekipin tuaj', lead: 'Ju kërkoni hyrjen, ne jua hapim dhe filloni të ndani detyra. Falas përgjithmonë.' },

  home: {
    h1: ['U tha,', 'u bë.'],
    lead: 'Taskato i kthen fjalët tuaja në detyra për çdo agjent të agjencisë dhe i ndjek derisa të kryhen.',
    day: 'Shihni një ditë',
    pins: { office: 'Besniku, në zyrë', goya: 'Rruga e Ullinjve 14', carlos: 'Genti', wait: 'Pa u pranuar', head: 'Mirela, drejtoreshë', initials: ['BK', 'GH', 'DL', 'MG'] },
    say: {
      label: 'Jepini një punë ekipit', who: 'Kujt', when: 'Kur', place: 'Ku', ask: 'Për kë është?',
      examples: [
        ['Një vizitë', 'Genti, tregoji familjes Prifti atikun në Rrugën e Ullinjve 14 nesër në orën njëmbëdhjetë'],
        ['Një telefonatë', 'Bona, telefonoji zotit Marku sot në orën pesë për të konfirmuar ofertën'],
        ['Disa foto', 'Thuaji Elirës të fotografojë dyqanin te Sheshi i Flamurit të premten'],
      ],
    },
    live: {
      say: 'Krijo detyrën', check: 'Konfirmo dhe dërgo', sent: 'Jep një detyrë tjetër', noWho: 'Ende pa zgjedhur', noWhen: 'Pa datë', noPlace: 'Pa adresë', knows: '{who} e di tashmë',
      done: 'Detyra u caktua: {who}. Kjo është provë, asgjë nuk dërgohet vërtet.',
      mic: 'Lëvizeni qytetin me zërin tuaj', micOn: 'Flisni: qyteti ju dëgjon. Asgjë nuk regjistrohet. Ndalo', micOff: 'Mikrofoni nuk është i disponueshëm në këtë shfletues',
    },
    accept: { h2: 'Genti e pranon me një prekje', p: 'I vjen në telefon ose në Telegram. Nëse nuk mundet, propozon një orë tjetër. Besniku e sheh menjëherë.', now: 'tani', task: 'Tregoji familjes Prifti atikun në Rrugën e Ullinjve 14', from: 'Nga Besnik Kola. Sot, 11:00', no: 'Refuzo', yes: 'Prano' },
    remind: { h2: 'Gjysmë ore para, një kujtesë', p: 'Me adresën, itinerarin dhe numrin e klientit. Nuk ka nevojë të kërkoni asgjë.', task: 'Rruga e Ullinjve 14, atik', from: 'Familja Prifti, pas 30 minutash', no: 'Telefono', yes: 'Itinerari' },
    tell: { h2: '«Si shkoi vizita?»', p: 'Genti e tregon rrugës për te makina dhe Taskato e shënon.', quote: '«U pëlqeu shumë. Duan të vijnë përsëri të shtunën në mëngjes, bashkë me prindërit».', done: 'Vizita u krye', next: 'Çfarë vjen më pas', then: 'Vizita e dytë, e shtunë në mëngjes' },
    stuck: { h2: 'Nëse diçka ngec, ju e merrni vesh', p: 'Dritani nuk përgjigjet prej gjysmë ore. Besniku merr vetëm një njoftim dhe ia jep detyrën dikujt tjetër, pa telefonuar askënd.', task: 'Certifikata e pronësisë për Rrugën e Kalasë 120', wait: 'Dritani nuk e ka pranuar ende', no: 'Kujtoja', yes: 'Jepja tjetrit' },
    network: { h2: 'Mirela e sheh gjithë rrjetin me një vështrim', p: 'Çfarë është kryer dhe çfarë po vonohet, sipas zyrës dhe sipas personit. Pa kërkuar raporte.', title: 'Detyra të kryera në kohë', offices: ['Shkodër', 'Korçë', 'Durrës', 'Vlorë'], note: 'Personat dhe shifrat janë të trilluara.' },
    phones: {
      h2: 'Një aplikacion që s’ka nevojë të mësohet', label: 'Ekranet e aplikacionit',
      now: 'Provojeni tani në një telefon Android, pa llogari: <a android>shkarkojeni</a> dhe prekni <strong>“Try the demo”</strong>.',
      items: [
        ['Kush drejton një zyrë', 'dikton dhe sheh si po ecën ekipi.', 'Ekrani i diktimit në aplikacion: «Listening…» dhe vala e zërit.'],
        ['Çdo agjent', 'hap aplikacionin dhe e sheh ditën me radhë.', 'Ekrani i një agjenti: detyrat e vonuara, të sotmet dhe të ardhshmet.'],
        ['Drejtoria', 'di cilat zyra kanë nevojë për ndihmë.', 'Ekrani i drejtorisë: rezultatet e gjithë rrjetit dhe të çdo zyre.'],
      ],
    },
    where: 'Në <strong>iPhone</strong>, në <strong>Android</strong> dhe në <strong>shfletues</strong>. Me njoftime në <strong>Telegram</strong> dhe me <strong>email</strong>, dhe me vizitat në <strong>kalendarin tuaj</strong>. E kupton edhe <strong>Claude</strong>, nëse preferoni t’i flisni asistentit. Vetë aplikacioni për momentin është në anglisht, spanjisht dhe italisht.',
    all: 'Gjithçka që bën Taskato',
    price: { h2: 'Falas përgjithmonë. IA vetëm për kë e përdor.', free: 'Përgjithmonë. Detyra, takime, njoftime, aplikacione dhe rezultate sipas zyrës.', ai: 'Me inteligjencë artificiale', aiText: 'Në muaj për person. Detyra me zë, mbyllje me zë dhe një bot që ju kupton.', more: 'Çfarë përfshin secila', offer: 'Taskato me IA', per: 'Në muaj, për person' },
    faq: { h2: 'Para se të filloni', all: 'Të gjitha pyetjet' },
    dawn: 'Nesër në tetë, të gjithë e dinë çfarë kanë për të bërë.',
  },

  building: { label: 'Persona që përdorin IA në një ekip prej {n} vetash', month: 'në muaj', none: 'Askush nuk e përdor IA. Gjithë ekipi, falas.', all: 'Gjithë ekipi me IA.', one: '1 person me IA. {rest} të tjerët, falas.', some: '{n} persona me IA. {rest} të tjerët, falas.', butOne: '{n} persona me IA. Tjetri, falas.', value: '{n} me IA, {sum} euro në muaj' },

  product: {
    h1: 'Nga «a\u00a0mundesh?» te «u\u00a0krye»', lead: `Gjithçka që bën Taskato, me radhën që ju duhet. Ajo që shënohet «Me IA» kushton ${P} në muaj për person, pjesa tjetër është falas.`, ai: 'Me IA',
    give: {
      title: 'Jepni', lead: 'Mjafton një fjali. Mund edhe të shkruani.',
      items: [
        ['Diktoni', 'Thoni kush, çfarë dhe kur, si në telefon. Taskato e njeh ekipin tuaj, edhe me emra përkëdhelës, dhe përgatit detyrën.'],
        ['Kontrolloni para se ta dërgoni', 'Shihni çfarë kuptoi dhe ndreqni ç’duhet. Derisa ta konfirmoni, askush nuk merr asgjë.'],
        ['Disa persona në një vizitë', 'Njëri tregon apartamentin dhe tjetri sjell çelësat. Secili sheh pjesën e vet dhe si po ecin të tjerët.'],
        ['Modele dhe përsëritje', 'Ajo që kërkoni çdo javë krijohet me një prekje ose vetvetiu.'],
        ['Plane veprimi', 'Hyn një pronë, regjistrohet një blerës ose kryhet një vizitë, dhe nis radha e detyrave që keni zgjedhur.'],
      ],
    },
    work: {
      title: 'Bëni', lead: 'Çdo agjent sheh të vetat, me radhë.',
      items: [
        ['Sot, të vonuara, të ardhshme', 'Hapni aplikacionin dhe janë aty. Në iPhone dhe Android ka edhe një widget me ditën tuaj.'],
        ['Pranoni, refuzoni ose shtyni', 'Kush nuk mundet jep një arsye ose propozon një ditë tjetër, dhe drejtuesi vendos me një prekje.'],
        ['Telefononi, shkruani, shkoni', 'Kontakti, adresa dhe itinerari janë brenda detyrës.'],
        ['Komente dhe skedarë', 'Certifikata e pronësisë, fotot ose kontrata, pranë detyrës së vet.'],
        ['Tregoni si shkoi', 'Kur mbaroni, thjesht thojeni. Rezultati ruhet dhe, nëse duhet, edhe detyra tjetër.'],
      ],
    },
    follow: {
      title: 'Ndiqni', lead: 'Pa i rënë askujt pas. Lëvizni orën dhe shihni kë njofton Taskato dhe kur.',
      items: [
        ['Gjysmë ore para', 'Një njoftim në telefon para çdo takimi.'],
        ['Nëse diçka ngec', 'Një detyrë e papranuar ose me orë të kaluar i shkon drejtuesit, vetëm një herë dhe në orar pune.'],
        ['Përmbledhja e mëngjesit', 'Në tetë, çfarë ka për sot dhe çfarë është vonuar. Të hënave, gjithë java me email.'],
        ['Rezultate sipas zyrës', 'Drejtoria sheh çfarë po ecën mirë dhe çfarë vonohet, sipas zyrës dhe personit, javë pas jave.'],
        ['Vlerësoni punën', 'Drejtuesi mund të lërë disa yje dhe një fjali te detyrat e kryera.'],
      ],
    },
    link: {
      title: 'Lidhni', lead: 'Bashkohet me ato që përdorni tashmë.',
      items: [
        ['Telegram', 'Detyrat vijnë në bisedë me butonat e tyre. Që aty i pranoni, i mbyllni dhe i ndani.'],
        ['Kalendari juaj', 'Takimet shtohen në Apple, Google ose Outlook.'],
        ['CSV dhe API', 'Sillni detyra nga një program tjetër me një skedar ose lidheni drejtpërdrejt.'],
        ['Claude dhe asistentë të tjerë', 'Kërkojini asistentit të gjejë, të krijojë ose të mbyllë detyra në Taskato, me të njëjtat leje si ju.'],
        ['WhatsApp', 'Po punojmë për të. Ende nuk është i disponueshëm.'],
      ],
    },
    plan: {
      title: 'Dhe ndonjëherë as kjo. Zgjidhni çfarë ndodhi në agjenci dhe shihni çfarë vihet në lëvizje.', label: 'Çfarë ndodhi',
      items: [
        { when: 'Hyn një pronë', steps: [['Sot', 'Bëj fotot', 'Elira'], ['Nesër', 'Kërko certifikatën e pronësisë', 'Dritani'], ['Pas 2 ditësh', 'Publiko njoftimin', 'Elira'], ['Pas 7 ditësh', 'Tregoji pronarit si po ecën', 'Genti']] },
        { when: 'Vjen një blerës', steps: [['Sot', 'Telefonoji dhe mëso çfarë kërkon', 'Genti'], ['Nesër', 'Dërgoji tre apartamente që i shkojnë', 'Genti'], ['Pas 3 ditësh', 'Propozoji vizitën e parë', 'Valbona']] },
        { when: 'Kryhet një vizitë', steps: [['Sot', 'Pyeti si u duk', 'Genti'], ['Nesër', 'Tregoji pronarit', 'Genti'], ['Pas 4 ditësh', 'Propozo një vizitë të dytë', 'Valbona']] },
      ],
    },
    today: ['Merr çelësat, Rruga e Kalasë 120', 'Trego atikun, Rruga e Ullinjve 14', 'Telefonoji zotit Marku', 'Çoje kontratën te noteri'],
    left: { all: 'Dita e Valbonës: {n} detyra', some: 'Mbeten {n}', one: 'Mbetet një', none: 'U kryen të gjitha.' },
    hour: 'Ora e ditës',
    news: [
      ['Është ende herët', 'Asgjë para orës tetë.'],
      ['Valbonës', 'Sot keni 4 detyra. E para në 9:30.'],
      ['Besnikut', 'Genti pranoi: të tregojë atikun në Rrugën e Ullinjve 14.'],
      ['Gentit', 'Pas gjysmë ore, Rruga e Ullinjve 14. Ja itinerari.'],
      ['Gentit', 'Si shkoi vizita?'],
      ['Besnikut', 'Dritani ende nuk e ka pranuar certifikatën e pronësisë. T’ia japim dikujt tjetër?'],
      ['Askujt', 'Njoftimet për vonesat presin deri nesër.'],
    ],
    chat: {
      title: 'Kështu vjen një detyrë në Telegram. Përgjigjuni në vend të Gentit.', task: 'Trego atikun në Rrugën e Ullinjve 14', info: ['Familjes Prifti. Nesër në 11:00.', 'Nga Besniku.'],
      keys: [['Prano', 'U bë. Do t’jua kujtoj gjysmë ore para, me itinerarin.'], ['Refuzo', 'Në rregull. Cila është arsyeja? Do t’ia them Besnikut që të gjejë dikë tjetër.'], ['Ditë tjetër', 'Cila ditë ju përshtatet? Do t’ia propozoj Besnikut.']],
    },
    end: 'Nesër, detyra juaj e parë',
  },

  pricing: {
    h1: 'Falas përgjithmonë', lead: 'Taskato nuk kushton asgjë. Nëse dikush do inteligjencën artificiale, paguani vetëm për atë person.',
    month: 'në muaj', slider: 'Sa persona do ta përdorin IA? Ndizni qytetin.',
    live: { none: 'Askush nuk e përdor IA. Gjithë ekipi, falas.', one: 'Një person me IA. Pjesa tjetër e ekipit, falas.', some: '{n} persona me IA. Pjesa tjetër e ekipit, falas.', value: 'Persona: {n}. {sum} euro në muaj' },
    freeTitle: 'E gjithë kjo kushton 0 €', freeLead: 'Për gjithë ekipin, pa afat dhe pa kartë.',
    free: ['Detyra dhe takime për gjithë ekipin', 'Aplikacione për iPhone dhe Android, dhe web', 'Njoftime në telefon, në Telegram dhe me email', 'Një njoftim drejtuesit nëse diçka ngec', 'Plane veprimi, modele dhe përsëritje', 'Arkivi i kontakteve dhe i pronave', 'Rezultate sipas zyrës dhe sipas personit', 'Importim me CSV dhe API'],
    aiTitle: `Me IA, ${P} në muaj për person`, aiLead: 'Kush ndan shumë detyra në ditë e ndien menjëherë. Kush vetëm i merr, s’ka nevojë për të. Vendosni ju. 10 përdorimet e para të çdo muaji janë falas për secilin.', without: 'Falas', with: 'Me IA',
    pairs: [
      ['Të jepni një detyrë', 'Plotësoni një formular të shkurtër.', 'E thoni. Detyra shkruhet vetë.'],
      ['Ta mbyllni', 'E shënoni si të kryer.', 'Tregoni si shkoi dhe rezultati ruhet, bashkë me hapin tjetër.'],
      ['Në Telegram', 'Përgjigjeni me butona.', 'Shkruani ose flisni, si me një njeri.'],
    ],
    write: 'Na shkruani që ta aktivizojmë', small: 'Ende nuk blihet online. Taksat nuk përfshihen dhe varen nga shteti.', about: 'Rreth çmimit', end: 'Filloni me pjesën falas',
  },

  faq: {
    h1: 'Pyetni', lead: 'Mbi çati tashmë po pyesin. Prekni një pyetje ose shkruani tuajën.', label: 'Pyetja juaj', placeholder: 'Sa kushton?', ask: 'Pyet',
    all: 'Të gjitha përgjigjet', missing: 'Mungon e juaja? <a contact>Na shkruani</a> dhe do t’ju përgjigjet një njeri.', none: 'Këtë nuk e kemi shkruar ende', noneText: '<a contact>Na pyesni</a> dhe do t’ju përgjigjet një njeri.',
    topics: { start: 'Për fillim', price: 'Çmimi', day: 'Çdo ditë', data: 'Të dhënat tuaja' },
    items: {
      free: { k: 'çmimi kosto kushton sa paguaj pagesë tarifë provë', q: 'Vërtet është falas përgjithmonë?', a: 'Po. Detyrat, takimet, njoftimet, aplikacionet, arkivi i pronave dhe rezultatet sipas zyrës janë falas, pa afat. Paguani vetëm për inteligjencën artificiale dhe vetëm për ata që e përdorin.' },
      ai: { k: 'ia ai diktim zë 20 euro përfshihet', q: 'Çfarë përfshin inteligjenca artificiale?', a: `Të diktoni detyra, t’i mbyllni duke treguar si shkuan dhe të flisni me botin me fjalët tuaja. Kushton ${P} në muaj për person. 10 përdorimet e para të çdo muaji janë falas për secilin. Pa të, detyrat shkruhen në një formular të shkurtër dhe gjithçka tjetër punon njësoj.` },
      buy: { k: 'ia ai blej blerje abonim aktivizim', q: 'Si ta aktivizoj inteligjencën artificiale?', a: 'Na shkruani dhe e rregullojmë bashkë. Ende nuk blihet online.' },
      start: { k: 'regjistrim regjistrohem hyrje krijoj llogari provoj demo nis', q: 'Si t’ia filloj?', a: 'Kërkoni hyrjen me emrin e agjencisë dhe email-in tuaj. Ne e shqyrtojmë kërkesën dhe ju merrni një email për të hyrë si drejtues. Që aty ftoni ekipin.' },
      wrong: { k: 'gabim gabon ndreq korrigjoj diktim', q: 'Po nëse më keqkupton?', a: 'Para dërgimit e shihni detyrën me personin, datën dhe vendin, dhe ndreqni ç’duhet. Nëse mungon diçka, ju pyet. Derisa ta konfirmoni, askush nuk merr asgjë.' },
      install: { k: 'shkarkoj aplikacion instalim telegram', q: 'A duhet të instalojnë gjë agjentët e mi?', a: 'Nuk është e detyrueshme. Mund të përdorin aplikacionin, shfletuesin ose t’i marrin dhe t’i mbyllin detyrat nga Telegram.' },
      phones: { k: 'ios apple celular telefon shkarkoj tablet ipad kompjuter', q: 'Punon në iPhone dhe Android?', a: 'Po, dhe edhe në shfletues. Aplikacioni për Android shkarkohet nga kjo faqe. Ai për iPhone është në provë: do t’ju ftojmë kur t’ju hapim hyrjen.' },
      whatsapp: { k: 'whatsapp viber mesazhe', q: 'Po WhatsApp?', a: 'Po punojmë për të. Sot njoftimet vijnë në telefon, në Telegram dhe me email.' },
      crm: { k: 'salesforce hubspot importim excel integrim program', q: 'A e zëvendëson CRM-në time?', a: 'Jo. Taskato e ndan dhe e ndjek punën e ekipit. Detyra nga programe të tjera mund t’i sillni me një skedar CSV ose përmes API-t.' },
      who: { k: 'privatësi leje shef shikojnë siguri', q: 'Kush i sheh detyrat e mia?', a: 'Ju, kush jua dha dhe drejtuesit më lart në strukturë. Drejtuesi sheh zyrat e veta, agjenti vetëm detyrat e veta dhe takimet ku merr pjesë.' },
      voice: { k: 'audio regjistrim zë fshij fshihet ruhet ruani', q: 'Çfarë ndodh me mesazhet zanore?', a: 'Audioja fshihet vetë pas 30 ditësh. Ajo kthehet në tekst dhe teksti shkon te një model gjuhësor që përgatit detyrën. Audioja nuk arrin kurrë te ai model.' },
      langs: { k: 'gjuhë shqip anglisht spanjisht italisht', q: 'Në cilat gjuhë është?', a: 'Aplikacioni dhe diktimi punojnë në spanjisht, anglisht dhe italisht, dhe secili zgjedh të vetën. Shqipja ende nuk është gati. Nëse i duhet agjencisë suaj, na shkruani.' },
      us: { k: 'kompani kontakt mbështetje dokuz telefon', q: 'Kush qëndron pas Taskato?', a: 'DOKUZ AI FZCO. Shkruani te gert@dokuz.ai dhe do t’ju përgjigjet një njeri.' },
    },
  },

  security: {
    h1: 'Secili sheh të vetat', lead: 'Emrat, numrat dhe adresat e klientëve tuaj janë të ndjeshme. Baza e të dhënave i jep secilit vetëm atë që i takon.', as: 'Shiheni qytetin si',
    roles: [['Agjent', 'Genti sheh detyrat e veta dhe takimet ku merr pjesë. Jo ato të të tjerëve.'], ['Drejtues', 'Besniku sheh çfarë ka në zyrën e tij. Jo çfarë ndodh në një tjetër.'], ['Drejtori', 'Mirela sheh të gjitha zyrat e rrjetit.']],
    tasks: ['Trego atikun', 'Merr çelësat', 'Fotot e dyqanit', 'Telefonoji pronarit', 'Përgatit kontratën', 'Certifikata e pronësisë', 'Publiko njoftimin', 'Dita e nënshkrimit', 'Vizita e parë'],
    audio: { h2: 'Audioja fshihet pas 30 ditësh', lead: 'Vetvetiu, pa e kërkuar njeri. Teksti mbetet te detyra.', label: 'Mesazhi zanor zbehet brenda 30 ditësh, teksti mbetet.', days: ['Sot', 'Dita 15', 'Dita 30'] },
    way: {
      h2: 'Rruga e një mesazhi zanor', lead: 'Nëse askush nuk dikton dhe nuk flet me botin, nuk merr pjesë asnjë model.',
      items: [
        ['Zëri juaj', 'Nga telefoni shkon te një shërbim transkriptimi, në Shtetet e Bashkuara.'],
        ['Vetëm teksti', 'E lexon një model gjuhësor: Claude i Anthropic ose Gemini i Google, cilin të zgjedhë agjencia. Edhe ky në Shtetet e Bashkuara. Audioja nuk arrin kurrë atje.'],
        ['Miratimi juaj', 'Ju e kontrolloni detyrën. Derisa ta konfirmoni, askush nuk merr asgjë.'],
        ['Frankfurt', 'Baza e të dhënave, hyrja dhe skedarët janë në Evropë.'],
      ],
    },
    also: { h2: 'Dhe gjithashtu', items: [['Gjithçka shënohet', 'Kush e krijoi, e ndryshoi, e pranoi ose e mbylli çdo detyrë, dhe në ç’orë.'], ['Pa fjalëkalime', 'Hyni me një kod që vjen në email-in e punës, dhe vetëm nëse ju ka ftuar agjencia.']] },
    lack: { h2: 'Çfarë nuk kemi ende', items: [['Certifikime', 'Sot nuk kemi as ISO 27001, as SOC 2.'], ['Tekste ligjore përfundimtare', 'Janë drafte që presin shqyrtim ligjor. DOKUZ AI FZCO është kompani e Emirateve të Bashkuara Arabe, dhe edhe kjo po shqyrtohet.']] },
    more: 'Lista e ofruesve dhe afatet e ruajtjes janë te faqja e <a app>privatësisë së aplikacionit</a>. Nëse agjencisë suaj i duhet diçka tjetër, <a contact>na pyesni</a>.',
  },

  about: {
    h1: 'Në agjenci punët ndahen duke folur', lead: 'Që këtu lindi Taskato: vegla duhet t’i përshtatet zakonit, jo e kundërta.',
    heard: ['«Kush i ka çelësat e Rrugës së Ullinjve?»', '«Bona, a i telefonon zotit Marku?»', '«Dikush t’i bëjë fotot nesër»', '«E kërkuam certifikatën e pronësisë?»'],
    big: ['Një vizitë, ca çelësa, një <strong>certifikatë pronësie</strong>. Në një agjenci imobiliare pothuajse gjithçka kërkohet <strong>kalimthi</strong>, mes një pune dhe tjetrës. Dhe ajo që kërkohet kalimthi <strong>harrohet</strong>.', 'Prandaj Taskato dëgjon, shënon, ia jep personit të duhur dhe <strong>nuk e lëshon derisa të kryhet</strong>.'],
    whom: ['Për kë është', 'Për agjenci imobiliare në Spanjë, Itali, Shqipëri, Amerikën Latine e më gjerë, me disa zyra dhe me njerëz që rrallë rrinë para kompjuterit.'],
    we: ['Kush jemi', 'DOKUZ AI FZCO, kompani e regjistruar në zonën e lirë IFZA në Dubai (Emiratet e Bashkuara Arabe). Bëjmë programe me inteligjencë artificiale.', 'Të dhënat e kompanisë janë te <a notice>njoftimi ligjor</a>.'],
    end: ['Do t’ju përgjigjet një njeri', 'Agjencive ua hapim hyrjen një nga një. Kërkojeni ose na tregoni si punoni.'],
  },

  contact: {
    h1: 'Na jepni një detyrë', lead: 'Na tregoni si punon agjencia juaj dhe do t’ju tregojmë Taskato me një ekip si i juaji.', direct: 'E keni vendosur? <a access>Filloni falas</a>', card: 'Detyra jonë e radhës',
    live: { answer: 'T’ju përgjigjemi', answerTo: 'Përgjigje për: {name}', from: ', {company}', team: '{n} persona', crm: 'CRM: {crm}', soon: 'Brenda një ose dy ditëve pune', quote: '«{text}»' },
  },
  form: {
    name: 'Emri dhe mbiemri', email: 'Email', company: 'Agjencia', country: 'Shteti', choose: 'Zgjidhni…', team: 'Persona në ekip', levels: 'Nivele drejtimi', crm: 'CRM-ja që përdorni', crmHint: 'p.sh. HubSpot, Salesforce…', channel: 'Kanali i preferuar', more: 'Shtoni më shumë hollësi (jo e detyrueshme)', message: 'Çfarë tjetër duhet të dimë?',
    waitlist: 'Dua të marr lajme për Taskato me email. Nuk është e detyrueshme dhe mund të çregjistrohem kur të dua.',
    privacy: 'E lexova <a privacy>politikën e privatësisë</a> dhe pranoj që DOKUZ AI FZCO t’i përpunojë të dhënat e mia për t’iu përgjigjur kësaj kërkese.',
    send: 'Dërgo mesazhin', mail: 'Preferoni email-in? <a mail>Shkruani te gert@dokuz.ai</a>.',
    live: {
      sending: 'Po dërgohet…', rate: 'Dërguat disa mesazhe radhazi. Prisni pak minuta ose na shkruani me email.', send: 'Nuk mundëm ta dërgonim mesazhin tuaj tani. Provoni përsëri pas pak minutash ose na shkruani me email.', invalid: 'Kontrolloni fushat e shënuara.', net: 'Nuk ka lidhje. Kontrolloni rrjetin dhe provoni përsëri.',
    },
  },
  thanks: { title: 'E morëm', lead: 'Ju dërguam një konfirmim me email. Do t’ju përgjigjemi brenda një ose dy ditëve pune.', pin: 'Mesazhi juaj', back: 'Kthehu te faqja kryesore' },
  error: { title: 'Mesazhi nuk u dërgua', lead: 'Mund të mungojë emri, email-i, shteti ose pranimi i politikës së privatësisë. Ndodh edhe pas disa dërgimeve radhazi.', back: 'Kthehu te formulari', write: 'Shkruani te gert@dokuz.ai' },
  notfound: { title: 'Në këtë adresë nuk banon njeri', lead: 'Mund të jetë gabim lidhja ose faqja mund të jetë zhvendosur.', pin: 'As këtu', back: 'Kthehu te faqja kryesore', ask: 'Bëni një pyetje' },

  help: {
    h1: 'Ju duhet ndihmë?', lead: 'Gjërat kryesore për t’ia filluar. Nëse diçka nuk punon, <a mail>na shkruani</a>. Aplikacioni ende nuk është në shqip, prandaj emrat e butonave këtu janë në anglisht.', label: 'Temat e ndihmës',
    topics: [
      { id: 'hyrja', short: 'Hyrja', title: 'Hyrja', text: ['Ju duhet një ftesë nga agjencia. Shkruani email-in e punës në aplikacion ose <a login>në shfletues</a>: do t’ju vijë një mesazh me një <strong>kod prej 6 shifrash</strong> dhe një lidhje. Kodi vlen një orë.', 'Nuk erdhi? Shikoni te mesazhet e padëshiruara dhe sigurohuni që është email-i me të cilin ju ftuan. Nëse prapë nuk vjen, kërkojini drejtuesit t’ju ftojë përsëri.', 'Agjencia juaj ende nuk e përdor Taskato? <a access>Kërkoni hyrjen</a>.'] },
      { id: 'instalimi', short: 'Instalimi', title: 'Instaloni aplikacionin', text: ['<strong>Android:</strong> <a android>shkarkoni aplikacionin</a> dhe hapeni. Telefoni do t’ju kërkojë leje për ta instaluar nga shfletuesi.', '<strong>iPhone:</strong> aplikacioni është në provë. <a iphone>Na shkruani</a> dhe do t’ju dërgojmë ftesën.'] },
      { id: 'demo', short: 'Pa llogari', title: 'Provoni pa llogari', text: ['Në ekranin e parë të aplikacionit prekni <strong>“Try the demo”</strong> dhe zgjidhni një person shembull. Të dhënat janë të trilluara dhe asgjë nuk del nga telefoni.'] },
      { id: 'diktimi', short: 'Diktimi', title: 'Diktoni një detyrë', text: ['Nëse drejtoni një ekip, prekni <strong>“Dictate a task”</strong>, thoni kush, çfarë dhe kur, kontrolloni kartën dhe prekni <strong>“Confirm and send”</strong>. Për momentin duhet të flisni anglisht, spanjisht ose italisht. Asgjë nuk dërgohet pa e konfirmuar ju.'] },
      { id: 'njoftimet', short: 'Njoftimet', title: 'Njoftimet', text: ['Vijnë në telefon nëse keni aplikacionin dhe i keni lejuar njoftimet. Te <strong>Settings</strong> mund të lidhni Telegram dhe të zgjidhni nëse i doni edhe me email.'] },
      { id: 'llogaria', short: 'Fshirja e llogarisë', title: 'Fshini llogarinë', text: ['Në aplikacion hapni <strong>Settings</strong> dhe prekni <strong>Delete my account</strong>. Ja <a remove>çfarë fshihet dhe çfarë mbetet</a>.'] },
    ],
    spokenLabel: 'Shembull: Bona, trego atikun në Rrugën e Ullinjve 14 nesër në orën njëmbëdhjetë',
    spoken: '«<b>Bona<small>kush</small></b>, <b>trego<small>çfarë</small></b> <b>atikun në Rrugën e Ullinjve 14<small>ku</small></b> <b>nesër në orën njëmbëdhjetë<small>kur</small></b>»',
    still: 'Prapë nuk punon?', write: 'Shkruani te <a mail>gert@dokuz.ai</a>. Përgjigjemi në ditë pune.', app: 'Privatësia e aplikacionit',
  },

  cookies: {
    text: 'Përdorim cookies analitike (Google Analytics) për të ditur sa njerëz e vizitojnë faqen dhe cilat faqe u interesojnë. Aktivizohen vetëm nëse pranoni. Më shumë te <a cookies>politika e cookies</a>.',
    technical: '<strong>Teknike</strong> (gjithmonë aktive): mbajnë mend zgjedhjen tuaj për cookies.', analytics: '<strong>Analitike</strong>: Google Analytics 4, statistika anonime dhe të përgjithshme.',
    reject: 'Refuzo', set: 'Cilësimet', save: 'Ruaj zgjedhjen', accept: 'Prano',
  },
  draft: '<strong>DRAFT: model që pret shqyrtim ligjor.</strong> Ky tekst është pikënisje, jo këshillë ligjore dhe as dokument detyrues. Fushat në kllapa <code>[PËR T’U PLOTËSUAR: …]</code> duhen plotësuar dhe i gjithë teksti duhet parë nga një avokat para se shërbimi të publikohet. Nëse versionet ndryshojnë, vlen ai në spanjisht.',
};
