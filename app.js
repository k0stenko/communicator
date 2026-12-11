'use strict';

// ---------- Стан ----------
// me  — мова пацієнта (кнопки, фрази, інтерфейс)
// out — мова співрозмовника (озвучування, великий показ, розпізнавання)
const DEFAULTS = { me: 'uk', out: 'uk', scale: 1, rate: 0.9, tab: 'phrases', cat: 'main' };
const state = Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem('aac') || '{}'));
if (!LANGS[state.me]) state.me = 'uk';
if (!LANGS[state.out]) state.out = state.me;
delete state.partner; // поле зі старої версії
const save = () => localStorage.setItem('aac', JSON.stringify(state));
let sentence = []; // елементи {uk, ru, en, it, pl}

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => {
  const e = Object.assign(document.createElement(tag), props);
  kids.flat().forEach((k) => e.append(k));
  return e;
};
const t = (key) => UI[state.me][key];
const title = (arr) => toItem(arr)[state.me];
const bilingual = () => state.out !== state.me;
document.documentElement.style.setProperty('--s', state.scale);

// ---------- Тексти інтерфейсу мовою пацієнта ----------
function applyUI() {
  document.documentElement.lang = state.me;
  document.querySelectorAll('[data-ui]').forEach((n) => { n.textContent = t(n.dataset.ui); });
  // «Сказати» — назва мови, якою телефон говоритиме, написана цією мовою (Italiano, Українська…)
  $('#btnSpeak').textContent = LANGS[state.out].name;
  $('#btnSpeak').ariaLabel = t('speak');
  // «Показати» — око
  $('#btnShow').textContent = '👁';
  $('#btnShow').ariaLabel = t('show');
  // $('#btnBack').textContent = t('back'); // Стерти слово — тимчасово вимкнено
  $('#btnClear').ariaLabel = t('clearAll');
  $('#ovSpeak').textContent = LANGS[state.out].name;
  $('#ovSpeak').ariaLabel = t('speak');
  $('#ovRotate').textContent = t('rotate');
  $('#ovClose').textContent = t('close');
  $('#langBadge').textContent = `${LANGS[state.me].short} → ${LANGS[state.out].short}`;
}

// ---------- Підбір розміру ----------
// Зменшує шрифт від max до min, поки текст не влізе в рамку цілими словами
function fit(box, max, min = 16) {
  if (!box.offsetParent) return; // схований — нема що міряти
  box.style.overflowWrap = 'normal'; // спершу пробуємо вмістити цілими словами
  const over = () => box.scrollHeight > box.clientHeight + 1 || box.scrollWidth > box.clientWidth + 1;
  let size = max;
  box.style.fontSize = size + 'px';
  while (size > min && over()) {
    size -= 2;
    box.style.fontSize = size + 'px';
  }
  // Дуже довге слово не влазить навіть на мінімальному розмірі — дозволяємо перенос
  if (box.scrollWidth > box.clientWidth + 1) box.style.overflowWrap = 'anywhere';
}
const scale = () => state.scale;
const fitSentence = () => fit($('#sentence'), Math.round(28 * scale()), 18);
const fitOverlay = () => { if (!$('#overlay').hidden) fit($('#ovText'), Math.round(innerWidth > innerHeight ? 64 * scale() : 52 * scale()), 20); };
addEventListener('resize', () => { fitSentence(); fitOverlay(); });

// ---------- Речення ----------
function textOf(lang) {
  const s = sentence.map((w) => w[lang]).join(' ').replace(/\s+([?!.,])/g, '$1').trim();
  return s ? s[0].toUpperCase() + s.slice(1) : '';
}

function renderSentence() {
  const box = $('#sentence');
  box.innerHTML = '';
  $('#btnClear').disabled = !sentence.length;
  if (!sentence.length) {
    box.append(el('span', { className: 'placeholder', textContent: t('placeholder') }));
    fitSentence();
    return;
  }
  box.append(textOf(state.me));
  if (bilingual()) box.append(el('span', { className: 'sub', textContent: `${LANGS[state.out].short}: ${textOf(state.out)}` }));
  fitSentence();
  box.scrollTop = box.scrollHeight;
}

// ---------- Озвучування ----------
let voices = [];
const loadVoices = () => { voices = speechSynthesis.getVoices(); };
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
const voicesFor = (lang) => voices.filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(lang));

