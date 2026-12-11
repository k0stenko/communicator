// Мови. Порядок у масивах фраз і слів: [uk, ru, en, it, pl]
const LANGS = {
  uk: { name: 'Українська', short: 'UK', bcp: 'uk-UA' },
  ru: { name: 'Русский',    short: 'RU', bcp: 'ru-RU' },
  en: { name: 'English',    short: 'EN', bcp: 'en-US' },
  it: { name: 'Italiano',   short: 'IT', bcp: 'it-IT' },
  pl: { name: 'Polski',     short: 'PL', bcp: 'pl-PL' },
};
const ORDER = ['uk', 'ru', 'en', 'it', 'pl'];

// Перетворює [uk, ru, en, it, pl] на {uk, ru, en, it, pl}
const toItem = (row) => Object.fromEntries(ORDER.map((l, i) => [l, row[i]]));

// Тексти інтерфейсу
const UI = {
  uk: { placeholder: 'Торкніться слова або фрази…', back: 'Стерти слово', clearAll: 'Очистити все', send: 'OK', speak: 'Сказати', show: 'Показати', rotate: 'Перевернути', close: 'Закрити',
    tPhrases: 'Фрази', tWords: 'Слова', tYesNo: 'Так/Ні', tListen: 'Слухати', tSettings: 'Налашт.',
    listenHint: 'Тут з\'явиться те, що вам кажуть.', mic: 'Слухати', stop: 'Стоп', clear: 'Очистити',
    writeHere: 'Напишіть тут…', micDenied: 'Мікрофон заблоковано. Натисніть 🔒 біля адреси → Дозволи → Мікрофон → Дозволити, потім знову «Слухати».', partnerLang: 'Мова співрозмовника:',
    noSR: 'Розпізнавання мовлення недоступне в цьому браузері. Відкрийте в Chrome. Поки можна писати в поле нижче.',
    noHttps: 'Мікрофон працює лише через HTTPS. Поки можна писати в поле нижче.', micErr: 'Помилка мікрофона: ',
    meLang: 'Моя мова (кнопки і фрази)', outLang: 'Мова співрозмовника',
    outHint: 'Нею телефон говорить, показує великий текст і слухає.', size: 'Розмір тексту', rate: 'Швидкість голосу',
    test: 'Перевірити голос', voices: 'Голоси: ', noVoice: '⚠️ Немає голосу для цієї мови. Android: Налаштування → Синтез мовлення → Google → встановити мову.' },
  ru: { placeholder: 'Нажмите на слово или фразу…', back: 'Стереть слово', clearAll: 'Очистить всё', send: 'OK', speak: 'Сказать', show: 'Показать', rotate: 'Перевернуть', close: 'Закрыть',
    tPhrases: 'Фразы', tWords: 'Слова', tYesNo: 'Да/Нет', tListen: 'Слушать', tSettings: 'Настр.',
    listenHint: 'Здесь появится то, что вам говорят.', mic: 'Слушать', stop: 'Стоп', clear: 'Очистить',
    writeHere: 'Напишите здесь…', micDenied: 'Микрофон заблокирован. Нажмите 🔒 возле адреса → Разрешения → Микрофон → Разрешить, затем снова «Слушать».', partnerLang: 'Язык собеседника:',
    noSR: 'Распознавание речи недоступно в этом браузере. Откройте в Chrome. Пока можно писать в поле ниже.',
    noHttps: 'Микрофон работает только через HTTPS. Пока можно писать в поле ниже.', micErr: 'Ошибка микрофона: ',
    meLang: 'Мой язык (кнопки и фразы)', outLang: 'Язык собеседника',
    outHint: 'На нём телефон говорит, показывает крупный текст и слушает.', size: 'Размер текста', rate: 'Скорость голоса',
    test: 'Проверить голос', voices: 'Голоса: ', noVoice: '⚠️ Нет голоса для этого языка. Android: Настройки → Синтез речи → Google → установить язык.' },
  en: { placeholder: 'Tap a word or phrase…', back: 'Delete word', clearAll: 'Clear all', send: 'OK', speak: 'Speak', show: 'Show', rotate: 'Flip', close: 'Close',
    tPhrases: 'Phrases', tWords: 'Words', tYesNo: 'Yes/No', tListen: 'Listen', tSettings: 'Settings',
    listenHint: 'What people say to you will appear here.', mic: 'Listen', stop: 'Stop', clear: 'Clear',
    writeHere: 'Type here…', micDenied: 'Microphone is blocked. Tap 🔒 next to the address → Permissions → Microphone → Allow, then tap Listen again.', partnerLang: 'Partner language:',
    noSR: 'Speech recognition is not available in this browser. Open in Chrome. You can type below for now.',
    noHttps: 'The microphone only works over HTTPS. You can type below for now.', micErr: 'Microphone error: ',
    meLang: 'My language (buttons and phrases)', outLang: 'Partner language',
    outHint: 'The phone speaks, shows large text and listens in this language.', size: 'Text size', rate: 'Voice speed',
    test: 'Test voice', voices: 'Voices: ', noVoice: '⚠️ No voice for this language. Android: Settings → Text-to-speech → Google → install language.' },
  it: { placeholder: 'Tocca una parola o una frase…', back: 'Cancella parola', clearAll: 'Cancella tutto', send: 'OK', speak: 'Parla', show: 'Mostra', rotate: 'Capovolgi', close: 'Chiudi',
    tPhrases: 'Frasi', tWords: 'Parole', tYesNo: 'Sì/No', tListen: 'Ascolta', tSettings: 'Impost.',
    listenHint: 'Qui comparirà ciò che ti dicono.', mic: 'Ascolta', stop: 'Stop', clear: 'Cancella',
    writeHere: 'Scrivi qui…', micDenied: 'Microfono bloccato. Tocca 🔒 accanto all\'indirizzo → Autorizzazioni → Microfono → Consenti, poi di nuovo «Ascolta».', partnerLang: 'Lingua dell\'interlocutore:',
    noSR: 'Il riconoscimento vocale non è disponibile in questo browser. Apri in Chrome. Per ora puoi scrivere qui sotto.',
    noHttps: 'Il microfono funziona solo tramite HTTPS. Per ora puoi scrivere qui sotto.', micErr: 'Errore del microfono: ',
    meLang: 'La mia lingua (pulsanti e frasi)', outLang: 'Lingua dell\'interlocutore',
    outHint: 'In questa lingua il telefono parla, mostra il testo grande e ascolta.', size: 'Dimensione testo', rate: 'Velocità voce',
    test: 'Prova voce', voices: 'Voci: ', noVoice: '⚠️ Nessuna voce per questa lingua. Android: Impostazioni → Sintesi vocale → Google → installa lingua.' },
  pl: { placeholder: 'Dotknij słowa lub frazy…', back: 'Usuń słowo', clearAll: 'Wyczyść wszystko', send: 'OK', speak: 'Powiedz', show: 'Pokaż', rotate: 'Obróć', close: 'Zamknij',
    tPhrases: 'Frazy', tWords: 'Słowa', tYesNo: 'Tak/Nie', tListen: 'Słuchaj', tSettings: 'Ustaw.',
    listenHint: 'Tu pojawi się to, co ktoś do ciebie mówi.', mic: 'Słuchaj', stop: 'Stop', clear: 'Wyczyść',
    writeHere: 'Napisz tutaj…', micDenied: 'Mikrofon jest zablokowany. Dotknij 🔒 obok adresu → Uprawnienia → Mikrofon → Zezwól, potem znów «Słuchaj».', partnerLang: 'Język rozmówcy:',
    noSR: 'Rozpoznawanie mowy jest niedostępne w tej przeglądarce. Otwórz w Chrome. Na razie można pisać poniżej.',
    noHttps: 'Mikrofon działa tylko przez HTTPS. Na razie można pisać poniżej.', micErr: 'Błąd mikrofonu: ',
    meLang: 'Mój język (przyciski i frazy)', outLang: 'Język rozmówcy',
    outHint: 'W tym języku telefon mówi, pokazuje duży tekst i słucha.', size: 'Rozmiar tekstu', rate: 'Szybkość głosu',
    test: 'Sprawdź głos', voices: 'Głosy: ', noVoice: '⚠️ Brak głosu dla tego języka. Android: Ustawienia → Synteza mowy → Google → zainstaluj język.' },
};

