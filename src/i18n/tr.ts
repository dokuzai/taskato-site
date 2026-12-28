import { AI_PRICE } from '../lib/price.ts';
import type { Dict } from './es.ts';
const P = `${AI_PRICE} €`;

// The app itself is in Spanish, English and Italian: these texts say so wherever it matters.
export const tr: Dict = {
  mail: {
    subject: 'Taskato hakkında bilgi almak istiyorum', help: 'Taskato için yardım', ai: 'Taskato’da yapay zekâyı kullanmak istiyorum', iphone: 'iPhone uygulamasını istiyorum',
    body: 'Merhaba,\n\nTaskato’yu ekibimle görmek istiyorum.\n\nAd:\nEmlak ofisi:\nŞehir ve ülke:\nEkipteki kişi sayısı:\n\nTeşekkürler.',
  },
  money: '{n} €',
  image: 'Sabah ışığında minyatür bir İstanbul ve “Söyleyin. Oldu bilin.” yazısı',
  pages: {
    home: { title: 'Taskato: emlak ofisleri için sesle görev takibi', desc: 'Yönetici söyler, her danışman görevini alır, Taskato iş bitene kadar takip eder. Emlak ofisleri ve şubeli ağlar için. Sonsuza kadar ücretsiz.' },
    product: { title: 'Emlak ofisleri için görev yönetimi', name: 'Ürün', desc: 'Sesle verilen görevler, yol tarifli yer göstermeler, hatırlatmalar, iş planları, kişiler ve ofis bazında takip: Taskato’nun bir emlak ofisi için yaptığı her şey.' },
    pricing: { title: `Fiyatlar: ücretsiz, yapay zekâ ayda ${P}`, name: 'Fiyatlar', desc: `Taskato, emlak ofisinizin bütün ekibi için sonsuza kadar ücretsiz. Yapay zekâ özellikleri kişi başı ayda ${P}.` },
    faq: { title: 'Sık sorulan sorular', name: 'Sorular', desc: 'Nasıl başlanır, neler ücretsiz, yapay zekâ ne yapar, Taskato nerede çalışır ve ofisinizin verilerine ne olur.' },
    security: { title: 'Verilerinizin güvenliği ve gizliliği', name: 'Güvenlik', desc: 'Hangi görevi kim görür, ofisinizin verileri nerede durur, bir ses kaydı ne kadar saklanır ve hangi hizmet sağlayıcılar kullanılır.' },
    contact: { title: 'Bize yazın, size gösterelim', name: 'İletişim', desc: 'Emlak ofisinizin nasıl çalıştığını anlatın, Taskato’yu sizinkine benzeyen bir ekiple gösterelim.' },
    about: { title: 'Hakkımızda', name: 'Hakkımızda', desc: 'Taskato neden var: bir emlak ofisinde işler konuşarak dağıtılır. Kim olduğumuzu ve Taskato’yu kimin için yaptığımızı okuyun.' },
    help: { title: 'Yardım: giriş, kurulum ve sesle görev', name: 'Yardım', desc: 'Taskato’ya nasıl girilir, uygulama nasıl kurulur, demo nasıl denenir, görev nasıl söylenir, bildirimler nasıl gelir ve hesap nasıl silinir.' },
    remove: { title: 'Hesabınızı silin', name: 'Hesap silme', desc: 'Taskato hesabınızın silinmesini nasıl isteyeceğiniz, hangi verilerin silindiği ve ofisinizde nelerin kaldığı.' },
    notice: { title: 'Künye (taslak)', name: 'Künye', desc: 'Künye taslağı. Hukuki inceleme bekliyor.' },
    privacy: { title: 'Gizlilik politikası (taslak)', name: 'Gizlilik', desc: 'Gizlilik politikası taslağı. Hukuki inceleme bekliyor.' },
    cookies: { title: 'Çerez politikası (taslak)', name: 'Çerezler', desc: 'Çerez politikası taslağı. Hukuki inceleme bekliyor.' },
    terms: { title: 'Kullanım koşulları (taslak)', name: 'Koşullar', desc: 'Kullanım koşulları taslağı. Hukuki inceleme bekliyor.' },
    app: { title: 'Uygulama gizliliği (taslak)', name: 'Uygulama gizliliği', desc: 'iPhone ve Android için Taskato uygulamalarının hangi verileri, ne için ve kimlerle kullandığı. Hukuki inceleme bekliyor.' },
    thanks: { title: 'Mesajınız ulaştı', name: 'Mesajınız ulaştı', desc: 'Mesajınızı aldık.' },
    error: { title: 'Mesaj gönderilemedi', name: 'Mesaj gönderilemedi', desc: 'Mesajınız gönderilemedi.' },
    notfound: { title: 'Sayfa bulunamadı', name: 'Sayfa bulunamadı', desc: 'Aradığınız sayfa yok.' },
  },
  chrome: {
    skip: 'İçeriğe geç', home: 'ana sayfa', main: 'Ana menü', foot: 'Alt menü', menu: 'Menü', language: 'Dil',
    login: 'Giriş', access: 'Erişim isteyin', accessFree: 'Ücretsiz başlayın', talk: 'Bize yazın', android: 'Android uygulaması', cookies: 'Çerez ayarları',
    offer: 'Taskato’nun sitesi Türkçe de var', close: 'Kapat',
  },
  cta: { title: 'Ekibinizle deneyin', lead: 'Erişim istersiniz, hesabınızı açarız, görev vermeye başlarsınız. Sonsuza kadar ücretsiz.' },

  home: {
    h1: ['Söyleyin.', 'Oldu bilin.'],
    lead: 'Taskato, söylediklerinizi emlak ofisinizdeki her danışman için göreve çevirir ve iş bitene kadar peşini bırakmaz.',
    day: 'Bir günü izleyin',
    pins: { office: 'Murat, ofiste', goya: 'Bağdat Caddesi 14', carlos: 'Cem', wait: 'Kabul edilmedi', head: 'Zeynep, yönetim', initials: ['MK', 'CA', 'EY', 'ZA'] },
    say: {
      label: 'Ekibinize bir iş verin', who: 'Kime', when: 'Ne zaman', place: 'Nerede', ask: 'Bu iş kimin?',
      examples: [
        ['Yer gösterme', 'Cem yarın saat on birde Demir ailesine Bağdat Caddesi 14’teki çatı katını göstersin'],
        ['Telefon', 'Ayşe, bugün saat beşte Kemal Bey’i ara, teklifi teyit et'],
        ['Fotoğraf', 'Leyla cuma günü Moda’daki dükkânın fotoğraflarını çeksin'],
      ],
    },
    live: {
      say: 'Görevi oluştur', check: 'Onayla ve gönder', sent: 'Başka bir iş ver', noWho: 'Kişi seçilmedi', noWhen: 'Tarih yok', noPlace: 'Adres yok', knows: '{who} bunu biliyor',
      done: 'Görev artık {who} üzerinde. Bu bir deneme: gerçekte hiçbir şey gönderilmez.',
      mic: 'Şehri sesinizle oynatın', micOn: 'Konuşun, şehir sizi duyuyor. Kayıt yapılmıyor. Durdur', micOff: 'Mikrofon bu tarayıcıda kullanılamıyor',
    },
    accept: { h2: 'Cem tek dokunuşla kabul eder', p: 'Görev telefonuna ya da Telegram’a gelir. Uygun değilse başka bir saat önerir. Murat bunu hemen görür.', now: 'şimdi', task: 'Bağdat Caddesi 14’teki çatı katını Demir ailesine göster', from: 'Murat Kaya’dan. Bugün, 11:00', no: 'Reddet', yes: 'Kabul et' },
    remind: { h2: 'Yarım saat kala hatırlatma', p: 'Adres, yol tarifi ve müşterinin telefonu içinde. Aranacak hiçbir şey yok.', task: 'Bağdat Caddesi 14, çatı katı', from: 'Demir ailesi, 30 dakika sonra', no: 'Ara', yes: 'Yol tarifi' },
    tell: { h2: '“Yer gösterme nasıl geçti?”', p: 'Cem arabaya dönerken anlatır, Taskato not alır.', quote: '“Çok beğendiler. Cumartesi sabahı anne babalarıyla tekrar gelmek istiyorlar.”', done: 'Yer gösterme tamam', next: 'Sırada', then: 'İkinci yer gösterme, cumartesi sabahı' },
    stuck: { h2: 'Bir iş takılırsa haberiniz olur', p: 'Emre yarım saattir yanıt vermedi. Murat tek bir bildirim alır ve kimseyi aramadan görevi başkasına verir.', task: 'İstiklal Caddesi 120’nin tapu kaydını iste', wait: 'Emre henüz kabul etmedi', no: 'Hatırlat', yes: 'Başkasına ver' },
    network: { h2: 'Zeynep bütün ağı bir bakışta görür', p: 'Ne bitti, ne gecikiyor: ofis ofis, kişi kişi. Kimseden rapor istemeden.', title: 'Zamanında biten görevler', offices: ['İzmir Alsancak', 'Ankara Çankaya', 'İstanbul Beşiktaş', 'İstanbul Kadıköy'], note: 'Kişiler ve rakamlar örnektir.' },
    phones: {
      h2: 'Kimsenin öğrenmesi gerekmeyen bir uygulama', label: 'Uygulamadan ekranlar',
      now: 'Android telefonda hemen, hesap açmadan deneyin: <a android>uygulamayı indirin</a> ve <strong>“Try the demo”</strong> düğmesine dokunun.',
      items: [
        ['Ofis yöneticisi', 'görevi söyler, ekibin gidişatını görür.', 'Uygulamanın dikte ekranı, İngilizce: “Listening…” ve sesin dalgası.'],
        ['Her danışman', 'uygulamayı açar, gününü sırayla görür.', 'Bir danışmanın ekranı, İngilizce: geciken, bugünkü ve yaklaşan görevler.'],
        ['Yönetim', 'hangi ofisin yardıma ihtiyacı olduğunu bilir.', 'Yönetim ekranı, İngilizce: bütün ağın ve her ofisin tamamlama oranı.'],
      ],
    },
    where: '<strong>iPhone</strong>’da, <strong>Android</strong>’de ve <strong>web</strong>’de. Bildirimler <strong>Telegram</strong> ve <strong>e-posta</strong> ile, randevular <strong>takviminizde</strong>. İsterseniz <strong>Claude</strong> da anlar. Uygulama ve sesli görev şimdilik İngilizce, İspanyolca ve İtalyanca.',
    all: 'Taskato’nun yaptığı her şey',
    price: { h2: 'Sonsuza kadar ücretsiz. Yapay zekâ, yalnızca kullanana.', free: 'Her zaman. Görevler, randevular, bildirimler, uygulamalar ve ofis bazında takip.', ai: 'Yapay zekâ ile', aiText: 'Kişi başı, aylık, KDV hariç. Görevi söyleyin, konuşarak kapatın, sizi anlayan bir botla yazışın.', more: 'Hangisinde ne var', offer: 'Yapay zekâlı Taskato', per: 'Aylık, kişi başı' },
    faq: { h2: 'Başlamadan önce', all: 'Bütün sorular' },
    dawn: 'Yarın sabah sekizde herkes ne yapacağını bilir.',
  },

  building: { label: '{n} kişilik bir ekipte yapay zekâ kullananlar', month: 'aylık', none: 'Kimse yapay zekâ kullanmıyor. Bütün ekip ücretsiz.', all: 'Bütün ekip yapay zekâ kullanıyor.', one: '1 kişi yapay zekâ kullanıyor. Diğer {rest} kişi ücretsiz.', some: '{n} kişi yapay zekâ kullanıyor. Diğer {rest} kişi ücretsiz.', butOne: '{n} kişi yapay zekâ kullanıyor. Kalan bir kişi ücretsiz.', value: '{n} kişi yapay zekâ ile, ayda {sum} euro' },

  product: {
    h1: '“Şunu yapar mısın”dan “tamam”a', lead: `Taskato’nun yaptığı her şey, ihtiyaç duyduğunuz sırayla. “Yapay zekâ” işaretliler kişi başı ayda ${P}; gerisi ücretsiz.`, ai: 'Yapay zekâ',
    give: {
      title: 'İsteyin', lead: 'Tek cümle yeter. Yazarak da olur.',
      items: [
        ['Söyleyin', 'Kim, ne, ne zaman: telefonda nasıl söylüyorsanız öyle. Taskato ekibinizi kısaltmalarıyla bile tanır ve görevi hazırlar.'],
        ['Göndermeden önce bakın', 'Ne anladığını görür, gerekeni düzeltirsiniz. Siz onaylamadan kimseye bir şey gitmez.'],
        ['Tek randevuda birkaç kişi', 'Biri daireyi gösterir, öteki anahtarı getirir. Herkes kendi payını ve diğerlerinin durumunu görür.'],
        ['Şablonlar ve tekrarlar', 'Her hafta istediğiniz iş tek dokunuşla ya da kendiliğinden oluşur.'],
        ['İş planları', 'Yeni bir portföy girer, bir alıcı kaydolur ya da bir yer gösterme yapılır; seçtiğiniz görev sırası başlar.'],
      ],
    },
    work: {
      title: 'Yapın', lead: 'Her danışman yalnızca kendi işlerini, sırayla görür.',
      items: [
        ['Bugün, geciken ve yaklaşan', 'Uygulamayı açın, hepsi orada. iPhone ve Android’de günü gösteren bir widget da var.'],
        ['Kabul, ret ya da erteleme', 'Uygun olmayan nedenini yazar ya da başka bir gün önerir; yönetici tek dokunuşla karar verir.'],
        ['Arayın, yazın, yola çıkın', 'Kişi, adres ve yol tarifi görevin içinde.'],
        ['Yorumlar ve dosyalar', 'Tapu kaydı, fotoğraflar ya da sözleşme, ait olduğu görevin yanında.'],
        ['Nasıl geçtiğini anlatın', 'İş bitince sesli söylemeniz yeter. Sonuç kaydedilir, gerekiyorsa sıradaki görev de.'],
      ],
    },
    follow: {
      title: 'Takip edin', lead: 'Kimsenin peşinden koşmadan. Günü ilerletin, Taskato kime ne zaman haber veriyor görün.',
      items: [
        ['Yarım saat önce', 'Her randevudan önce telefona bir bildirim.'],
        ['Bir şey takılırsa', 'Kabul edilmeyen ya da saati geçen görev yöneticiye bildirilir: bir kez ve mesai saatinde.'],
        ['Sabah özeti', 'Saat sekizde bugünün ve geciken işlerin listesi. Pazartesileri haftanın özeti e-postayla.'],
        ['Ofis bazında takip', 'Yönetim, neyin iyi gittiğini ve neyin geciktiğini ofis ofis, kişi kişi, hafta hafta görür.'],
        ['Yapılan işi değerlendirin', 'Yönetici biten görevlere birkaç yıldız ve bir cümle bırakabilir.'],
      ],
    },
    link: {
      title: 'Bağlayın', lead: 'Zaten kullandıklarınızla birlikte çalışır.',
      items: [
        ['Telegram', 'Görevler sohbete düğmeleriyle gelir; oradan kabul eder, kapatır ve görev verirsiniz.'],
        ['Takviminiz', 'Randevular Apple, Google ya da Outlook takvimine eklenir.'],
        ['CSV ve API', 'Başka bir programdaki görevleri dosyayla aktarın ya da doğrudan bağlayın.'],
        ['Claude ve diğer asistanlar', 'Asistanınızdan Taskato’daki görevlere bakmasını, görev açmasını ya da kapatmasını isteyin; yetkileriniz neyse onunki de o.'],
        ['WhatsApp', 'Üzerinde çalışıyoruz. Henüz kullanılamıyor.'],
      ],
    },
    plan: {
      title: 'Bazen söylemeniz bile gerekmez. Ofiste ne olduğunu seçin, neyin başladığını görün.', label: 'Ne oldu',
      items: [
        { when: 'Yeni bir portföy girdi', steps: [['Bugün', 'Fotoğrafları çek', 'Leyla'], ['Yarın', 'Tapu kaydını iste', 'Emre'], ['2 gün sonra', 'İlanı yayınla', 'Leyla'], ['7 gün sonra', 'Mal sahibine durumu anlat', 'Cem']] },
        { when: 'Bir alıcı kaydoldu', steps: [['Bugün', 'Ara, ne istediğini öğren', 'Cem'], ['Yarın', 'Uygun üç daire gönder', 'Cem'], ['3 gün sonra', 'İlk yer göstermeyi öner', 'Ayşegül']] },
        { when: 'Bir yer gösterme yapıldı', steps: [['Bugün', 'Ne düşündüklerini sor', 'Cem'], ['Yarın', 'Mal sahibine anlat', 'Cem'], ['4 gün sonra', 'İkinci yer göstermeyi öner', 'Ayşegül']] },
      ],
    },
    today: ['İstiklal Caddesi 120’nin anahtarını al', 'Bağdat Caddesi 14’teki çatı katını göster', 'Teklif için Kemal Bey’i ara', 'Sözleşmeyi notere götür'],
    left: { all: 'Ayşegül’ün günü: {n} görev', some: '{n} görev kaldı', one: 'Bir görev kaldı', none: 'Hepsi bitti.' },
    hour: 'Günün saati',
    news: [
      ['Henüz erken', 'Sekize kadar bildirim yok.'],
      ['Ayşegül’e', 'Bugün 4 göreviniz var. İlki 9:30’da.'],
      ['Murat’a', 'Cem kabul etti: Bağdat Caddesi 14’teki çatı katını göster.'],
      ['Cem’e', 'Yarım saat sonra Bağdat Caddesi 14. Yol tarifi burada.'],
      ['Cem’e', 'Yer gösterme nasıl geçti?'],
      ['Murat’a', 'Emre tapu kaydı görevini hâlâ kabul etmedi. Başkasına verelim mi?'],
      ['Kimseye', 'Gecikme bildirimleri yarını bekler.'],
    ],
    chat: {
      title: 'Görev Telegram’a böyle gelir. Cem’in yerine siz yanıtlayın.', task: 'Bağdat Caddesi 14’teki çatı katını göster', info: ['Demir ailesine. Yarın 11:00.', 'Murat’tan.'],
      keys: [['Kabul et', 'Tamam. Yarım saat önce yol tarifiyle hatırlatırım.'], ['Reddet', 'Peki. Nedeni nedir? Murat’a ileteyim, başka birini bulsun.'], ['Başka gün', 'Hangi gün uygun? Murat’a önereyim.']],
    },
    end: 'Yarın, ilk göreviniz',
  },

  pricing: {
    h1: 'Sonsuza kadar ücretsiz', lead: 'Taskato’nun bir bedeli yok. Yapay zekâyı kullanmak isteyen olursa yalnızca o kişi için ödersiniz.',
    month: 'aylık', slider: 'Kaç kişi yapay zekâ kullanacak? Şehrin ışıklarını yakın.',
    live: { none: 'Kimse yapay zekâ kullanmıyor. Bütün ekip ücretsiz.', one: 'Bir kişi yapay zekâ kullanıyor. Ekibin geri kalanı ücretsiz.', some: '{n} kişi yapay zekâ kullanıyor. Ekibin geri kalanı ücretsiz.', value: 'Kişi: {n}. Ayda {sum} euro' },
    freeTitle: 'Bunların hepsi 0 €', freeLead: 'Bütün ekip için, süresiz ve kartsız.',
    free: ['Bütün ekip için görevler ve randevular', 'iPhone, Android ve web', 'Telefona, Telegram’a ve e-postaya bildirim', 'Bir iş takılınca yöneticiye haber', 'İş planları, şablonlar ve tekrarlayan görevler', 'Kişi ve portföy listesi', 'Ofis ofis, kişi kişi takip', 'CSV ve API ile aktarım'],
    aiTitle: `Yapay zekâ ile, kişi başı ayda ${P}`, aiLead: 'Günde çok görev veren farkı hemen görür. Yalnızca görev alanın ihtiyacı yoktur. Kimde olacağına siz karar verirsiniz. Herkesin her ay ilk 10 kullanımı ücretsizdir.', without: 'Ücretsiz', with: 'Yapay zekâ ile',
    pairs: [
      ['Görev vermek', 'Kısa bir form doldurursunuz.', 'Söylersiniz. Görev kendiliğinden yazılır.'],
      ['Kapatmak', 'Tamamlandı diye işaretlersiniz.', 'Nasıl geçtiğini anlatırsınız; sonuç ve sıradaki adım kaydedilir.'],
      ['Telegram’da', 'Düğmelerle yanıtlarsınız.', 'Bir insana yazar ya da konuşur gibi anlatırsınız.'],
    ],
    write: 'Açmamız için bize yazın', small: 'Henüz internetten satın alınamıyor. Fiyatlara KDV dahil değildir.', about: 'Fiyat hakkında', end: 'Ücretsiz kısımla başlayın',
  },

  faq: {
    h1: 'Aklınıza takılanı sorun', lead: 'Çatılarda soru soranlar var bile. Bir soruya dokunun ya da kendinizinkini yazın.', label: 'Sorunuz', placeholder: 'Fiyatı ne kadar?', ask: 'Sor',
    all: 'Bütün yanıtlar', missing: 'Sorunuz burada yok mu? <a contact>Bize yazın</a>, bir insan yanıtlasın.', none: 'Bunu henüz yazmadık', noneText: '<a contact>Bize sorun</a>, bir insan yanıtlasın.',
    topics: { start: 'Başlarken', price: 'Fiyat', day: 'Günlük iş', data: 'Verileriniz' },
    items: {
      free: { k: 'fiyat kadar para ücret ödeme maliyet pahalı', q: 'Gerçekten sonsuza kadar ücretsiz mi?', a: 'Evet. Görevler, randevular, bildirimler, uygulamalar, portföy ve ofis bazında takip süresiz olarak ücretsiz. Yalnızca yapay zekâ için, o da kullanan kişi başına ödersiniz.' },
      ai: { k: 'yapay zeka dikte özellik 20 euro dahil', q: 'Yapay zekâ kısmında neler var?', a: `Görevi sesle vermek, nasıl geçtiğini anlatarak kapatmak ve botla kendi cümlelerinizle konuşmak. Kişi başı ayda ${P}, KDV hariç. Herkesin her ay ilk 10 kullanımı ücretsizdir. Onsuz da görevler kısa bir formla yazılır, gerisi aynı çalışır.` },
      buy: { k: 'satın almak abonelik etkinleştirmek açmak', q: 'Yapay zekâyı nasıl açarım?', a: 'Bize yazın, birlikte ayarlayalım. Henüz internetten satın alınamıyor.' },
      start: { k: 'kayıt üye hesap giriş demo denemek erişim', q: 'Nasıl başlarım?', a: 'Ofisinizin adı ve e-postanızla erişim isteyin. İsteğinizi inceleriz, yönetici olarak girmeniz için size bir e-posta gelir. Ekibinizi oradan davet edersiniz.' },
      wrong: { k: 'hata yanlış düzeltmek', q: 'Beni yanlış anlarsa ne olur?', a: 'Göndermeden önce görevi kişi, tarih ve yer bilgisiyle görür, gerekeni düzeltirsiniz. Eksik bir şey varsa sorar. Siz onaylamadan kimseye bir şey gitmez.' },
      install: { k: 'indirmek yüklemek kurulum telegram program', q: 'Danışmanlarım bir şey kurmak zorunda mı?', a: 'Hayır. Uygulamayı ya da web’i kullanabilir, isterlerse görevlerini Telegram’dan alıp kapatabilirler.' },
      phones: { k: 'ios apple telefon cep tablet ipad bilgisayar', q: 'iPhone ve Android’de çalışıyor mu?', a: 'Evet, web’de de. Android uygulaması bu siteden indirilebilir. iPhone uygulaması test aşamasında: erişim verdiğimizde sizi davet ederiz.' },
      whatsapp: { k: 'whatsapp mesaj', q: 'Peki WhatsApp?', a: 'Üzerinde çalışıyoruz. Bugün bildirimler telefona, Telegram’a ve e-postaya geliyor.' },
      crm: { k: 'hubspot arveya fizbot salesforce excel entegrasyon yazılım', q: 'CRM’imin yerini alır mı?', a: 'Hayır. Taskato ekibin işini dağıtır ve takip eder. Başka programlardaki görevleri CSV dosyasıyla ya da API ile aktarabilirsiniz.' },
      who: { k: 'gizlilik yetki patron izin güvenlik', q: 'Görevlerimi kimler görür?', a: 'Siz, görevi veren kişi ve organizasyon şemasında üstünüzdeki yöneticiler. Yönetici kendi ofislerini, danışman ise yalnızca kendi görevlerini ve paylaştığı randevuları görür.' },
      voice: { k: 'ses kaydı saklamak silmek dinlemek gizlilik', q: 'Ses kayıtlarına ne olur?', a: 'Ses 30 gün sonra kendiliğinden silinir. Yazıya dökülür ve görevi hazırlayan dil modeline yalnızca metin gider; ses o modele hiç ulaşmaz.' },
      langs: { k: 'dil türkçe ispanyolca ingilizce italyanca', q: 'Hangi dillerde kullanılıyor?', a: 'Uygulama ve sesli görev İspanyolca, İngilizce ve İtalyanca; herkes kendi dilini seçer. Türkçe henüz yok. Ofisiniz için gerekiyorsa bize yazın.' },
      us: { k: 'şirket iletişim destek dokuz telefon', q: 'Arkasında kim var?', a: 'DOKUZ AI FZCO. gert@dokuz.ai adresine yazın, bir insan yanıtlasın.' },
    },
  },

  security: {
    h1: 'Herkes kendi işini görür', lead: 'Müşterilerinizin adı, telefonu ve adresi hassas bilgidir. Veritabanı her kişiye yalnızca kendisini ilgilendireni verir.', as: 'Şehre kimin gözüyle bakalım',
    roles: [['Danışman', 'Cem kendi görevlerini ve paylaştığı randevuları görür. Başkasınınkini görmez.'], ['Yönetici', 'Murat kendi ofisindekileri görür. Başka ofiste olanı görmez.'], ['Yönetim', 'Zeynep ağdaki bütün ofisleri görür.']],
    tasks: ['Çatı katını göster', 'Anahtarı al', 'Dükkânın fotoğrafları', 'Mal sahibini ara', 'Sözleşmeyi hazırla', 'Tapu kaydı', 'İlanı yayınla', 'İmza günü', 'İlk yer gösterme'],
    audio: { h2: 'Ses 30 gün sonra silinir', lead: 'Kimse istemeden, kendiliğinden. Yazıya dökülmüş hâli görevde kalır.', label: 'Ses kaydı 30 günde silinir, metin kalır.', days: ['Bugün', '15. gün', '30. gün'] },
    way: {
      h2: 'Bir ses kaydının yolculuğu', lead: 'Kimse sesle görev vermez ya da botla konuşmazsa hiçbir model devreye girmez.',
      items: [
        ['Sesiniz', 'Telefonunuzdan ABD’deki bir yazıya dökme hizmetine gider.'],
        ['Yalnızca metin', 'Bir dil modeli okur: ofisinizin seçimine göre Anthropic’in Claude’u ya da Google’ın Gemini’ı. O da ABD’de. Ses oraya hiç ulaşmaz.'],
        ['Onayınız', 'Göreve bakarsınız. Siz onaylamadan kimse bir şey almaz.'],
        ['Frankfurt', 'Veritabanı, giriş sistemi ve dosyalar Avrupa’da.'],
      ],
    },
    also: { h2: 'Ayrıca', items: [['Her şeyin kaydı var', 'Her görevi kim, saat kaçta oluşturdu, değiştirdi, kabul etti ya da kapattı.'], ['Şifre yok', 'İş e-postanıza gelen kodla girersiniz; o da ancak ofisiniz sizi davet ettiyse.']] },
    lack: { h2: 'Henüz sahip olmadıklarımız', items: [['Sertifikalar', 'Bugün ne ISO 27001 ne de SOC 2 belgemiz var.'], ['Kesinleşmiş hukuki metinler', 'Hukuki inceleme bekleyen taslaklar. DOKUZ AI FZCO bir Birleşik Arap Emirlikleri şirketi; bu konu da inceleniyor.']] },
    more: 'Hizmet sağlayıcıların listesi ve saklama süreleri <a app>uygulama gizliliği sayfasında</a>. Ofisinizin başka bir şeye ihtiyacı varsa <a contact>bize sorun</a>.',
  },

  about: {
    h1: 'Ofiste işler konuşarak dağıtılır', lead: 'Taskato buradan doğdu: araç alışkanlığa uymalı, alışkanlık araca değil.',
    heard: ['“Bağdat Caddesi’nin anahtarı kimde?”', '“Ayşe, Kemal Bey’i sen arar mısın?”', '“Yarın biri şu fotoğrafları çeksin”', '“Tapu kaydını istedik mi?”'],
    big: ['Bir yer gösterme, bir anahtar, bir <strong>tapu kaydı</strong>. Emlak ofisinde neredeyse her şey <strong>ayaküstü</strong>, başka bir işe giderken istenir. Ayaküstü istenen de <strong>unutulur</strong>.', 'Taskato bu yüzden dinler, yazar, doğru kişiye verir ve <strong>iş bitene kadar peşini bırakmaz</strong>.'],
    whom: ['Kimin için', 'İspanya, İtalya, Türkiye, Latin Amerika ve ötesinde, birden çok ofisi olan ve ekibi bilgisayar başında pek oturmayan emlak ofisleri için.'],
    we: ['Biz kimiz', 'DOKUZ AI FZCO, Dubai’deki (Birleşik Arap Emirlikleri) IFZA serbest bölgesinde kayıtlı bir şirket. Yapay zekâ ile yazılım geliştiriyoruz.', 'Şirket bilgileri <a notice>künyede</a>.'],
    end: ['Size bir insan yazacak', 'Emlak ofislerine erişimi tek tek veriyoruz. Erişim isteyin ya da nasıl çalıştığınızı anlatın.'],
  },

  contact: {
    h1: 'Bize bir görev verin', lead: 'Ofisinizin nasıl çalıştığını anlatın, Taskato’yu sizinkine benzeyen bir ekiple gösterelim.', direct: 'Kararınızı verdiniz mi? <a access>Ücretsiz erişim isteyin</a>', card: 'Bizim sıradaki görevimiz',
    live: { answer: 'Size yanıt ver', answerTo: 'Yanıt bekleyen: {name}', from: ', {company}', team: '{n} kişi', crm: 'kullandıkları CRM: {crm}', soon: 'Bir iki iş günü içinde', quote: '“{text}”' },
  },
  form: {
    name: 'Ad soyad', email: 'E-posta', company: 'Emlak ofisi', country: 'Ülke', choose: 'Seçin…', team: 'Ekipteki kişi sayısı', levels: 'Yönetim kademesi', crm: 'Kullandığınız CRM', crmHint: 'örn. HubSpot, Salesforce…', channel: 'Tercih ettiğiniz kanal', more: 'Daha fazla ayrıntı ekleyin (isteğe bağlı)', message: 'Bilmemiz gereken başka bir şey var mı?',
    waitlist: 'Taskato’dan e-postayla haber almak istiyorum. Zorunlu değil, istediğim zaman çıkabilirim.',
    privacy: '<a privacy>Gizlilik politikasını</a> okudum; DOKUZ AI FZCO’nun bu isteği yanıtlamak için verilerimi işlemesini kabul ediyorum.',
    send: 'Mesajı gönder', mail: 'E-posta mı tercih edersiniz? <a mail>gert@dokuz.ai adresine yazın</a>.',
    live: {
      sending: 'Gönderiliyor…', rate: 'Art arda birkaç mesaj gönderdiniz. Birkaç dakika bekleyin ya da bize e-postayla yazın.', send: 'Mesajınızı şu anda gönderemedik. Birkaç dakika sonra yeniden deneyin ya da bize e-postayla yazın.', invalid: 'İşaretli alanları kontrol edin.', net: 'Bağlantı yok. İnternetinizi kontrol edip yeniden deneyin.',
    },
  },
  thanks: { title: 'Mesajınız bizde', lead: 'Size e-postayla bir onay gönderdik. Bir iki iş günü içinde yanıtlayacağız.', pin: 'Mesajınız', back: 'Ana sayfaya dön' },
  error: { title: 'Mesajınız gönderilemedi', lead: 'Ad, e-posta, ülke ya da gizlilik kutusu eksik olabilir. Art arda birkaç kez gönderince de olur.', back: 'Forma dön', write: 'gert@dokuz.ai adresine yazın' },
  notfound: { title: 'Bu adreste kimse oturmuyor', lead: 'Bağlantı yanlış olabilir ya da sayfa taşınmıştır.', pin: 'Burada da yok', back: 'Ana sayfaya dön', ask: 'Soru sorun' },

  help: {
    h1: 'Yardım lazım mı?', lead: 'Başlamak için gerekenler. Uygulama henüz Türkçe değil; ekranlardaki adları İngilizce yazdık. Bir şey çalışmazsa <a mail>bize yazın</a>.', label: 'Yardım konuları',
    topics: [
      { id: 'giris', short: 'Giriş', title: 'Giriş', text: ['Ofisinizden bir davet almanız gerekir. İş e-postanızı uygulamaya ya da <a login>web’e</a> yazın: size <strong>6 haneli bir kod</strong> ve bir bağlantı içeren e-posta gelir. Kod bir saat geçerlidir.', 'Gelmedi mi? İstenmeyen posta klasörüne bakın ve davet edildiğiniz adresi yazdığınızdan emin olun. Yine gelmezse yöneticinizden sizi yeniden davet etmesini isteyin.', 'Ofisiniz henüz Taskato kullanmıyor mu? <a access>Erişim isteyin</a>.'] },
      { id: 'kurulum', short: 'Uygulamayı kurun', title: 'Uygulamayı kurun', text: ['<strong>Android:</strong> <a android>uygulamayı indirin</a> ve açın. Telefonunuz tarayıcıdan kurulum için izin ister.', '<strong>iPhone:</strong> uygulama test aşamasında. <a iphone>Bize yazın</a>, daveti gönderelim.'] },
      { id: 'demo', short: 'Hesapsız deneyin', title: 'Hesapsız deneyin', text: ['Uygulamanın ilk ekranında <strong>“Try the demo”</strong> düğmesine dokunun ve örnek bir kişi seçin. Veriler uydurmadır, telefonunuzdan hiçbir şey çıkmaz.'] },
      { id: 'sesle-gorev', short: 'Sesle görev verin', title: 'Sesle görev verin', text: ['Bir ekibi yönetiyorsanız <strong>“Dictate a task”</strong> düğmesine dokunun; kim, ne, ne zaman söyleyin, karta bakın ve <strong>“Confirm and send”</strong> düğmesine dokunun. Şimdilik İngilizce, İspanyolca ya da İtalyanca konuşmanız gerekir. Siz onaylamadan hiçbir şey gönderilmez.'] },
      { id: 'bildirimler', short: 'Bildirimler', title: 'Bildirimler', text: ['Uygulama kuruluysa ve izin verdiyseniz telefonunuza gelir. <strong>Settings</strong> bölümünde Telegram’ı bağlayabilir, e-postayla da isteyip istemediğinizi seçebilirsiniz.'] },
      { id: 'hesap', short: 'Hesabınızı silin', title: 'Hesabınızı silin', text: ['Uygulamada <strong>Settings</strong> bölümünü açın ve <strong>Delete my account</strong> seçeneğine dokunun. <a remove>Nelerin silindiği ve nelerin kaldığı</a> burada.'] },
    ],
    spokenLabel: 'Örnek: Ayşe yarın saat on birde Bağdat Caddesi 14’teki çatı katını göstersin',
    spoken: '“<b>Ayşe<small>kim</small></b> <b>yarın saat on birde<small>ne zaman</small></b> <b>Bağdat Caddesi 14’teki çatı katını<small>nerede</small></b> <b>göstersin<small>ne</small></b>”',
    still: 'Hâlâ olmadı mı?', write: '<a mail>gert@dokuz.ai</a> adresine yazın. İş günlerinde yanıtlıyoruz.', app: 'Uygulama gizliliği',
  },

  cookies: {
    text: 'Siteyi kaç kişinin ziyaret ettiğini ve hangi sayfaların ilgi gördüğünü bilmek için analiz çerezleri (Google Analytics) kullanıyoruz. Yalnızca kabul ederseniz çalışırlar. Ayrıntılar <a cookies>çerez politikasında</a>.',
    technical: '<strong>Teknik</strong> (her zaman açık): çerez tercihinizi hatırlar.', analytics: '<strong>Analiz</strong>: Google Analytics 4, anonim ve toplu kullanım istatistikleri.',
    reject: 'Reddet', set: 'Ayarla', save: 'Tercihi kaydet', accept: 'Kabul et',
  },
  draft: '<strong>TASLAK: hukuki inceleme bekleyen şablon.</strong> Bu metin bir başlangıç modelidir; hukuki görüş ya da bağlayıcı belge değildir. Köşeli parantezli alanlar <code>[TAMAMLANACAK: …]</code> doldurulmalı ve hizmet yayına alınmadan önce metnin tamamı bir avukat tarafından incelenmelidir. Sürümler arasında fark varsa İspanyolca metin esas alınır.',
};
