(() => {
'use strict';
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const sections = [...document.querySelectorAll('main section')];
if (!sections.length) return;
const currentArticle = document.body.dataset.article || 'love';
const header = document.querySelector('.site-header');
const languageNav = document.querySelector('.language-toggle');
const actions = document.createElement('div');
actions.className = 'header-actions';
header.append(actions);
actions.append(languageNav);
const menuButton = document.createElement('button');
menuButton.type = 'button';
menuButton.className = 'article-menu-toggle';
menuButton.setAttribute('aria-controls', 'article-menu');
menuButton.setAttribute('aria-expanded', 'false');
menuButton.innerHTML = '<span class="menu-icon" aria-hidden="true"><span></span><span></span><span></span></span>';
actions.append(menuButton);
const menu = document.createElement('nav');
menu.id = 'article-menu';
menu.className = 'article-menu';
menu.hidden = true;
menu.setAttribute('aria-labelledby', 'article-menu-heading');
menu.innerHTML = '<p class="article-menu-heading" id="article-menu-heading"><span data-language="ko" lang="ko">글 목록</span><span data-language="en" lang="en" hidden>Readings</span></p><ul></ul>';
const articles = [
 {id:'love',sourceKind:'post',file:'index.html',ko:'나는 어떻게 사랑을 찾을 수 있을까?',en:'How do I find love?'},
 {id:'honesty',sourceKind:'account',file:'honesty.html',ko:'진실한 나로 관계 맺기',en:'Genuine Relationships'},
 {id:'relationship',sourceKind:'account',file:'relationship.html',ko:'올바른 관계를 맺는다는 것',en:'The Right Relationship'},
 {id:'awaken',sourceKind:'video',file:'awaken.html',ko:'스스로 깨어나기',en:'스스로 깨어나기',titleLang:'ko'},
 {id:'spirituality',sourceKind:'account',file:'spirituality.html',ko:'영성에 대한 가장 큰 오해',en:'On Spirituality'}
];
const activeArticle = articles.find(article => article.id === currentArticle) || articles[0];
const sourceLabels = {
 post: {ko:'원문 게시',en:'Original post'},
 account: {ko:'원문 계정',en:'Source account'},
 video: {ko:'출처',en:'Source'}
};
articles.forEach((article, index) => {
 const item = document.createElement('li');
 const link = document.createElement('a');
 link.dataset.articleFile = article.file;
 link.href = article.file;
 if (article.id === currentArticle) link.setAttribute('aria-current','page');
 const number = document.createElement('span');
 number.className = 'menu-article-number';
 number.lang = 'en';
 number.setAttribute('aria-hidden','true');
 number.textContent = String(index + 1).padStart(2,'0');
 const title = document.createElement('span');
 title.className = 'menu-article-title';
 ['ko','en'].forEach(lang => {
  const text = document.createElement('span');
  text.dataset.language = lang;
  text.lang = article.titleLang || lang;
  text.textContent = article[lang];
  text.hidden = lang !== 'ko';
  title.append(text);
 });
 link.append(number,title);
 const check = document.createElementNS('http://www.w3.org/2000/svg','svg');
 check.classList.add('menu-check');
 check.setAttribute('viewBox','0 0 16 16');
 check.setAttribute('aria-hidden','true');
 check.innerHTML = '<path d="m3 8 3 3 7-7" fill="none" stroke="currentColor" stroke-width="1.2"/>';
 link.append(check);
 item.append(link);
 menu.querySelector('ul').append(item);
});
header.append(menu);
function labelMenu() {
 const ko = document.documentElement.lang === 'ko';
 menuButton.setAttribute('aria-label',menu.hidden ? (ko?'글 목록 열기':'Open readings') : (ko?'글 목록 닫기':'Close readings'));
}
function toggleMenu(open, returnFocus = false) {
 if (open) reader.dismiss();
 menu.hidden = !open;
 menuButton.setAttribute('aria-expanded',String(open));
 labelMenu();
 if (returnFocus) menuButton.focus({preventScroll:true});
}
menuButton.addEventListener('click',() => toggleMenu(menu.hidden));
menuButton.addEventListener('keydown',event => {
 if(event.key !== 'ArrowDown') return;
 event.preventDefault();
 toggleMenu(true);
 menu.querySelector('a').focus({preventScroll:true});
});
document.addEventListener('click',event => {
 if(!menu.hidden && !menu.contains(event.target) && !menuButton.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown',event => {
 if(event.key === 'Escape' && !menu.hidden){event.preventDefault();toggleMenu(false,true);}
});
// Do not close on focusout: during pointer activation activeElement can be
// body between blur and focus. Hiding the link then cancels its native click.
// Close only once focus has actually landed outside the header. Outside
// pointer clicks and Escape are still handled above; article links stay native.
document.addEventListener('focusin',event => {
 if(!menu.hidden && !header.contains(event.target)) toggleMenu(false);
});
// Preserve the existing six color stops and 25%-earlier transition timing.
// Scale chapter indices only, so articles of different lengths use the same rhythm.
const gradientTiming = 0.75;
const stageChapters = [0,5,10,13,16,18].map(n => Math.round(n*(sections.length-1)/18));
const palette = [
 ['#54583c','#575334','#5c542c','#3c4537'],
 ['#4d573f','#505137','#625931','#394638'],
 ['#53583e','#5a5737','#55572f','#3d493b'],
 ['#72603a','#735b30','#78612b','#555035'],
 ['#895b30','#86552a','#846728','#68502e'],
 ['#96602f','#8e5a2a','#8d6c25','#74502b']
].map(row => row.map(hex => [1,3,5].map(i => parseInt(hex.slice(i,i+2),16))));
const vars = ['--glow','--sky','--mist','--horizon'];
let queued = false;
function update() {
 queued = false;
 document.body.classList.toggle('has-scrolled', scrollY > 8);
 if(reduced.matches){vars.forEach(key => document.body.style.removeProperty(key));return;}
 const max = Math.max(0,document.documentElement.scrollHeight-innerHeight);
 const readingTop = innerWidth >= 651 ? 198 : 166;
 const stops = stageChapters.map(n => Math.max(0,Math.min(max,sections[n].getBoundingClientRect().top+scrollY-readingTop)) * gradientTiming);
 let index = 0;
 while(index < palette.length-2 && scrollY >= stops[index+1]) index++;
 const span = stops[index+1]-stops[index];
 const t = span>0 ? Math.max(0,Math.min(1,(scrollY-stops[index])/span)) : 1;
 const blend = t*t*(3-2*t);
 vars.forEach((key,i) => {
  const rgb = palette[index][i].map((v,j) => Math.round(v+(palette[index+1][i][j]-v)*blend));
  document.body.style.setProperty(key,`rgb(${rgb.join(',')})`);
 });
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(update);}}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
addEventListener('load',schedule);
if(reduced.addEventListener) reduced.addEventListener('change',schedule);
// Read only the active language's headings and prose, in document order.
// Keep a single marker across all the audio chunks of a long sentence.
// Wrap text in place so heading links, hard breaks and emphasis survive.
function sentenceSpans(node) {
 const host = node.querySelector('a') || node;
 const existing = host.querySelectorAll('.reading-sentence');
 if (existing.length) return existing;
 const frag = document.createDocumentFragment();
 let span;
 function append(child) {
  if (!span) {
   span = document.createElement('span');
   span.className = 'reading-sentence';
   frag.append(span);
  }
  span.append(child);
 }
 for (const child of [...host.childNodes]) {
  if (child.nodeType !== 3) {
   append(child);
   continue;
  }
  const text = child.data;
  const breaks = /[.!?。！？][”’"')]*(\s+)(?=\S)/g;
  let at = 0;
  for (const match of text.matchAll(breaks)) {
   const end = match.index + match[0].length;
   append(text.slice(at,end-match[1].length));
   frag.append(match[1]);
   span = null;
   at = end;
  }
  if (at < text.length) append(text.slice(at));
 }
 host.replaceChildren(frag);
 return host.querySelectorAll('.reading-sentence');
}

function speechParts(text, lang) {
 const limit = lang === 'ko' ? 58 : 145;
 const sentences = text.replace(/\s+/g,' ').trim().split(/(?<=[.!?。！？])\s+(?=\S)/);
 const parts = [];
 for (const sentence of sentences) {
  let rest = sentence;
  while (rest.length > limit) {
   const sample = rest.slice(0,limit);
   const comma = sample.lastIndexOf(', ');
   const cut = comma >= limit/2 ? comma+1 : sample.lastIndexOf(' ');
   const end = cut > 0 ? cut : limit;
   parts.push(rest.slice(0,end));
   rest = rest.slice(end).trimStart();
  }
  if (rest) parts.push(rest);
 }
 return parts;
}

function narrationVoice(voices, lang) {
 const preferred = lang === 'ko'
  ? [/선히|sunhi/i, /유나|yuna/i, /해미|heami/i, /서현|seohyeon/i, /female|여성/i, /google 한국/i]
  : [/aria.+natural|jenny.+natural/i, /samantha/i, /serena|karen|moira|tessa/i, /zira|susan|victoria|ava\b/i, /female|google uk english female/i, /google us english/i];
 function score(voice) {
  const rank = preferred.findIndex(re => re.test(voice.name));
  const quality = /premium|enhanced|natural|고품질|프리미엄/i.test(voice.name) ? 4 : 0;
  return (rank < 0 ? 0 : 100 - rank*6) + quality + (voice.localService ? 50 : 0)
   + (voice.default ? 3 : 0) + (/^en[-_]US$/i.test(voice.lang) ? 1 : 0);
 }
 const available = voices.filter(v => v.lang.toLowerCase().split(/[-_]/)[0] === lang);
 return available.sort((a,b) => score(b)-score(a))[0];
}

function createReader() {
 const synth = window.speechSynthesis;
 const supported = !!(synth && window.SpeechSynthesisUtterance);
 const button = document.createElement('button');
 button.type = 'button';
 button.className = 'listen-toggle';
 button.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9.2 9.2 0 0 1 0 13"/></svg>';
 actions.insertBefore(button,languageNav);
 const notice = document.createElement('div');
 notice.className = 'listen-notice';
 notice.hidden = true;
 const status = document.createElement('span');
 status.setAttribute('role','status');
 const restart = document.createElement('button');
 restart.type = 'button';
 notice.append(status,restart);
 header.append(notice);
 let lang, key, voice, utterance, noticeTimer, startTimer, nextTimer;
 let queue = [], index = 0, playing = false, pausedAt = null;
 const label = (ko,en) => lang === 'ko' ? ko : en;
 const voices = () => supported ? synth.getVoices() : [];
 if (supported) voices(); // Request the browser's voice list before the first tap.

 let marked = null, followTarget = null;
 // Keep the current utterance alive for a precise resume where supported.
 const pop = document.createElement('div');
 pop.className = 'reading-controls';
 pop.id = 'reading-controls';
 pop.hidden = true;
 pop.setAttribute('role','group');
 const option = path => {
  const el = document.createElement('button');
  el.type = 'button';
  el.innerHTML = '<svg aria-hidden="true" viewBox="0 0 16 16" width="15" height="15"><path fill="currentColor" d="'+path+'"/></svg><span></span>';
  pop.append(el);
  return el;
 };
 const beginning = option('M2 2h1.6v12H2zM14 2v12L5 8z');
 const resume = option('M4 2.2Q4 1 5 1.7l9 5.6q1 .7 0 1.4l-9 5.6q-1 .7-1-.5z');
 document.body.append(pop);
 let held = false, nativeHold = false, word = 0;
 function positionPop() {
  if (!held || !marked) return;
  const rect = marked.getBoundingClientRect();
  if (rect.bottom < header.getBoundingClientRect().bottom || rect.top > innerHeight) {
   pause();
   return;
  }
  const w = pop.offsetWidth, h = pop.offsetHeight;
  const height = window.visualViewport?.height || innerHeight;
  const x = (rect.left+rect.right)/2;
  const left = Math.max(10,Math.min(innerWidth-w-10,x-w/2));
  const above = rect.top-h-12 >= header.getBoundingClientRect().bottom ||
                rect.bottom+h+12 > height;
  const top = above ? rect.top-h-12 : rect.bottom+12;
  pop.style.left = left+'px';
  pop.style.top = Math.max(8,Math.min(height-h-8,top))+'px';
  pop.style.setProperty('--pin',Math.max(16,Math.min(w-16,x-left))+'px');
  pop.classList.toggle('above',above);
 }
 function closePop() {
  held = false;
  pop.hidden = true;
  marked?.setAttribute('aria-expanded','false');
  if (nativeHold) {
   nativeHold = false;
   try { synth.resume(); } catch { utterance = null; synth.cancel(); }
  }
 }
 function hold() {
  if (!playing || held || !marked) return;
  toggleMenu(false);
  message('');
  held = true;
  clearTimeout(nextTimer);
  clearTimeout(startTimer);
  if (utterance && synth.speaking && synth.pause && synth.resume) {
   try { synth.pause(); nativeHold = true; } catch { nativeHold = false; }
  }
  // Some mobile engines cannot hold an utterance. Keep the last spoken word.
  if (utterance && (!nativeHold || !synth.paused)) {
   utterance = null;
   synth.cancel();
  }
  pop.hidden = false;
  marked.setAttribute('aria-expanded','true');
  positionPop();
  render();
  resume.focus({preventScroll:true});
 }
 function continueReading() {
  if (!held) return;
  closePop();
  render();
  button.focus({preventScroll:true});
  if (!utterance) speak(word);
  else if (marked) followSentence(marked);
 }
 function startOver() {
  pause();
  button.focus({preventScroll:true});
  play(true);
 }
 beginning.addEventListener('click',startOver);
 resume.addEventListener('click',continueReading);
 // Include the small gaps between wrapped lines, but never a neighboring sentence.
 function nearInk(event) {
  if (!event.target.closest?.('main') || event.target.closest('.reading-sentence')) return false;
  const x = event.clientX, y = event.clientY;
  return [...marked.getClientRects()].some(r =>
   x >= r.left-3 && x <= r.right+3 && y >= r.top-5 && y <= r.bottom+5);
 }
 function activateMarker(event) {
  event.preventDefault();
  if (held) continueReading();
  else hold();
 }
 document.addEventListener('click',event => {
  if (!marked || event.defaultPrevented || pop.contains(event.target)) return;
  if (marked.contains(event.target) || nearInk(event)) activateMarker(event);
  else if (held && !button.contains(event.target)) pause();
 });
 document.addEventListener('keydown',event => {
  if (event.key === 'Escape' && held) {
   event.preventDefault();
   pause();
   button.focus({preventScroll:true});
  } else if (marked?.contains(event.target) && (event.key === 'Enter' || event.key === ' ')) activateMarker(event);
 });
 addEventListener('scroll',positionPop,{passive:true});
 function unmark() {
  if (!marked) return;
  marked.classList.remove('is-speaking');
  for (const attr of ['tabindex','role','aria-controls','aria-expanded']) marked.removeAttribute(attr);
  marked = null;
 }
 function clearMarker() {
  unmark();
  if (followTarget !== null && Math.abs(scrollY-followTarget) > 1) {
   window.scrollTo({top:scrollY,behavior:'instant'});
  }
  followTarget = null;
 }
 function followSentence(node) {
  if (marked !== node) {
   unmark();
   marked = node;
   marked.setAttribute('tabindex','0');
   marked.setAttribute('role','button');
   marked.setAttribute('aria-controls',pop.id);
   marked.setAttribute('aria-expanded','false');
   marked.classList.add('is-speaking');
  }
  if (document.hidden) return;
  const rect = node.getBoundingClientRect();
  const top = innerWidth >= 651 ? 190 : 158;
  const height = window.visualViewport?.height || innerHeight;
  const room = Math.max(0,height-top);
  const bottom = height-Math.min(90, room*0.16);
  if (rect.top >= top && rect.bottom <= bottom) return;
  const inset = Math.max(0,Math.min(room*0.25,(bottom-top-rect.height)/2));
  const delta = rect.top-top-inset;
  if (Math.abs(delta) < 2) return;
  followTarget = Math.max(0,Math.min(scrollY+delta,document.documentElement.scrollHeight-innerHeight));
  window.scrollTo({top:followTarget,behavior:reduced.matches || Math.abs(delta)>height ? 'instant' : 'smooth'});
 }
 function refocus() {
  if (held) positionPop();
  else if (playing && marked) followSentence(marked);
 }
 addEventListener('resize',refocus);
 addEventListener('visibilitychange',refocus);

 function render() {
  button.setAttribute('aria-pressed',String(playing && !held));
  const name = held ? label('이어서 듣기','Continue reading') : playing ? label('낭독 일시정지','Pause reading') : label('본문 듣기','Read aloud');
  button.setAttribute('aria-label',name);
  button.title = name;
 }
 function message(text, canRestart = false) {
  clearTimeout(noticeTimer);
  notice.hidden = !text;
  status.textContent = text;
  restart.hidden = !canRestart;
  restart.textContent = label('처음부터','Start over');
  if (text) noticeTimer = setTimeout(() => { notice.hidden = true; },6000);
 }
 function save() {
  try {
   if (index && queue[index]) localStorage.setItem(key,JSON.stringify([index,queue[index].text]));
   else localStorage.removeItem(key);
  } catch {}
 }
 function restore() {
  try {
   const [position,text] = JSON.parse(localStorage.getItem(key) || '[]');
   if (Number.isInteger(position) && queue[position]?.text === text) return position;
   if (text) {
    const nearby = [position+1,position-1,position];
    const found = nearby.find(i => queue[i] && (queue[i].text === text || text.startsWith(queue[i].text+' ')));
    if (found !== undefined) return found;
   }
  } catch {}
  return 0;
 }
 function pause() {
  message('');
  if (!playing) return;
  playing = false;
  clearMarker();
  pausedAt = scrollY;
  clearTimeout(nextTimer);
  clearTimeout(startTimer);
  utterance = null; // Ignore callbacks from a cancelled utterance, even after a fast restart.
  save();
  synth.cancel();
  closePop();
  render();
 }
 function setLanguage(next) {
  if (lang === next) return;
  pause();
  lang = next;
  pop.setAttribute('aria-label',label('낭독 조절','Playback controls'));
  beginning.querySelector('span').textContent = label('처음부터 재생','Play from start');
  resume.querySelector('span').textContent = label('이어서 재생','Resume');
  key = 'reading-audio:' + currentArticle + ':' + lang;
  queue = [];
  index = 0;
  pausedAt = null;
  render();
 }
 function failed() {
  pause();
  message(label('음성을 재생할 수 없어요. 기기의 한국어 음성 설정을 확인해 주세요.',
                'Unable to read aloud. Check your device’s English voice settings.'));
 }
 function speak(offset = 0) {
  if (!playing || held) return;
  if (index >= queue.length) {
   playing = false;
   clearMarker();
   utterance = null;
   pausedAt = scrollY;
   index = 0;
   save();
   render();
   message('');
   return;
  }
  const part = queue[index];
  let started = false;
  const requestedAt = performance.now();
  word = offset;
  const u = new SpeechSynthesisUtterance(part.text.slice(offset));
  utterance = u;
  if (voice) u.voice = voice;
  u.lang = u.voice?.lang || (lang === 'ko' ? 'ko-KR' : 'en-US');
  u.rate = lang === 'ko' ? 0.88 : 0.82;
  u.pitch = 1;
  u.onstart = u.onboundary = event => {
   if (utterance !== u || held) return;
   if (event?.name === 'word' && event.charIndex >= 0 && event.charIndex < u.text.length) word = offset + event.charIndex;
   if (started) return;
   started = true;
   clearTimeout(startTimer);
   save();
   followSentence(part.node);
  };
  u.onend = () => {
   if (utterance !== u) return;
   clearTimeout(startTimer);
   // Retire this request before the engine sends any late events.
   // Never re-submit a sentence just because onstart was missing.
   utterance = null;
   if (!started && performance.now()-requestedAt < 100) return failed();
   index++;
   word = 0;
   if (held) return;
   if (index >= queue.length) return speak();
   nextTimer = setTimeout(speak,80);
  };
  u.onerror = event => {
   if (utterance !== u) return;
   clearTimeout(startTimer);
   if (held) { utterance = null; return; }
   const stopped = event.error === 'interrupted' || event.error === 'canceled';
   if (stopped || event.error === 'not-allowed') {
    pause();
    message(event.error === 'not-allowed'
     ? label('브라우저에서 이 사이트의 소리를 허용해 주세요.','Allow sound for this site in your browser.')
     : label('낭독이 중단됐어요. 스피커를 눌러 다시 들어 보세요.','Reading stopped. Tap the speaker to resume.'));
    return;
   }
   failed();
  };
  startTimer = setTimeout(() => { if (utterance === u) failed(); },12000);
  try { synth.speak(u); } catch { failed(); }
 }
 function play(fromStart = false) {
  if (!supported) {
   message(label('이 브라우저에서는 음성 읽기를 지원하지 않아요.','Read aloud is unavailable in this browser.'));
   return;
  }
  if (!queue.length) {
   for (const section of sections) {
    const block = section.querySelector('[data-language="' + lang + '"]');
    if (!block) continue;
    for (const node of block.querySelectorAll('h2, .verse p')) {
     for (const sentence of sentenceSpans(node)) {
      const prose = sentence.querySelector('br') ? sentence.innerText : sentence.textContent;
      for (const text of speechParts(prose,lang)) queue.push({node:sentence,text});
     }
    }
   }
  }
  if (!queue.length) return failed();
  const samePlace = pausedAt !== null && Math.abs(scrollY-pausedAt) < 48;
  if (fromStart) index = 0;
  else if (!samePlace) {
   if (scrollY < 9) index = restore();
   else {
    const top = innerWidth >= 651 ? 198 : 166;
    index = queue.findIndex(part => part.node.getBoundingClientRect().bottom > top);
    if (index < 0) index = 0;
   }
  }
  if (index && !samePlace && !fromStart) message(label('이어서 읽는 중','Resuming'),true);
  else message('');
  // Clear stale speech from an earlier visit before starting a new session.
  if (synth.speaking || synth.pending) synth.cancel();
  voice = narrationVoice(voices(),lang);
  playing = true;
  render();
  speak();
 }
 button.addEventListener('click',() => {
  toggleMenu(false);
  if (held) continueReading();
  else if (playing) pause();
  else play();
 });
 restart.addEventListener('click',startOver);
 addEventListener('pagehide',pause);
 return {setLanguage, dismiss: () => held ? pause() : message('')};
}
const reader = createReader();

const buttons = [...document.querySelectorAll('[data-select-language]')];
const blocks = [...document.querySelectorAll('[data-language]')];
function selectLanguage(lang,preservePosition){
 if(!['ko','en'].includes(lang)) return;
 const top = innerWidth >= 651 ? 198 : 166;
 const current = sections.find(s => s.getBoundingClientRect().bottom > top) || sections[sections.length-1];
 const fraction = Math.max(0,Math.min(1,(top-current.getBoundingClientRect().top)/current.offsetHeight));
 const wasAtTop = scrollY < 2;
 blocks.forEach(block => block.hidden = block.dataset.language !== lang);
 document.documentElement.lang = lang;
 reader.setLanguage(lang);
 buttons.forEach(button => {
  button.setAttribute('aria-current',String(button.dataset.selectLanguage===lang));
  const destination = new URL(location.href);
  destination.searchParams.set('lang',button.dataset.selectLanguage);
  button.href = destination.href;
 });
 languageNav.setAttribute('aria-label',lang==='ko'?'본문 언어':'Reading language');
 document.querySelector('.skip-link').textContent = lang==='ko'?'본문 바로가기':'Skip to text';
 const sourceLabel = document.querySelector('[data-source-label]');
 if(sourceLabel) sourceLabel.textContent = sourceLabels[activeArticle.sourceKind][lang];
 if(activeArticle.id === 'awaken') document.title = activeArticle[lang];
 menu.querySelectorAll('[data-article-file]').forEach(link => {
  const destination = new URL(link.dataset.articleFile,location.href);
  destination.searchParams.set('lang',lang);
  link.href = destination.href;
 });
 labelMenu();
 const url = new URL(location.href);
 url.searchParams.set('lang',lang);
 history.replaceState(null,'',url);
 try{localStorage.setItem('reading-language',lang);}catch{}
 if(preservePosition){
  const previous = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = 'auto';
  scrollTo(0,wasAtTop?0:scrollY+current.getBoundingClientRect().top+fraction*current.offsetHeight-top);
  document.documentElement.style.scrollBehavior = previous;
 }
 update();
}
buttons.forEach(button => button.addEventListener('click',event => {
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
 event.preventDefault();
 selectLanguage(button.dataset.selectLanguage,true);
 toggleMenu(false);
}));
const requested = new URLSearchParams(location.search).get('lang');
let stored;
try{stored=localStorage.getItem('reading-language');}catch{}
selectLanguage(['ko','en'].includes(requested)?requested:location.pathname.endsWith('en.html')?'en':['ko','en'].includes(stored)?stored:document.documentElement.lang,false);
addEventListener('pageshow',() => {toggleMenu(false);update();});
if(document.fonts) document.fonts.ready.then(schedule);
update();
})();