const YES = ['Так', 'Да', 'Yes', 'Sì', 'Tak'];
const NO = ['Ні', 'Нет', 'No', 'No', 'Nie'];
const DUNNO = ['Не знаю', 'Не знаю', "I don't know", 'Non lo so', 'Nie wiem'];

// Готові фрази за темами
const PHRASES = [
  { id: 'main', icon: '⭐', title: ['Основне', 'Основное', 'Basics', 'Essenziale', 'Podstawowe'], items: [
    YES, NO, DUNNO,
    ['Дякую', 'Спасибо', 'Thank you', 'Grazie', 'Dziękuję'],
    ['Зачекайте, будь ласка', 'Подождите, пожалуйста', 'Please wait', 'Aspetti, per favore', 'Proszę poczekać'],
    ['Повторіть повільніше', 'Повторите медленнее', 'Please repeat slowly', 'Ripeta più lentamente, per favore', 'Proszę powtórzyć wolniej'],
    ['Я погано чую. Напишіть, будь ласка', 'Я плохо слышу. Напишите, пожалуйста', "I can't hear well. Please write it down", 'Sento male. Per favore, lo scriva', 'Słabo słyszę. Proszę napisać'],
    ['Я не можу говорити. Я спілкуюсь через цей телефон', 'Я не могу говорить. Я общаюсь через этот телефон', "I can't speak. I communicate with this phone", 'Non posso parlare. Comunico con questo telefono', 'Nie mogę mówić. Komunikuję się przez ten telefon'],
  ]},
  { id: 'feel', icon: '🩺', title: ['Самопочуття', 'Самочувствие', 'How I feel', 'Come mi sento', 'Samopoczucie'], items: [
    ['Мені боляче', 'Мне больно', 'I am in pain', 'Ho dolore', 'Boli mnie'],
    ['Мені погано', 'Мне плохо', 'I feel unwell', 'Mi sento male', 'Źle się czuję'],
    ['Мені краще', 'Мне лучше', 'I feel better', 'Mi sento meglio', 'Czuję się lepiej'],
    ['Паморочиться голова', 'Кружится голова', 'I feel dizzy', 'Mi gira la testa', 'Kręci mi się w głowie'],
    ['Мені важко дихати', 'Мне трудно дышать', 'I have trouble breathing', 'Faccio fatica a respirare', 'Trudno mi oddychać'],
    ['Мене нудить', 'Меня тошнит', 'I feel nauseous', 'Ho la nausea', 'Mam mdłości'],
    ['Мені холодно', 'Мне холодно', "I'm cold", 'Ho freddo', 'Jest mi zimno'],
    ['Мені жарко', 'Мне жарко', "I'm hot", 'Ho caldo', 'Jest mi gorąco'],
  ]},
  { id: 'need', icon: '🙋', title: ['Потреби', 'Нужды', 'Needs', 'Bisogni', 'Potrzeby'], items: [
    ['Хочу пити', 'Хочу пить', "I'm thirsty", 'Ho sete', 'Chce mi się pić'],
    ['Хочу їсти', 'Хочу есть', "I'm hungry", 'Ho fame', 'Chcę jeść'],
    ['Мені потрібно в туалет', 'Мне нужно в туалет', 'I need the toilet', 'Devo andare in bagno', 'Muszę do toalety'],
    ['Хочу спати', 'Хочу спать', 'I want to sleep', 'Voglio dormire', 'Chcę spać'],
    ['Мені треба відпочити', 'Мне нужно отдохнуть', 'I need to rest', 'Ho bisogno di riposare', 'Muszę odpocząć'],
    ['Хочу додому', 'Хочу домой', 'I want to go home', 'Voglio andare a casa', 'Chcę do domu'],
    ['Дайте мій телефон', 'Дайте мой телефон', 'Please give me my phone', 'Mi dia il mio telefono, per favore', 'Proszę podać mój telefon'],
    ['Дайте мої окуляри', 'Дайте мои очки', 'Please give me my glasses', 'Mi dia i miei occhiali, per favore', 'Proszę podać moje okulary'],
    ['Допоможіть, будь ласка', 'Помогите, пожалуйста', 'Please help me', 'Mi aiuti, per favore', 'Proszę mi pomóc'],
  ]},
  { id: 'doc', icon: '🏥', title: ['Лікар', 'Врач', 'Doctor', 'Medico', 'Lekarz'], items: [
    ['Покличте лікаря', 'Позовите врача', 'Please call a doctor', 'Chiami un medico, per favore', 'Proszę zawołać lekarza'],
    ['Покличте медсестру', 'Позовите медсестру', 'Please call a nurse', "Chiami un'infermiera, per favore", 'Proszę zawołać pielęgniarkę'],
    ['Коли прийде лікар?', 'Когда придёт врач?', 'When will the doctor come?', 'Quando viene il medico?', 'Kiedy przyjdzie lekarz?'],
    ['Які це ліки?', 'Какое это лекарство?', 'What medicine is this?', 'Che medicina è questa?', 'Jakie to leki?'],
    ['У мене алергія', 'У меня аллергия', 'I have an allergy', "Ho un'allergia", 'Mam alergię'],
    ['Поясніть простими словами', 'Объясните простыми словами', 'Please explain in simple words', 'Me lo spieghi con parole semplici', 'Proszę wyjaśnić prostymi słowami'],
    ['Коли я зможу піти додому?', 'Когда я смогу пойти домой?', 'When can I go home?', 'Quando posso tornare a casa?', 'Kiedy mogę wrócić do domu?'],
  ]},
  { id: 'family', icon: '👨‍👩‍👧', title: ["Сім'я", 'Семья', 'Family', 'Famiglia', 'Rodzina'], items: [
    ['Я тебе люблю', 'Я тебя люблю', 'I love you', 'Ti voglio bene', 'Kocham cię'],
    ['Я сумую за вами', 'Я скучаю по вам', 'I miss you', 'Mi mancate', 'Tęsknię za wami'],
    ['Зателефонуйте моїй родині', 'Позвоните моей семье', 'Please call my family', 'Chiami la mia famiglia, per favore', 'Proszę zadzwonić do mojej rodziny'],
    ['Хочу побачити дітей', 'Хочу увидеть детей', 'I want to see my children', 'Voglio vedere i miei figli', 'Chcę zobaczyć dzieci'],
    ['Як справи вдома?', 'Как дела дома?', 'How are things at home?', 'Come va a casa?', 'Jak tam w domu?'],
    ['Як діти?', 'Как дети?', 'How are the children?', 'Come stanno i bambini?', 'Jak dzieci?'],
    ['Як онуки?', 'Как внуки?', 'How are the grandchildren?', 'Come stanno i nipoti?', 'Jak wnuki?'],
    ['Не хвилюйтесь за мене', 'Не волнуйтесь за меня', "Don't worry about me", 'Non preoccupatevi per me', 'Nie martwcie się o mnie'],
    ['Подзвони мені', 'Позвони мне', 'Call me', 'Chiamami', 'Zadzwoń do mnie'],
  ]},
  { id: 'visit', icon: '🚪', title: ['Відвідування', 'Посещение', 'Visit', 'Visita', 'Odwiedziny'], items: [
    ['Дякую, що прийшли', 'Спасибо, что пришли', 'Thank you for coming', 'Grazie di essere venuti', 'Dziękuję, że przyszliście'],
    ['Сядь поруч', 'Сядь рядом', 'Sit next to me', 'Siediti vicino a me', 'Usiądź obok mnie'],
    ['Розкажи, що нового', 'Расскажи, что нового', "Tell me what's new", 'Raccontami le novità', 'Opowiedz, co nowego'],
    ['Говори повільно', 'Говори медленно', 'Speak slowly', 'Parla lentamente', 'Mów wolno'],
    ['Напиши мені', 'Напиши мне', 'Write it down for me', 'Scrivimelo', 'Napisz mi'],
    ['Принеси мені одяг', 'Принеси мне одежду', 'Please bring me clothes', 'Portami dei vestiti, per favore', 'Przynieś mi ubrania'],
    ['Принеси щось смачне', 'Принеси что-нибудь вкусное', 'Bring me something tasty', 'Portami qualcosa di buono', 'Przynieś mi coś smacznego'],
    ['Мені треба відпочити', 'Мне нужно отдохнуть', 'I need to rest', 'Ho bisogno di riposare', 'Muszę odpocząć'],
    ['Коли ти прийдеш знову?', 'Когда ты придёшь снова?', 'When will you come again?', 'Quando torni?', 'Kiedy znowu przyjdziesz?'],
    ['Приходь ще', 'Приходи ещё', 'Come again', 'Torna presto', 'Przyjdź jeszcze'],
  ]},
  { id: 'soul', icon: '❤️', title: ['Почуття', 'Чувства', 'Feelings', 'Sentimenti', 'Uczucia'], items: [
    ['Мені сумно', 'Мне грустно', "I'm sad", 'Sono triste', 'Jest mi smutno'],
    ['Мені страшно', 'Мне страшно', "I'm scared", 'Ho paura', 'Boję się'],
    ['Мені нудно', 'Мне скучно', "I'm bored", 'Mi annoio', 'Nudzę się'],
    ['Посидьте зі мною', 'Посидите со мной', 'Please stay with me', 'Resti con me, per favore', 'Proszę zostać ze mną'],
    ['Все добре', 'Всё хорошо', "I'm OK", 'Va tutto bene', 'Wszystko dobrze'],
  ]},
];