function speak(text, lang = state.out) {
  if (!text || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = LANGS[lang].bcp;
  const v = voicesFor(lang)[0];
  if (v) u.voice = v;
  u.rate = state.rate;
  speechSynthesis.speak(u);
}

// ---------- Великий показ ----------
function show(text, sub = '') {
  if (!text) return;
  $('#ovText').textContent = text;
  $('#ovSub').textContent = sub;
  $('#overlay').hidden = false;
  fitOverlay();
}
$('#ovClose').onclick = () => { $('#overlay').hidden = true; $('#overlay').classList.remove('rot'); };
$('#ovRotate').onclick = () => $('#overlay').classList.toggle('rot');
$('#ovSpeak').onclick = () => speak($('#ovText').textContent);

// ---------- Кнопки рядка ----------
$('#btnSpeak').onclick = () => speak(textOf(state.out));
$('#btnShow').onclick = () => show(textOf(state.out), bilingual() ? textOf(state.me) : '');
// $('#btnBack').onclick = () => { sentence.pop(); refresh(); }; // Стерти слово — тимчасово вимкнено
$('#btnClear').onclick = () => { sentence = []; refresh(); };
$('#langBadge').onclick = () => { state.tab = 'settings'; save(); renderTab(); };

// ---------- Вкладки ----------
const TABS = { phrases: renderPhrases, words: renderWords, yesno: renderYesNo, listen: renderListen, settings: renderSettings };
document.querySelectorAll('#tabs button').forEach((b) => {
  b.onclick = () => { state.tab = b.dataset.tab; save(); renderTab(); };
});
function renderTab() {
  stopListening();
  document.querySelectorAll('#tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === state.tab));
  const main = $('#main');
  main.innerHTML = '';
  main.scrollTop = 0;
  $('#bar').hidden = ['yesno', 'listen', 'settings'].includes(state.tab);
  fitSentence();
  TABS[state.tab](main);
}

// Фрази: дотик -> речення = фраза, одразу озвучити
function renderPhrases(main) {
  const cat = PHRASES.find((c) => c.id === state.cat) || PHRASES[0];
  main.append(el('div', { className: 'chips' }, PHRASES.map((c) =>
    el('button', { className: 'chip' + (c === cat ? ' on' : ''), textContent: title(c.title),
      onclick: () => { state.cat = c.id; save(); renderTab(); } }))));
  main.append(el('div', { className: 'phrases' }, cat.items.map((row) => {
    const item = toItem(row);
    return el('button', { className: 'phrase', textContent: item[state.me], onclick: () => {
      sentence = [item]; renderSentence(); speak(item[state.out]);
    } });
  })));
  main.querySelector('.chip.on')?.scrollIntoView({ inline: 'center', block: 'nearest' });
}

// Слова: в кожній секції обирається одне слово. Після вибору решта слів секції
// ховається, а ✕ біля заголовка скидає вибір і прибирає слово з речення.
function renderWords(main) {
  WORDS.forEach((g) => {
    const chosen = sentence.find((w) => w.g === g.id);
    const head = el('h3', {}, el('span', { textContent: title(g.title) }));
    if (chosen) head.append(el('button', { className: 'reset', textContent: '✕', ariaLabel: 'reset',
      onclick: () => { sentence = sentence.filter((w) => w !== chosen); refresh(); } }));
    const rows = chosen ? [chosen] : g.items.map((row) => ({ ...toItem(row), g: g.id }));
    main.append(el('div', { className: 'group' + (chosen ? ' picked' : '') }, head,
      el('div', { className: 'grid' }, rows.map((item) =>
        el('button', { className: 'word' + (chosen ? ' sel' : ''), textContent: item[state.me], style: `background:${g.color}`,
          onclick: () => { if (!chosen) { sentence.push(item); refresh(); } } })))));
  });
}

// Оновити рядок речення і, якщо відкриті «Слова», перемалювати їх без стрибка прокрутки
function refresh() {
  renderSentence();
  if (state.tab !== 'words') return;
  const main = $('#main');
  const y = main.scrollTop;
  main.innerHTML = '';
  renderWords(main);
  main.scrollTop = y;
}

// Так / Ні
function renderYesNo(main) {
  const btn = (cls, row) => {
    const item = toItem(row);
    return el('button', { className: cls, textContent: item[state.me].toUpperCase(), onclick: () => {
      speak(item[state.out]);
      show(item[state.out].toUpperCase(), bilingual() ? item[state.me] : '');
    } });
  };
  main.append(el('div', { className: 'yesno' }, btn('yes', YES), btn('no', NO), btn('dunno', DUNNO)));
}

// Слухати: розпізнавання мовлення співрозмовника + поле, де він може написати
let rec = null;
function stopListening() { if (rec) { rec.onend = null; rec.stop(); rec = null; } }

function renderListen(main) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canMic = SR && window.isSecureContext;
  const wrap = el('div', { className: 'listen' });
  const big = el('div', { className: 'big' });
  const note = el('div', { className: 'note', hidden: true });
  const say = (msg) => { note.textContent = msg; note.hidden = !msg; };
  let finalText = '';
  let typing = '';
  // Показуємо останні рядки. Набране в полі — одразу чорним; те, що мікрофон ще розпізнає, — сірим
  const paint = (interim = '') => {
    big.textContent = [...finalText.split('\n').slice(-4), typing].filter(Boolean).join('\n');
    if (interim) big.append(el('span', { className: 'interim', textContent: (big.textContent ? '\n' : '') + interim }));
    if (!big.textContent) big.append(el('span', { className: 'hint', textContent: t('listenHint') }));
    fit(big, Math.round(52 * scale()), 22); // якомога більше, але цілими словами
    big.scrollTop = big.scrollHeight;
  };
  const addLine = (s) => { s = s.trim(); if (s) finalText += (finalText ? '\n' : '') + s; };

  const micBtn = el('button', { className: 'act mic', textContent: t('mic') });
  const micOff = () => { stopListening(); micBtn.textContent = t('mic'); micBtn.classList.remove('on'); };
  micBtn.onclick = () => {
    if (rec) return micOff();
    say('');
    rec = new SR();
    rec.lang = LANGS[state.out].bcp;
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (e) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) addLine(r[0].transcript);
        else interim += r[0].transcript;
      }
      paint(interim);
    };
    rec.onerror = (e) => {
      if (e.error === 'no-speech' || e.error === 'aborted') return; // звичайна пауза — продовжуємо слухати
      micOff(); // інакше зупиняємось, щоб не перезапускатись по колу
      say(['not-allowed', 'service-not-allowed'].includes(e.error) ? t('micDenied') : t('micErr') + e.error);
    };
    // Android часто зупиняє розпізнавання після паузи — перезапускаємо
    rec.onend = () => { if (rec) try { rec.start(); } catch (_) {} };
    rec.start();
    micBtn.textContent = t('stop');
    micBtn.classList.add('on');
  };

  const langSel = el('select', { className: 'langSel', title: t('partnerLang') },
    ORDER.map((l) => el('option', { value: l, textContent: LANGS[l].name, selected: l === state.out })));
  langSel.onchange = () => { state.out = langSel.value; save(); applyUI(); micOff(); };

  // Звичайне поле внизу: що набирають — одразу видно великим. Enter (необов'язково) — новий рядок
  const input = el('input', { type: 'text', placeholder: t('writeHere'), enterKeyHint: 'enter', autocomplete: 'off' });
  const commit = () => { addLine(input.value); input.value = ''; typing = ''; paint(); };
  input.oninput = () => { typing = input.value; paint(); };
  input.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); commit(); } };
  const clearBtn = el('button', { className: 'act', textContent: t('clear'), onclick: () => { finalText = ''; typing = ''; input.value = ''; paint(); } });

  wrap.append(el('div', { className: 'row' }, canMic ? micBtn : '', clearBtn, langSel));
  if (!SR) say(t('noSR'));
  else if (!window.isSecureContext) say(t('noHttps'));
  wrap.append(note, big, el('div', { className: 'compose' }, input));
  main.append(wrap);
  paint();
}

