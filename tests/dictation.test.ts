import { test } from 'node:test';
import assert from 'node:assert/strict';
import { read, TEAMS } from '../src/lib/dictation.ts';
import { es } from '../src/i18n/es.ts';
import { ar } from '../src/i18n/ar.ts';
import { en } from '../src/i18n/en.ts';
import { it } from '../src/i18n/it.ts';
import { tr } from '../src/i18n/tr.ts';
import { ru } from '../src/i18n/ru.ts';
import { el } from '../src/i18n/el.ts';
import { sq } from '../src/i18n/sq.ts';

const monday = new Date(2027, 0, 4, 9, 0);
const is = (lang: 'es' | 'en' | 'it' | 'tr' | 'ar' | 'ru' | 'el' | 'sq', text: string, want: Partial<ReturnType<typeof read>>) => {
  const r = read(text, lang, monday);
  assert.deepEqual(Object.fromEntries(Object.keys(want).map((k) => [k, r[k as keyof typeof r]])), want, text);
};

test('the examples on the home page', () => {
  const [visit, call, photos] = es.home.say.examples.map((e) => e[1]);
  is('es', visit, { who: 'Carlos Ruiz', task: 'Enseñar el ático de Triana 14 a la familia Ortega', place: 'Triana 14, ático', when: 'Mañana, 11:00' });
  is('es', call, { who: 'Guadalupe Martínez', task: 'Llamar al señor Pérez', when: 'Hoy, 17:00', place: '' });
  is('es', photos, { who: 'Lucía Fernández', task: 'Hacer las fotos del local de Vegueta', when: 'Viernes 8' });
});
test('the examples in English', () => {
  const [visit, call, photos] = en.home.say.examples.map((e) => e[1]);
  is('en', visit, { who: 'Charlie Reed', task: 'Show the penthouse at 14 Mill Lane to the Taylor family', place: '14 Mill Lane, penthouse', when: 'Tomorrow, 11:00' });
  is('en', call, { who: 'Josephine Martin', task: 'Call Mr Perry', when: 'Today, 17:00', place: '' });
  is('en', photos, { who: 'Lucy Foster', task: 'Take the photos of the shop on Station Road', place: 'Station Road, shop', when: 'Friday 8' });
});
test('the examples in Italian', () => {
  const [visit, call, photos] = it.home.say.examples.map((e) => e[1]);
  is('it', visit, { who: 'Carlo Ruggeri', task: 'Mostrare l’attico di via Margutta 14 alla famiglia Conti', place: 'Via Margutta 14, attico', when: 'Domani, 11:00' });
  is('it', call, { who: 'Giuseppina Martini', task: 'Chiamare il signor Pavesi', when: 'Oggi, 17:00', place: '' });
  is('it', photos, { who: 'Lucia Ferrari', task: 'Fare le foto del negozio di via Garibaldi', place: 'Via Garibaldi, negozio', when: 'Venerdì 8' });
});
test('the examples in Turkish', () => {
  const [visit, call, photos] = tr.home.say.examples.map((e) => e[1]);
  is('tr', visit, { who: 'Cem Aydın', task: 'Bağdat Caddesi 14’teki çatı katını Demir ailesine göster', place: 'Bağdat Caddesi 14, çatı katı', when: 'Yarın, 11:00' });
  is('tr', call, { who: 'Ayşegül Şahin', task: 'Kemal Bey’i ara', when: 'Bugün, 17:00', place: '' });
  is('tr', photos, { who: 'Leyla Arslan', task: 'Moda’daki dükkânın fotoğraflarını çek', place: 'Moda, dükkân', when: '8 Cuma' });
});
test('the examples in Arabic', () => {
  const [visit, call, photos] = ar.home.say.examples.map((e) => e[1]);
  is('ar', visit, { who: 'عمر حداد', task: 'عرض البنتهاوس في شارع الوصل 14 على عائلة الشامسي', place: 'شارع الوصل 14، بنتهاوس', when: 'غدًا، 11:00' });
  is('ar', call, { who: 'فاطمة الزرعوني', task: 'الاتصال بالسيد كمال', when: 'اليوم، 17:00', place: '' });
  is('ar', photos, { who: 'ليلى حسن', task: 'تصوير المحل في جميرا', place: 'جميرا، محل', when: 'الجمعة 8' });
});
test('other ways to say it in Arabic', () => {
  is('ar', 'يا سامي اعرض الشقة في دبي مارينا للسيدة نورة المري بعد غد الساعة ٩ والنصف صباحًا', { who: 'سامي نصار', task: 'عرض الشقة في دبي مارينا على السيدة نورة المري', when: 'الأربعاء 6، 9:30' });
  is('ar', 'عمر، اتصل بكمال يوم الأربعاء الساعة 4 إلا ربعًا', { task: 'الاتصال بكمال', when: 'الأربعاء 6، 15:45' });
  is('ar', 'ليلى تتصل بالسيد راشد اليوم الساعة الخامسة', { who: 'ليلى حسن', task: 'الاتصال بالسيد راشد', when: 'اليوم، 17:00' });
  is('ar', 'سامي، خذ المفاتيح إلى كاتب العدل', { who: 'سامي نصار', task: 'خذ المفاتيح إلى كاتب العدل', when: '' });
  is('ar', 'على أحدكم تصوير المحل', { who: '', when: '', place: '', task: 'التقاط الصور' });
});
test('the examples in Greek', () => {
  const [visit, call, photos] = el.home.say.examples.map((e) => e[1]);
  is('el', visit, { who: 'Νίκος Ρήγας', task: 'Υπόδειξη του ρετιρέ στην Ερμού 14 στην οικογένεια Παππά', place: 'Ερμού 14, ρετιρέ', when: 'Αύριο, 11:00' });
  is('el', call, { who: 'Κατερίνα Σταύρου', task: 'Τηλέφωνο στον κύριο Λεβέντη', when: 'Σήμερα, 17:00', place: '' });
  is('el', photos, { who: 'Ελένη Φωτίου', task: 'Φωτογράφιση του καταστήματος στη Σταδίου', place: 'Σταδίου, κατάστημα', when: 'Παρασκευή 8' });
});
test('everyday sentences in Greek', () => {
  is('el', 'Πες στον Ανδρέα να δείξει το διαμέρισμα στην οδό Πατησίων 5 στη Μαρία μεθαύριο στις δέκα παρά τέταρτο το πρωί', { who: 'Ανδρέας Μελάς', task: 'Υπόδειξη του διαμερίσματος στην οδό Πατησίων 5 στη Μαρία', when: 'Τετάρτη 6, 9:45' });
  is('el', 'Κατερίνα, κάλεσε τον Γιώργο την Τετάρτη στις 16:15', { who: 'Κατερίνα Σταύρου', task: 'Τηλέφωνο στον Γιώργο', when: 'Τετάρτη 6, 16:15' });
  is('el', 'Νίκο, δείξε το σπίτι στη Γλυφάδα στην κυρία Αλεξίου σήμερα στις επτά και μισή το βράδυ', { place: 'Γλυφάδα, σπίτι', task: 'Υπόδειξη του σπιτιού στη Γλυφάδα στην κυρία Αλεξίου', when: 'Σήμερα, 19:30' });
  is('el', 'Ανδρέα, ζήτα το κτηματολογικό φύλλο αύριο', { task: 'Κτηματολογικό φύλλο', when: 'Αύριο' });
  is('el', 'Ελένη, πήγαινε τα κλειδιά στον συμβολαιογράφο', { who: 'Ελένη Φωτίου', task: 'Πήγαινε τα κλειδιά στον συμβολαιογράφο', when: '', client: '' });
});
test('the examples in Albanian', () => {
  const [visit, call, photos] = sq.home.say.examples.map((e) => e[1]);
  is('sq', visit, { who: 'Gent Hoxha', task: 'Tregoji familjes Prifti atikun në Rrugën e Ullinjve 14', place: 'Rruga e Ullinjve 14, atik', when: 'Nesër, 11:00' });
  is('sq', call, { who: 'Valbona Shehu', task: 'Telefonoji zotit Marku', when: 'Sot, 17:00', place: '' });
  is('sq', photos, { who: 'Elira Dushku', task: 'Fotografo dyqanin te Sheshi i Flamurit', place: 'Sheshi i Flamurit, dyqan', when: 'E premte 8' });
});
test('everyday sentences in Albanian', () => {
  is('sq', 'Thuaji Dritanit të tregojë apartamentin në Rrugën e Durrësit 5 pasnesër në orën dhjetë pa një çerek të mëngjesit', { who: 'Dritan Leka', task: 'Trego apartamentin në Rrugën e Durrësit 5', place: 'Rruga e Durrësit 5, apartament', when: 'E mërkurë 6, 9:45' });
  is('sq', 'Valbona, telefonoji Arbenit të mërkurën në 16:15', { who: 'Valbona Shehu', task: 'Telefonoji Arbenit', when: 'E mërkurë 6, 16:15' });
  is('sq', 'Genti, vizitë në një shtëpi në Vlorë sot në orën shtatë e gjysmë të mbrëmjes', { place: 'Vlorë, shtëpi', when: 'Sot, 19:30' });
  is('sq', 'Dritan, kërko certifikatën e pronësisë nesër', { who: 'Dritan Leka', task: 'Kërko certifikatën e pronësisë', when: 'Nesër' });
  is('sq', 'Elira, çoji çelësat te noteri', { who: 'Elira Dushku', task: 'Çoji çelësat te noteri', when: '', client: '' });
});
test('the examples in Russian', () => {
  const [visit, call, photos] = ru.home.say.examples.map((e) => e[1]);
  is('ru', visit, { who: 'Кирилл Рябов', task: 'Показать семье Беловых пентхаус на Арбате, 14', place: 'На Арбате, 14, пентхаус', when: 'Завтра, 11:00' });
  is('ru', call, { who: 'Екатерина Соколова', task: 'Позвонить господину Лебедеву', when: 'Сегодня, 17:00', place: '' });
  is('ru', photos, { who: 'Алина Фомина', task: 'Сфотографировать магазин на Пятницкой', place: 'На Пятницкой, магазин', when: 'Пятница 8' });
});
test('other ways to say it in Russian', () => {
  is('ru', 'Скажи Андрею, чтобы показал квартиру на Большой Полянке, 5 Анне Петровой послезавтра в половине десятого утра', { who: 'Андрей Мельников', task: 'Показать Анне Петровой квартиру на Большой Полянке, 5', when: 'Среда 6, 9:30' });
  is('ru', 'Катюша, набери Сергею в среду в 16:15', { who: 'Екатерина Соколова', task: 'Позвонить Сергею', when: 'Среда 6, 16:15' });
  is('ru', 'Кирилл, показ дома в Химках с госпожой Орловой сегодня в семь вечера', { place: 'В Химках, дом', when: 'Сегодня, 19:00' });
  is('ru', 'Андрей, закажи выписку из ЕГРН к без четверти пять', { task: 'Заказать выписку из ЕГРН', when: 'Сегодня, 16:45' });
  is('ru', 'Алина, отвези ключи нотариусу', { who: 'Алина Фомина', task: 'Отвези ключи нотариусу', when: '' });
  is('ru', 'Пусть Кирилл купит кофе', { who: 'Кирилл Рябов', task: 'Купит кофе', client: '' });
  is('ru', 'Кто-нибудь, сфотографируйте магазин', { who: '', when: '', place: '', task: 'Сделать фото' });
});
test('hours said in different ways', () => {
  is('es', 'Lupita, llama al señor Pérez hoy a las 5 y media', { when: 'Hoy, 17:30' });
  is('en', 'Andy, call Mr Perry at half past nine', { who: 'Andrew Miller', when: 'Today, 9:30' });
  is('en', 'Lucy, visit the flat at 14 Mill Lane tomorrow', { when: 'Tomorrow', place: '14 Mill Lane, flat' });
  is('en', 'Charlie, show the house in Oxford on Friday at 10 am to Anna Bell', { when: 'Friday 8, 10:00', task: 'Show the house in Oxford to Anna Bell' });
  is('it', 'Andrea, telefona alla signora Riva dopodomani alle 9 e un quarto', { who: 'Andrea Moretti', task: 'Chiamare la signora Riva', when: 'Mercoledì 6, 9:15' });
  is('it', 'Di\' a Carlo di mostrare la casa di Monza a Paolo Neri alle 16:30', { task: 'Mostrare la casa di Monza a Paolo Neri', when: 'Oggi, 16:30' });
});
test('other ways to say it in Turkish', () => {
  is('tr', "Emre'ye söyle, öbür gün sabah 9'da Selin Hanım'a Nişantaşı'ndaki daireyi göstersin", { who: 'Emre Yıldız', when: '6 Çarşamba, 9:00' });
  is('tr', "Leyla, Beşiktaş'taki dairenin fotoğraflarını pazartesi çek", { task: 'Beşiktaş’taki dairenin fotoğraflarını çek', when: '11 Pazartesi', place: 'Beşiktaş, daire' });
  is('tr', 'Cem Ali Öz’ü akşam yedi buçukta arasın', { who: 'Cem Aydın', task: 'Ali Öz’ü ara', when: 'Bugün, 19:30' });
  is('tr', 'Emre, saat 16:30’da Bağdat Caddesi 14’teki evi Deniz Hanım’a göster', { task: 'Bağdat Caddesi 14’teki evi Deniz Hanım’a göster', when: 'Bugün, 16:30' });
  is('tr', 'Ayşe imzayı al', { who: 'Ayşegül Şahin', task: 'İmzayı al', when: '' });
  is('tr', 'Biri dükkânın fotoğraflarını çeksin', { who: '', when: '', place: '' });
});
test('missing data stays empty', () => {
  is('es', 'Hay que hacer las fotos del local de Vegueta el viernes', { who: '', task: 'Hacer las fotos del local de Vegueta', when: 'Viernes 8' });
  is('en', 'Someone has to take the photos of the shop', { who: '', when: '', place: '' });
});
test('free text is kept as the title', () => {
  is('es', 'Lucía, lleva las llaves a la notaría', { task: 'Lleva las llaves a la notaría' });
  is('es', 'Que Andrés compre café', { task: 'Compre café' });
  is('en', 'Ask Lucy to take the keys to the solicitor', { task: 'Take the keys to the solicitor' });
  is('it', 'Lucia, porta le chiavi dal notaio', { task: 'Porta le chiavi dal notaio' });
});
test('every language has a team of four', () => { for (const t of Object.values(TEAMS)) assert.equal(t.length, 4); });