// Слова для складання речень, кольори за Fitzgerald Key
const WORDS = [
  { id: 'who', color: '#FFE680', title: ['Хто', 'Кто', 'Who', 'Chi', 'Kto'], items: [
    ['я', 'я', 'I', 'io', 'ja'], ['ти', 'ты', 'you', 'tu', 'ty'], ['він', 'он', 'he', 'lui', 'on'], ['вона', 'она', 'she', 'lei', 'ona'],
    ['ми', 'мы', 'we', 'noi', 'my'], ['лікар', 'врач', 'doctor', 'medico', 'lekarz'], ['медсестра', 'медсестра', 'nurse', 'infermiera', 'pielęgniarka'],
    ['мама', 'мама', 'mom', 'mamma', 'mama'], ['син', 'сын', 'son', 'figlio', 'syn'], ['донька', 'дочь', 'daughter', 'figlia', 'córka'],
    ['дружина', 'жена', 'wife', 'moglie', 'żona'], ['чоловік', 'муж', 'husband', 'marito', 'mąż'],
    ['онуки', 'внуки', 'grandchildren', 'nipoti', 'wnuki'], ['друг', 'друг', 'friend', 'amico', 'przyjaciel'],
  ]},
  { id: 'do', color: '#A8E6A1', title: ['Дія', 'Действие', 'Action', 'Azione', 'Czynność'], items: [
    ['хочу', 'хочу', 'want', 'voglio', 'chcę'], ['не', 'не', 'not', 'non', 'nie'], ['болить', 'болит', 'hurts', 'fa male', 'boli'],
    ['потрібно', 'нужно', 'need', 'ho bisogno', 'potrzebuję'], ['дай', 'дай', 'give', 'dammi', 'daj'], ['допоможи', 'помоги', 'help', 'aiuta', 'pomóż'],
    ['іти', 'идти', 'go', 'andare', 'iść'], ['їсти', 'есть', 'eat', 'mangiare', 'jeść'], ['пити', 'пить', 'drink', 'bere', 'pić'],
    ['спати', 'спать', 'sleep', 'dormire', 'spać'], ['подзвонити', 'позвонить', 'call', 'chiamare', 'zadzwonić'], ['чекати', 'ждать', 'wait', 'aspettare', 'czekać'],
    ['розумію', 'понимаю', 'understand', 'capisco', 'rozumiem'], ['люблю', 'люблю', 'love', 'amo', 'kocham'],
  ]},
  { id: 'what', color: '#FFC285', title: ['Що', 'Что', 'What', 'Cosa', 'Co'], items: [
    ['вода', 'вода', 'water', 'acqua', 'woda'], ['їжа', 'еда', 'food', 'cibo', 'jedzenie'], ['ліки', 'лекарство', 'medicine', 'medicina', 'leki'],
    ['туалет', 'туалет', 'toilet', 'bagno', 'toaleta'], ['телефон', 'телефон', 'phone', 'telefono', 'telefon'], ['окуляри', 'очки', 'glasses', 'occhiali', 'okulary'],
    ['ковдра', 'одеяло', 'blanket', 'coperta', 'koc'], ['гроші', 'деньги', 'money', 'soldi', 'pieniądze'],
    ['голова', 'голова', 'head', 'testa', 'głowa'], ['живіт', 'живот', 'stomach', 'pancia', 'brzuch'], ['серце', 'сердце', 'heart', 'cuore', 'serce'],
    ['спина', 'спина', 'back', 'schiena', 'plecy'], ['нога', 'нога', 'leg', 'gamba', 'noga'], ['рука', 'рука', 'arm', 'braccio', 'ręka'], ['зуб', 'зуб', 'tooth', 'dente', 'ząb'],
  ]},
  { id: 'where', color: '#C9B8F0', title: ['Де / Коли', 'Где / Когда', 'Where / When', 'Dove / Quando', 'Gdzie / Kiedy'], items: [
    ['тут', 'здесь', 'here', 'qui', 'tutaj'], ['додому', 'домой', 'home', 'a casa', 'do domu'], ['лікарня', 'больница', 'hospital', 'ospedale', 'szpital'],
    ['аптека', 'аптека', 'pharmacy', 'farmacia', 'apteka'], ['надворі', 'на улице', 'outside', 'fuori', 'na zewnątrz'],
    ['зараз', 'сейчас', 'now', 'adesso', 'teraz'], ['потім', 'потом', 'later', 'dopo', 'później'], ['сьогодні', 'сегодня', 'today', 'oggi', 'dzisiaj'],
    ['завтра', 'завтра', 'tomorrow', 'domani', 'jutro'], ['вночі', 'ночью', 'at night', 'di notte', 'w nocy'],
  ]},
  { id: 'how', color: '#A9D4F5', title: ['Який / Як', 'Какой / Как', 'How', 'Come', 'Jak'], items: [
    ['дуже', 'очень', 'very', 'molto', 'bardzo'], ['трохи', 'немного', 'a little', "un po'", 'trochę'], ['добре', 'хорошо', 'good', 'bene', 'dobrze'],
    ['погано', 'плохо', 'bad', 'male', 'źle'], ['холодно', 'холодно', 'cold', 'freddo', 'zimno'], ['жарко', 'жарко', 'hot', 'caldo', 'gorąco'],
    ['більше', 'больше', 'more', 'di più', 'więcej'], ['швидко', 'быстро', 'fast', 'veloce', 'szybko'], ['повільно', 'медленно', 'slowly', 'piano', 'wolno'],
  ]},
  { id: 'ask', color: '#F7B6D2', title: ['Питання / Ввічливо', 'Вопросы / Вежливо', 'Questions / Polite', 'Domande / Cortesia', 'Pytania / Grzecznie'], items: [
    ['що?', 'что?', 'what?', 'cosa?', 'co?'], ['де?', 'где?', 'where?', 'dove?', 'gdzie?'], ['коли?', 'когда?', 'when?', 'quando?', 'kiedy?'],
    ['хто?', 'кто?', 'who?', 'chi?', 'kto?'], ['чому?', 'почему?', 'why?', 'perché?', 'dlaczego?'], ['скільки?', 'сколько?', 'how much?', 'quanto?', 'ile?'],
    ['так', 'да', 'yes', 'sì', 'tak'], ['ні', 'нет', 'no', 'no', 'nie'], ['будь ласка', 'пожалуйста', 'please', 'per favore', 'proszę'],
    ['дякую', 'спасибо', 'thank you', 'grazie', 'dziękuję'], ['вибачте', 'извините', 'sorry', 'scusi', 'przepraszam'],
  ]},
];