// Налаштування
function renderSettings(main) {
  const opts = (sel) => ORDER.map((l) => el('option', { value: l, textContent: LANGS[l].name, selected: l === sel }));

  const meSel = el('select', {}, opts(state.me));
  meSel.onchange = () => { state.me = meSel.value; save(); applyUI(); renderSentence(); renderTab(); };

  const outSel = el('select', {}, opts(state.out));
  const voiceInfo = el('small');
  const updVoices = () => {
    const vs = voicesFor(state.out);
    voiceInfo.textContent = vs.length ? t('voices') + vs.map((v) => v.name).join(', ') : t('noVoice');
  };
  outSel.onchange = () => { state.out = outSel.value; save(); applyUI(); updVoices(); renderSentence(); };

  const size = el('input', { type: 'range', min: 0.8, max: 1.8, step: 0.1, value: state.scale });
  size.oninput = () => { state.scale = +size.value; save(); document.documentElement.style.setProperty('--s', state.scale); };

  const rate = el('input', { type: 'range', min: 0.5, max: 1.3, step: 0.1, value: state.rate });
  rate.oninput = () => { state.rate = +rate.value; save(); };

  main.append(el('div', { className: 'settings' },
    el('label', {}, t('meLang'), meSel),
    el('label', {}, t('outLang'), outSel, el('small', { textContent: t('outHint') }), voiceInfo),
    el('label', {}, t('size'), size),
    el('label', {}, t('rate'), rate),
    el('button', { className: 'act primary', style: 'width:100%', textContent: t('test'),
      onclick: () => speak(toItem(PHRASES[0].items[7])[state.out]) }),
  ));
  updVoices();
  setTimeout(updVoices, 500); // голоси на Android підвантажуються із затримкою
}

// ---------- Старт ----------
applyUI();
renderSentence();
renderTab();
if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('sw.js');
