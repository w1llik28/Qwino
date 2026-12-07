const $ = selector => document.querySelector(selector);
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const savedList = (key, fallback = []) => { const value = read(key, fallback); return Array.isArray(value) ? value : fallback; };
const i18n = {
  cs: {
    assistant:'Asistent', bookmarks:'Záložky', history:'Historie', downloads:'Stahování', extensions:'Rozšíření', settings:'Nastavení',
    webAssistant:'Webový asistent', searchAddress:'Hledat nebo zadejte adresu', back:'Zpět', forward:'Vpřed', reload:'Obnovit stránku',
    addBookmark:'Přidat záložku', hidePanel:'Skrýt panel', newTab:'Nová karta', welcome:'Váš asistent na webu',
    welcomeText:'Zeptejte se na otevřenou stránku nebo nechte Qwino připravit konkrétní kroky.',
    suggestSummary:'Shrň stránku', suggestFind:'Najdi hlavní informace', suggestForm:'Vyplň formulář podle pokynů',
    prompt:'Napište Qwinoovi… (Enter odešle)', context:'Kontext stránky', submit:'Odeslat ↑', working:'Připravuji odpověď…',
    reviewHint:'Obsah stránky beru jako nedůvěryhodný. Navržené akce si před spuštěním zkontrolujte.',
    askTitle:'QWINO', proposed:'Navržené kroky', runPlan:'Spustit zkontrolovaný plán', noItems:'Zatím tu nic není.',
    remove:'Odebrat', open:'Otevřít', ollamaUrl:'Adresa Ollama', loadModels:'Načíst modely', loadingModels:'Připojuji…',
    ollamaHelp:'Ollama musí běžet lokálně. Nainstalujte ji a stáhněte model, například: ollama pull qwen3:8b',
    model:'Model', chooseModel:'Vyberte model', noModels:'Nejprve načtěte modely', appearance:'Vzhled',
    systemTheme:'Podle Windows', lightTheme:'Světlý', darkTheme:'Tmavý', language:'Jazyk', systemLanguage:'Podle Windows',
    czech:'Čeština', english:'English', timeout:'Časový limit AI (sekundy)', usePage:'Předávat AI text otevřené stránky',
    dataHeading:'Data prohlížení', clearHistory:'Vymazat historii prohlížení', resetSettings:'Obnovit výchozí nastavení',
    assistantPrivacy:'Text stránky se odešle pouze na nastavenou Ollama adresu. Qwino navržené kroky ukáže před jejich provedením.',
    connected:'Ollama je dostupná.', disconnected:'Ollama není dostupná.', noModelsFound:'Ollama běží, ale nemá stažený žádný model.',
    modelsLoaded:n=>`Načteno modelů: ${n}`, bookmarkAdded:'Záložka přidána.', bookmarkRemoved:'Záložka odebrána.',
    cannotBookmark:'Na této stránce nelze vytvořit záložku.', historyCleared:'Historie byla vymazána.', settingsReset:'Nastavení bylo obnoveno.',
    pageSummary:'Aktuální stránka', chooseModelError:'Otevřete Nastavení a načtěte nebo vyberte model Ollama.',
    pageReadError:'Nepodařilo se přečíst otevřenou stránku.', localPage:'Otevřená lokální stránka není dostupná jako webový kontext.',
    noReply:'Model nevrátil odpověď. Zkuste požadavek zopakovat.',
    errOllamaDown:'Ollama neodpovídá. Spusťte aplikaci Ollama a ověřte její adresu v Nastavení.',
    errTimeout:'Odpověď překročila časový limit. Zkuste menší nebo rychlejší model, případně prodlužte limit v Nastavení.',
    errNotFound:'Ollama nenašla tento model. Načtěte modely v Nastavení nebo spusťte například: ollama pull qwen3:8b',
    errServer:'Ollama nedokázala vytvořit odpověď. Zkontrolujte, zda má počítač dostatek paměti a zda je model stažený.',
    errAuth:'Ollama odmítla přístup. Tato verze očekává lokální Ollamu bez přihlašovacího klíče.', errRequest:'Ollama odmítla formát požadavku. Zkuste znovu načíst modely nebo vybrat jiný model.',
    errBadResponse:'Ollama vrátila nečitelnou odpověď. Zkuste požadavek znovu.',
    errGeneric:'Požadavek se nepodařilo dokončit.', badUrl:'Zadejte platnou adresu Ollama, například http://localhost:11434.',
    planFailed:'Plán se zastavil', actionDone:'Hotovo', newTabTitle:'Nová karta', closeTab:'Zavřít kartu',
    actionClick:text=>`Kliknout na „${text}“`, actionType:selector=>`Napsat do pole ${selector}`, actionNavigate:url=>`Otevřít ${url}`, actionScroll:amount=>`Posunout stránku (${amount})`,
    failedPage:'Stránku se nepodařilo načíst', bookmarksTitle:'ZÁLOŽKY', historyTitle:'NEDÁVNÉ STRÁNKY',
    downloadsTitle:'SOUBORY', settingsTitle:'NASTAVENÍ', assistantTitle:'QWINO ASSISTANT',
    timeStarted:'zahájeno', timeProgress:'stahuje se', timeCompleted:'dokončeno', timeCancelled:'zrušeno', timeInterrupted:'přerušeno',
    confirmClear:'Opravdu chcete vymazat historii prohlížení?', clearHistoryHelp:'Vymaže uložené adresy stránek. Záložky zůstanou zachované.',
    settingsHelp:'Volby se ukládají do tohoto uživatelského profilu Windows.'
    ,permissionNotice:'Ochrana soukromí: kamera, mikrofon a poloha jsou pro weby vždy automaticky zamítnuty.'
  },
  en: {
    assistant:'Assistant', bookmarks:'Bookmarks', history:'History', downloads:'Downloads', extensions:'Extensions', settings:'Settings',
    webAssistant:'Web assistant', searchAddress:'Search or enter address', back:'Back', forward:'Forward', reload:'Reload page',
    addBookmark:'Add bookmark', hidePanel:'Hide panel', newTab:'New tab', welcome:'Your assistant on the web',
    welcomeText:'Ask about the open page or have Qwino prepare a short action plan.',
    suggestSummary:'Summarize page', suggestFind:'Find key information', suggestForm:'Fill a form from my instructions',
    prompt:'Message Qwino… (Enter to send)', context:'Page context', submit:'Send ↑', working:'Preparing a response…',
    reviewHint:'Page content is treated as untrusted. Review suggested actions before running them.',
    askTitle:'QWINO', proposed:'Proposed actions', runPlan:'Run reviewed plan', noItems:'Nothing here yet.',
    remove:'Remove', open:'Open', ollamaUrl:'Ollama address', loadModels:'Load models', loadingModels:'Connecting…',
    ollamaHelp:'Ollama must be running locally. Install it and download a model, for example: ollama pull qwen3:8b',
    model:'Model', chooseModel:'Choose a model', noModels:'Load models first', appearance:'Appearance',
    systemTheme:'Follow Windows', lightTheme:'Light', darkTheme:'Dark', language:'Language', systemLanguage:'Follow Windows',
    czech:'Čeština', english:'English', timeout:'AI timeout (seconds)', usePage:'Send the open page text to AI',
    dataHeading:'Browsing data', clearHistory:'Clear browsing history', resetSettings:'Restore default settings',
    assistantPrivacy:'Page text is sent only to the configured Ollama address. Qwino shows proposed actions before running them.',
    connected:'Ollama is available.', disconnected:'Ollama is unavailable.', noModelsFound:'Ollama is running, but no models are installed.',
    modelsLoaded:n=>`Loaded ${n} model(s)`, bookmarkAdded:'Bookmark added.', bookmarkRemoved:'Bookmark removed.',
    cannotBookmark:'This page cannot be bookmarked.', historyCleared:'Browsing history cleared.', settingsReset:'Settings restored.',
    pageSummary:'Current page', chooseModelError:'Open Settings to load or choose an Ollama model.',
    pageReadError:'Could not read the open page.', localPage:'This local file cannot be used as web page context.',
    noReply:'The model returned no answer. Try sending your request again.',
    errOllamaDown:'Ollama did not respond. Start Ollama and check its address in Settings.',
    errTimeout:'The response timed out. Try a smaller or faster model, or increase the timeout in Settings.',
    errNotFound:'Ollama could not find this model. Load models in Settings or run: ollama pull qwen3:8b',
    errServer:'Ollama could not generate a response. Check available memory and confirm the model is installed.',
    errAuth:'Ollama refused access. This version expects a local Ollama server without an access key.', errRequest:'Ollama rejected the request format. Reload models or choose a different model.',
    errBadResponse:'Ollama returned an unreadable response. Try again.',
    errGeneric:'The request could not be completed.', badUrl:'Enter a valid Ollama address, such as http://localhost:11434.',
    planFailed:'Plan stopped', actionDone:'Done', newTabTitle:'New tab', closeTab:'Close tab',
    actionClick:text=>`Click “${text}”`, actionType:selector=>`Type in ${selector}`, actionNavigate:url=>`Open ${url}`, actionScroll:amount=>`Scroll page (${amount})`,
    failedPage:'Could not load page', bookmarksTitle:'BOOKMARKS', historyTitle:'RECENT PAGES',
    downloadsTitle:'FILES', settingsTitle:'SETTINGS', assistantTitle:'QWINO ASSISTANT',
    timeStarted:'started', timeProgress:'downloading', timeCompleted:'complete', timeCancelled:'cancelled', timeInterrupted:'interrupted',
    confirmClear:'Clear browsing history?', clearHistoryHelp:'Stored page addresses will be deleted. Bookmarks are kept.',
    settingsHelp:'Preferences are saved in this Windows user profile.', permissionNotice:'Privacy: camera, microphone, and location requests are always denied for websites.'
  }
};
const state = {
  tabs: [], activeId: null, panel: 'chat', busy: false, models: [], modelsLoaded: false, chat: [], downloads: [], extensions: [],
  bookmarks: savedList('jarvis.bookmarks'), history: savedList('jarvis.history'),
  theme: localStorage.getItem('jarvis.theme') || 'system',
  language: localStorage.getItem('jarvis.language') || 'system',
  model: localStorage.getItem('jarvis.model') || '',
  ollama: localStorage.getItem('jarvis.ollama') || 'http://localhost:11434',
  timeout: Math.max(30, Math.min(300, Number(localStorage.getItem('jarvis.timeout')) || 120)),
  usePage: localStorage.getItem('jarvis.usePage') !== 'false',
  githubRepo: localStorage.getItem('jarvis.githubRepo') || 'w1llik28/Qwino',
  homepage: localStorage.getItem('jarvis.homepage') || 'https://duckduckgo.com/'
  ,searchEngine: localStorage.getItem('jarvis.searchEngine') || 'duckduckgo'
};
let toastTimer;
let historyPersistTimer;
function persistHistory(){clearTimeout(historyPersistTimer);historyPersistTimer=setTimeout(()=>window.jarvis.saveHistory(state.history).catch(error=>console.error("History save failed",error)),500)}
function lang() { return state.language === 'system' ? (navigator.language.toLowerCase().startsWith('cs') ? 'cs' : 'en') : state.language; }
function t(key, ...args) { const value = i18n[lang()][key] ?? i18n.en[key] ?? key; return typeof value === 'function' ? value(...args) : value; }
function esc(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function toast(message) { const el = $('#toast'); el.textContent = message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 3800); }
function activeTab() { return state.tabs.find(tab => tab.id === state.activeId); }
function setAddress(url) { $('#address').value = url || ''; $('#back').disabled = !activeTab()?.canGoBack; $('#forward').disabled = !activeTab()?.canGoForward; }

function applyLanguage() {
  document.documentElement.lang = lang();
  $('#toggle-sidebar').title = lang()==='cs' ? 'Otevřít / zavřít Qwino (Ctrl+J)' : 'Open / close Qwino (Ctrl+J)';
  $('#address').placeholder = t('searchAddress');
  $('#back').title = t('back'); $('#forward').title = t('forward'); $('#reload').title = t('reload');
  $('#new-tab').title = `${t('newTab')} (Ctrl+T)`; $('#bookmark-current').title = t('addBookmark'); $('#close-sidebar').title = t('hidePanel');
  const labels = { chat:'assistant', bookmarks:'bookmarks', history:'history', downloads:'downloads', extensions:'extensions', settings:'settings' };
  document.querySelectorAll('.panel-tab').forEach(button => { button.querySelector('span').textContent = t(labels[button.dataset.panel]); });
  const label = { chat:['assistantTitle','webAssistant'], bookmarks:['bookmarksTitle','bookmarks'], history:['historyTitle','history'], downloads:['downloadsTitle','downloads'], extensions:['extensions','extensions'], settings:['settingsTitle','settings'] }[state.panel];
  $('#panel-eyebrow').textContent = t(label[0]); $('#panel-title').textContent = t(label[1]);
}
function applyTheme() {
  const dark = state.theme === 'dark' || (state.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.body.classList.toggle('theme-dark', dark); document.body.classList.toggle('theme-system', state.theme === 'system');
  window.QwinoBus?.setState('appearance', { dark, accent:getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() });
  window.jarvis?.saveSettings({ theme: state.theme }).catch(() => {});
}

function renderTabs() {
  const root = $('#tabs'); const newTabButton = $('#new-tab'); root.replaceChildren(); root.classList.toggle('many',state.tabs.length>=6); root.classList.toggle('crowded',state.tabs.length>=12);
  for (const tab of state.tabs) {
    const button = document.createElement('div'); button.className = `tab${tab.id === state.activeId ? ' active' : ''}${tab.pinned?' pinned':''}`; button.title = tab.url || tab.title; button.role = 'tab';button.tabIndex=0;button.setAttribute('aria-selected',String(tab.id===state.activeId));
    const icon = document.createElement('span'); icon.className = 'favicon'; icon.textContent = tab.loading ? '·' : (tab.title || 'J').trim().charAt(0).toUpperCase();
    const title = document.createElement('span'); title.className = 'tab-title'; title.textContent = tab.title || t('newTabTitle');
    const close = document.createElement('button'); close.type = 'button'; close.className = 'tab-close'; close.textContent = '×'; close.title = t('closeTab');
    close.addEventListener('click', event => { event.stopPropagation(); window.jarvis.closeTab(tab.id); });
    button.append(icon, title);
    if(tab.audible||tab.muted){const audio=document.createElement('button');audio.type='button';audio.className='tab-audio';audio.title=tab.muted?'Zapnout zvuk':'Ztlumit kartu';audio.textContent=tab.muted?'◖':'♪';audio.addEventListener('click',event=>{event.stopPropagation();window.jarvis.muteTab(tab.id)});button.append(audio)}
    button.append(close); button.addEventListener('click', () => window.jarvis.activateTab(tab.id));button.addEventListener('auxclick',event=>{if(event.button===1){event.preventDefault();window.jarvis.closeTab(tab.id)}});button.addEventListener('contextmenu',event=>{event.preventDefault();window.jarvis.showTabMenu(tab.id)}); root.append(button);
  }
  root.append(newTabButton);
}
function isBookmarked(url) { return state.bookmarks.some(item => item.url === url); }
function renderBookmarks() {
  const bar = $('#bookmark-bar'); bar.replaceChildren();
  state.bookmarks.slice(0, 12).forEach(bookmark => {
    const button = document.createElement('button'); button.className = 'bookmark-chip'; button.title = bookmark.url;
    const mark = document.createElement('b'); mark.textContent = '☆'; const label = document.createElement('span'); label.textContent = bookmark.title || bookmark.url;
    button.append(mark, label); button.addEventListener('click', () => window.jarvis.go(bookmark.url));
    button.addEventListener('contextmenu', event => { event.preventDefault(); removeBookmark(bookmark.url); }); bar.append(button);
  });
}
function removeBookmark(url) {
  state.bookmarks = state.bookmarks.filter(item => item.url !== url); localStorage.setItem('jarvis.bookmarks', JSON.stringify(state.bookmarks));
  renderBookmarks(); renderPanel(); toast(t('bookmarkRemoved'));
}
function toggleBookmark() {
  const tab = activeTab();
  if (!tab?.url || !/^https?:/i.test(tab.url)) return toast(t('cannotBookmark'));
  if (isBookmarked(tab.url)) removeBookmark(tab.url);
  else { state.bookmarks.unshift({ title: tab.title, url: tab.url, createdAt: Date.now() }); localStorage.setItem('jarvis.bookmarks', JSON.stringify(state.bookmarks)); renderBookmarks(); renderPanel(); toast(t('bookmarkAdded')); }
  $('#bookmark-current').textContent = isBookmarked(tab.url) ? '★' : '☆';
}
function rememberVisit(url, title) {
  if (!/^https?:/i.test(url)) return;
  state.history = [{ url, title: title || url, visitedAt: Date.now() }, ...state.history.filter(item => item.url !== url)].slice(0, 500);
  persistHistory(); if (state.panel === 'history') renderPanel();
}

function switchPanel(panel, open = true) {
  state.panel = panel; document.body.classList.toggle('sidebar-open', open); applyLanguage(); renderPanel(); window.jarvis.setSidebar(open);
  $('#toggle-sidebar').classList.toggle('active',open);window.QwinoBus?.setState('jarvis',{open,busy:state.busy,tabId:state.activeId});
  if (open && panel === 'settings' && !state.modelsLoaded) loadModels({ quiet: true });
  if (open && panel === 'downloads') window.jarvis.listDownloads().then(items=>{state.downloads=items;renderPanel()});
}
function initChat() {
  const root = $('#panel-content');
  root.innerHTML = `<div class="chat-scroll"><section class="welcome"><div class="welcome-icon">J</div><h2>${esc(t('welcome'))}</h2><p>${esc(t('welcomeText'))}</p><div class="suggestion-row"><button class="suggestion" data-prompt="${esc(t('suggestSummary'))}">${esc(t('suggestSummary'))}</button><button class="suggestion" data-prompt="${esc(t('suggestFind'))}">${esc(t('suggestFind'))}</button><button class="suggestion" data-prompt="${esc(t('suggestForm'))}">${esc(t('suggestForm'))}</button></div></section><div id="messages"></div></div><div class="chat-compose"><div class="compose-box"><textarea id="prompt" placeholder="${esc(t('prompt'))}"></textarea><div class="compose-footer"><label class="context-toggle"><input id="use-context" type="checkbox" ${state.usePage?'checked':''}> ${esc(t('context'))}</label><div><button id="send" class="send-button">${esc(t('submit'))}</button></div></div></div><div class="hint">${esc(t('reviewHint'))}</div></div>`;
  root.querySelectorAll('.suggestion').forEach(button => button.addEventListener('click', () => { $('#prompt').value = button.dataset.prompt; $('#prompt').focus(); }));
  $('#send').addEventListener('click',()=>state.busy?window.jarvis.stopAI():sendPrompt());
  $('#prompt').addEventListener('keydown', event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); sendPrompt(); } });
  $('#use-context').addEventListener('change', event => { state.usePage = event.target.checked; localStorage.setItem('jarvis.usePage', String(state.usePage)); });
  for (const message of state.chat) drawMessage(message);
}
function drawMessage(message) {
  const root = $('#messages'); if (!root) return;
  const bubble = document.createElement('article'); bubble.className = `message ${message.role}`;
  if (message.role === 'assistant') { const meta = document.createElement('div'); meta.className = 'message-meta'; meta.textContent = 'QWINO'; bubble.append(meta); }
  const content = document.createElement('div'); content.textContent = message.text; bubble.append(content);
  if (message.actions?.length) {
    const plan = document.createElement('section'); plan.className = 'action-plan';
    const label = document.createElement('strong'); label.textContent = t('proposed'); const list = document.createElement('ol'); list.className = 'action-list';
    for (const action of message.actions) { const item = document.createElement('li'); item.textContent = action.type === 'clickText' ? t('actionClick',action.text) : action.type === 'typeInto' ? t('actionType',action.selector) : action.type === 'navigate' ? t('actionNavigate',action.url) : t('actionScroll',action.amount); list.append(item); }
    const run = document.createElement('button'); run.className = 'run-actions'; run.textContent = t('runPlan');
    run.addEventListener('click', async () => {
      const sensitive=message.actions.some(action=>action.type==='clickText'&&/(submit|send|purchase|pay|delete|confirm|order|odeslat|koupit|plat|smaz|objednat|zaplat)/i.test(action.text));
      if(sensitive&&!confirm('Tento krok může odeslat formulář, provést platbu nebo smazat obsah. Opravdu ho chcete spustit?'))return;
      run.disabled = true; run.textContent = t('working');state.busy=true;$('#toggle-sidebar').classList.add('working');window.QwinoBus?.setState('jarvis',{open:true,busy:true,tabId:state.activeId});
      try { const result = await window.jarvis.runActions(message.actions); addMessage('assistant', `${t('actionDone')}: ${result.join(' ')}`); }
      catch (error) { addMessage('error', `${t('planFailed')}: ${errorText(error)}`); }
      finally { state.busy=false;$('#toggle-sidebar').classList.remove('working');window.QwinoBus?.setState('jarvis',{open:document.body.classList.contains('sidebar-open'),busy:false,tabId:state.activeId});run.textContent = t('actionDone'); }
    });
    plan.append(label, list, run); bubble.append(plan);
  }
  root.append(bubble); $('.chat-scroll').scrollTop = $('.chat-scroll').scrollHeight;
}
function addMessage(role, text, actions = []) {
  const item = { role, text, actions }; state.chat.push(item); state.chat = state.chat.slice(-40);
  drawMessage(item);
}
function errorText(error) {
  const message = String(error?.message || '').toLowerCase();
  if (error?.name === 'TimeoutError' || error?.name === 'AbortError' || message.includes('timed out') || message.includes('timeout')) return t('errTimeout');
  if (message.includes('local-page-context-error')) return t('localPage');
  if (message.includes('page-context-error')) return t('pageReadError');
  if (message.includes('ollama-network-error') || message.includes('econnrefused') || message.includes('failed to fetch') || message.includes('fetch failed') || message.includes('networkerror')) return t('errOllamaDown');
  if (message.includes('ollama-http-5') || message.includes('out of memory')) return t('errServer');
  if (message.includes('ollama-model-not-found')) return t('errNotFound');
  if (message.includes('ollama-http-401') || message.includes('ollama-http-403')) return t('errAuth');
  if (message.includes('ollama-http-400') || message.includes('ollama-http-422')) return t('errRequest');
  if (message.includes('model') && (message.includes('not found') || message.includes('pull'))) return t('errNotFound');
  if (message.includes('ollama-http-404')) return t('errNotFound');
  if (message.includes('ai-cancelled')) return lang()==='cs'?'Požadavek byl zastaven.':'Request stopped.';
  if (message.includes('invalid-ollama-response')) return t('errBadResponse');
  return error?.message || t('errGeneric');
}
async function sendPrompt() {
  if (state.busy) return;
  const prompt = $('#prompt')?.value.trim(); if (!prompt) return;
  const usePage = $('#use-context')?.checked ?? state.usePage;
  addMessage('user', prompt); $('#prompt').value = ''; state.busy = true; $('#toggle-sidebar').classList.add('working');window.QwinoBus?.setState('jarvis',{open:true,busy:true,tabId:state.activeId}); $('#send').disabled = false; $('#send').textContent='STOP';$('#send').classList.add('is-stop');
  const pending = document.createElement('div'); pending.className = 'message assistant pending'; pending.id = 'pending'; pending.textContent = t('working'); $('#messages').append(pending);
  try {
    if (!state.modelsLoaded) { const connected = await loadModels({ quiet: true }); if (!connected) throw new Error(t('errOllamaDown')); }
    if (!state.model && state.models.length) { state.model = state.models[0]; localStorage.setItem('jarvis.model', state.model); }
    if (!state.model) throw new Error(state.modelsLoaded ? t('noModelsFound') : t('chooseModelError'));
    const result = await window.jarvis.ask({ baseUrl: state.ollama, model: state.model, prompt, usePage, timeoutMs: state.timeout * 1000, language: lang(), history: state.chat.slice(-13) });
    $('#pending')?.remove(); addMessage('assistant', result.reply, result.actions);
  } catch (error) { $('#pending')?.remove(); addMessage('error', errorText(error)); }
  finally { state.busy = false; $('#toggle-sidebar').classList.remove('working');window.QwinoBus?.setState('jarvis',{open:document.body.classList.contains('sidebar-open'),busy:false,tabId:state.activeId}); if ($('#send')) { $('#send').disabled = false; $('#send').textContent = t('submit');$('#send').classList.remove('is-stop'); } }
}

function makeRow(title, subtitle, buttonText, action) {
  const row = document.createElement('div'); row.className = 'list-row'; const main = document.createElement('div'); main.className = 'list-main';
  const heading = document.createElement('a'); heading.href = '#'; heading.className = 'list-title'; heading.textContent = title;
  const sub = document.createElement('span'); sub.className = 'list-sub'; sub.textContent = subtitle;
  heading.addEventListener('click', event => { event.preventDefault(); action?.open?.(); }); main.append(heading, sub); row.append(main);
  if (buttonText) { const button = document.createElement('button'); button.className = 'list-action'; button.textContent = buttonText; button.addEventListener('click', () => action?.button?.()); row.append(button); }
  return row;
}
async function openDownloadedFile(item) {
  try {
    const result = await window.jarvis.openDownload(item.id);
    if (!result?.ok) toast(result?.error || (lang()==='cs' ? 'Stažený soubor se nepodařilo otevřít.' : 'Could not open the downloaded file.'));
  } catch (error) {
    toast(error?.message || (lang()==='cs' ? 'Stažený soubor se nepodařilo otevřít.' : 'Could not open the downloaded file.'));
  }
}
function renderList(items, kind) {
  const root = document.createElement('div'); root.className = 'list-panel';
  if (!items.length) { const empty = document.createElement('div'); empty.className = 'empty-state'; empty.textContent = t('noItems'); root.append(empty); return root; }
  for (const item of items) {
    if (kind === 'bookmarks') root.append(makeRow(item.title || item.url, item.url, t('remove'), { open: () => window.jarvis.go(item.url), button: () => removeBookmark(item.url) }));
    if (kind === 'history') root.append(makeRow(item.title || item.url, new Date(item.visitedAt).toLocaleString(lang()), '×', { open: () => window.jarvis.go(item.url), button: () => { state.history = state.history.filter(x => x !== item); persistHistory(); renderPanel(); } }));
    if (kind === 'downloads') {
      const stateLabel = ({started:t('timeStarted'),progressing:t('timeProgress'),completed:t('timeCompleted'),cancelled:t('timeCancelled'),interrupted:t('timeInterrupted')})[item.state] || item.state;
      const progress = item.total ? ` · ${Math.round(item.received / item.total * 100)}%` : '';
      const warning = item.warning ? (lang()==='cs'?' · Spustitelný soubor':' · Executable file') : '';
      const isComplete = item.state === 'completed';
      root.append(makeRow(item.filename, `${stateLabel}${progress}${warning}`, isComplete ? t('open') : '', isComplete ? { open: () => openDownloadedFile(item), button: () => openDownloadedFile(item) } : {}));
      const row = root.lastElementChild;
      if(['started','progressing','interrupted'].includes(item.state)){const meter=document.createElement('div');meter.className=`download-progress${item.total?'':' is-indeterminate'}`;const percent=item.total?Math.min(100,Math.round(item.received/item.total*100)):0;meter.setAttribute('aria-label',item.total?`${percent}%`:t('timeProgress'));const fill=document.createElement('span');fill.style.width=item.total?`${percent}%`:'38%';meter.append(fill);row.append(meter)}
      if (['started','progressing','interrupted'].includes(item.state)) { const ctl=document.createElement('button');ctl.className='list-action';ctl.textContent=item.paused||item.state==='interrupted'?'▶':'Ⅱ';ctl.title=item.paused||item.state==='interrupted'?'Pokračovat':'Pozastavit';ctl.onclick=()=>window.jarvis.controlDownload(item.id,item.paused||item.state==='interrupted'?'resume':'pause');row.append(ctl);const cancel=document.createElement('button');cancel.className='list-action';cancel.textContent='×';cancel.title='Zrušit';cancel.onclick=()=>window.jarvis.controlDownload(item.id,'cancel');row.append(cancel); } if(item.warning&&item.path&&item.state==='completed'){const del=document.createElement('button');del.className='list-action';del.textContent='Smazat';del.onclick=async()=>{if(confirm('Tento soubor může být spustitelný nebo skript. Smazat stažený soubor?')){await window.jarvis.deleteDownload(item.id);renderPanel()}};row.append(del)}
    }
  }
  if (kind === 'history') {
    const tools=document.createElement('div');tools.className='history-tools';
    tools.innerHTML='<input class="field" id="history-from" type="date" aria-label="Od data"><input class="field" id="history-to" type="date" aria-label="Do data"><button class="secondary-button" id="history-range">Smazat rozsah</button><button class="secondary-button" id="history-clear">Smazat vše</button>';
    root.prepend(tools);
    tools.querySelector('#history-clear').onclick=()=>{if(confirm(t('confirmClear'))){state.history=[];persistHistory();renderPanel()}};
    tools.querySelector('#history-range').onclick=()=>{const from=tools.querySelector('#history-from').value,to=tools.querySelector('#history-to').value;if(!from&&!to)return toast('Zvolte datum od nebo do.');const lo=from?new Date(`${from}T00:00:00`).getTime():-Infinity,hi=to?new Date(`${to}T23:59:59`).getTime():Infinity;state.history=state.history.filter(x=>x.visitedAt<lo||x.visitedAt>hi);persistHistory();renderPanel()};
  }
  return root;
}
async function renderExtensions(){
  const root=$('#panel-content');root.innerHTML='<div class="settings"><p class="setting-help">Rozšíření běží v izolované Chromium session. Instalujte jen rozšíření, kterým důvěřujete.</p><div class="setting-line"><button class="primary-button" id="extension-folder">Načíst složku</button><button class="secondary-button" id="extension-import">Import ZIP / CRX</button><button class="secondary-button" id="extension-store">Chrome Web Store</button></div><div id="extension-list"></div></div>';
  const draw=items=>{state.extensions=items;const list=$('#extension-list');list.replaceChildren();if(!items.length){list.innerHTML='<div class="empty-state">Žádná rozšíření nejsou přidána.</div>';return}for(const ext of items){const row=makeRow(ext.name||ext.id,ext.error||ext.path, 'Odebrat',{button:async()=>{state.extensions=await window.jarvis.removeExtension(ext.id);draw(state.extensions)}});const toggle=document.createElement('input');toggle.type='checkbox';toggle.checked=ext.enabled;toggle.title='Povoleno';toggle.onchange=async()=>draw(await window.jarvis.setExtensionEnabled(ext.id,toggle.checked));row.prepend(toggle);list.append(row)}};
  $('#extension-folder').onclick=async()=>{try{draw(await window.jarvis.addExtension())}catch(e){toast(e.message)}};$('#extension-import').onclick=async()=>{try{draw(await window.jarvis.importExtension())}catch(e){toast(e.message)}};$('#extension-store').onclick=()=>window.jarvis.openExternal('https://chromewebstore.google.com/');draw(await window.jarvis.listExtensions());
}
function renderSettings() {
  const root=$('#panel-content');
  root.innerHTML=`<div class="settings">
    <section class="setting-group"><label class="setting-label" for="ollama-url">${esc(t('ollamaUrl'))}</label><div class="setting-line"><input id="ollama-url" class="field" value="${esc(state.ollama)}"><button id="check-ollama" class="secondary-button">${esc(t('loadModels'))}</button></div><p class="setting-help">${esc(t('ollamaHelp'))}</p><p id="ollama-status" class="setting-status" aria-live="polite"></p></section>
    <section class="setting-group"><label class="setting-label" for="model">${esc(t('model'))}</label><select id="model" class="select-field"><option value="">${esc(state.models.length?t('chooseModel'):t('noModels'))}</option>${state.models.map(model=>`<option value="${esc(model)}" ${model===state.model?'selected':''}>${esc(model)}</option>`).join('')}</select></section>
    <section class="setting-group"><label class="setting-label" for="language">${esc(t('language'))}</label><select id="language" class="select-field"><option value="system" ${state.language==='system'?'selected':''}>${esc(t('systemLanguage'))}</option><option value="cs" ${state.language==='cs'?'selected':''}>${esc(t('czech'))}</option><option value="en" ${state.language==='en'?'selected':''}>${esc(t('english'))}</option></select></section>
    <section class="setting-group"><label class="setting-label" for="theme">${esc(t('appearance'))}</label><select id="theme" class="select-field"><option value="system" ${state.theme==='system'?'selected':''}>${esc(t('systemTheme'))}</option><option value="light" ${state.theme==='light'?'selected':''}>${esc(t('lightTheme'))}</option><option value="dark" ${state.theme==='dark'?'selected':''}>${esc(t('darkTheme'))}</option></select></section>
    <section class="setting-group"><label class="setting-label" for="timeout">${esc(t('timeout'))}</label><input id="timeout" class="field" type="number" min="30" max="300" step="15" value="${state.timeout}"></section>
    <section class="setting-group"><label class="setting-label" for="homepage">Úvodní stránka</label><input id="homepage" class="field" value="${esc(state.homepage)}"><p class="setting-help">Adresa otevřená po stisku +.</p></section>
    <section class="setting-group"><label class="setting-label" for="search-engine">Vyhledávač</label><select id="search-engine" class="select-field"><option value="duckduckgo" ${state.searchEngine==='duckduckgo'?'selected':''}>DuckDuckGo</option><option value="google" ${state.searchEngine==='google'?'selected':''}>Google</option><option value="bing" ${state.searchEngine==='bing'?'selected':''}>Bing</option></select></section>
    <section class="setting-group"><label class="setting-label" for="github-repo">GitHub Releases repozitář</label><div class="setting-line"><input id="github-repo" class="field" value="${esc(state.githubRepo)}"><button id="check-updates" class="secondary-button">Zkontrolovat</button></div><p id="update-status" class="setting-help"></p></section>
    <section class="setting-group"><label class="context-toggle"><input id="use-page-setting" type="checkbox" ${state.usePage?'checked':''}> ${esc(t('usePage'))}</label></section>
    <section class="setting-group"><label class="setting-label">${esc(t('dataHeading'))}</label><button id="clear-history" class="secondary-button">${esc(t('clearHistory'))}</button><p class="setting-help">${esc(t('clearHistoryHelp'))}</p></section>
    <section class="setting-group"><button id="reset-settings" class="secondary-button">${esc(t('resetSettings'))}</button></section><div class="callout">${esc(t('assistantPrivacy'))}<br>${esc(t('settingsHelp'))}<br><br>${esc(t('permissionNotice'))}</div></div>`;
  $('#ollama-url').addEventListener('change',event=>{try{state.ollama=normalizeBase(event.target.value);localStorage.setItem('jarvis.ollama',state.ollama);state.modelsLoaded=false;loadModels({quiet:true})}catch(error){toast(errorText(error));event.target.value=state.ollama}});
  $('#check-ollama').addEventListener('click',()=>loadModels());$('#model').addEventListener('change',event=>{state.model=event.target.value;localStorage.setItem('jarvis.model',state.model)});
  $('#language').addEventListener('change',event=>{state.language=event.target.value;localStorage.setItem('jarvis.language',state.language);applyLanguage();renderPanel()});
  $('#theme').addEventListener('change',event=>{state.theme=event.target.value;localStorage.setItem('jarvis.theme',state.theme);applyTheme()});
  $('#homepage').addEventListener('change',event=>{try{const url=new URL(event.target.value);if(!['http:','https:'].includes(url.protocol))throw Error();state.homepage=url.href;localStorage.setItem('jarvis.homepage',state.homepage)}catch{event.target.value=state.homepage;toast('Zadejte platnou adresu HTTP nebo HTTPS.')}});
  $('#search-engine').addEventListener('change',event=>{state.searchEngine=event.target.value;localStorage.setItem('jarvis.searchEngine',state.searchEngine);window.jarvis.saveSettings({searchEngine:state.searchEngine})});
  $('#github-repo').addEventListener('change',event=>{state.githubRepo=event.target.value.trim()||'w1llik28/Qwino';localStorage.setItem('jarvis.githubRepo',state.githubRepo);window.jarvis.saveSettings({githubRepo:state.githubRepo})});
  $('#check-updates').addEventListener('click',()=>checkForUpdates(false));checkForUpdates(true);
  $('#timeout').addEventListener('change',event=>{state.timeout=Math.max(30,Math.min(300,Number(event.target.value)||120));event.target.value=state.timeout;localStorage.setItem('jarvis.timeout',String(state.timeout))});
  $('#use-page-setting').addEventListener('change',event=>{state.usePage=event.target.checked;localStorage.setItem('jarvis.usePage',String(state.usePage))});
  $('#clear-history').addEventListener('click',()=>{if(confirm(t('confirmClear'))){state.history=[];persistHistory();renderPanel();toast(t('historyCleared'))}});
  $('#reset-settings').addEventListener('click',()=>{for(const key of ['jarvis.theme','jarvis.language','jarvis.model','jarvis.ollama','jarvis.timeout','jarvis.usePage','jarvis.homepage','jarvis.githubRepo','jarvis.searchEngine'])localStorage.removeItem(key);state.theme='system';state.language='system';state.model='';state.ollama='http://localhost:11434';state.timeout=120;state.usePage=true;state.homepage='https://duckduckgo.com/';state.searchEngine='duckduckgo';state.githubRepo='w1llik28/Qwino';state.models=[];state.modelsLoaded=false;window.jarvis.saveSettings({theme:'system',githubRepo:state.githubRepo,searchEngine:'duckduckgo'});applyTheme();applyLanguage();renderPanel();loadModels({quiet:true});toast(t('settingsReset'))});
}function normalizeBase(value) {
  try { const url = new URL(value.trim()); if (!['http:','https:'].includes(url.protocol)) throw new Error(); return url.origin; }
  catch { throw new Error(t('badUrl')); }
}
async function loadModels({ quiet = false } = {}) {
  const button = $('#check-ollama'); const status = $('#ollama-status');
  if (button) { button.disabled = true; button.textContent = t('loadingModels'); }
  if (status) { status.textContent = ''; status.className = 'setting-status'; }
  try {
    state.ollama = normalizeBase($('#ollama-url')?.value || state.ollama); localStorage.setItem('jarvis.ollama', state.ollama);
    const connection = await window.jarvis.ollamaModels(state.ollama); state.models = connection.models; state.ollama=connection.baseUrl;localStorage.setItem('jarvis.ollama',state.ollama);if($('#ollama-url'))$('#ollama-url').value=state.ollama;
    state.modelsLoaded = true;
    if (!state.models.includes(state.model)) state.model = '';
    if (!state.model && state.models.length) state.model = state.models[0];
    if (state.model) localStorage.setItem('jarvis.model', state.model);
    if (status) { status.textContent = state.models.length ? t('connected') : t('noModelsFound'); status.className = `setting-status ${state.models.length?'good':'warn'}`; }
    if (!quiet) toast(t('modelsLoaded', state.models.length));
    const select = $('#model');
    if (select) {
      select.replaceChildren();
      const placeholder = document.createElement('option'); placeholder.value=''; placeholder.textContent=t(state.models.length?'chooseModel':'noModels'); select.append(placeholder);
      for (const model of state.models) { const option=document.createElement('option'); option.value=model; option.textContent=model; option.selected=model===state.model; select.append(option); }
    }
    return true;
  } catch (error) {
    state.modelsLoaded = false;
    const message = error?.name === 'TimeoutError' ? t('errOllamaDown') : errorText(error);
    if (status) { status.textContent = message; status.className = 'setting-status error'; }
    if (!quiet) toast(message);
    return false;
  } finally { if ($('#check-ollama')) { $('#check-ollama').disabled = false; $('#check-ollama').textContent = t('loadModels'); } }
}
async function checkForUpdates(silent=true){
  const out=$('#update-status'),indicator=$('#update-indicator');if(out)out.textContent='Kontroluji GitHub Releases…';
  try{const release=await window.jarvis.checkUpdates();if(release.updateAvailable){indicator.hidden=false;indicator.title=`Je dostupné ${release.name||release.version}`;if(out){out.textContent=`Nové vydání ${release.name||release.version}: ${release.notes.slice(0,600)}`;const link=document.createElement('button');link.className='list-action';link.textContent='Otevřít vydání';link.onclick=()=>window.jarvis.openExternal(release.url);out.append(' ',link);const asset=release.assets.find(x=>/\.exe$/i.test(x.name));if(asset){const download=document.createElement('button');download.className='primary-button';download.textContent='Stáhnout instalátor';download.onclick=()=>window.jarvis.openExternal(asset.url);out.append(' ',download)}}}else{indicator.hidden=true;if(out)out.textContent=release.fallback?(release.prereleaseOnly?'Předběžné vydání ignoruji; nabídnu až novější stabilní verzi.':'Zatím není stabilní vydání. Otevřete stránku Releases.'):`Používáte aktuální vydání (${release.version}).`;if(out&&release.url){const link=document.createElement('button');link.className='list-action';link.textContent='Otevřít Releases';link.onclick=()=>window.jarvis.openExternal(release.url);out.append(' ',link)}}return release}catch(error){if(out)out.textContent=error.message;if(!silent)toast(error.message);return null}
}function renderPanel() {
  const root = $('#panel-content'); if (!root) return;
  if (state.panel === 'chat') { if (!root.querySelector('.chat-scroll')) initChat(); return; }
  if (state.panel === 'settings') { renderSettings(); return; }
  if (state.panel === 'extensions') { renderExtensions(); return; }
  root.replaceChildren(renderList(state.panel === 'bookmarks' ? state.bookmarks : state.panel === 'history' ? state.history : state.downloads, state.panel));
}

$('#address-form').addEventListener('submit', async event => { event.preventDefault(); try { await window.jarvis.go($('#address').value); $('#address').blur(); } catch (error) { toast(errorText(error)); } });
$('#back').addEventListener('click', () => window.jarvis.back()); $('#forward').addEventListener('click', () => window.jarvis.forward()); $('#reload').addEventListener('click', () => window.jarvis.reload());
$('#new-tab').addEventListener('click', () => window.jarvis.createTab()); $('#bookmark-current').addEventListener('click', toggleBookmark);
$('#toggle-sidebar').addEventListener('click', () => document.body.classList.contains('sidebar-open') ? switchPanel(state.panel, false) : switchPanel('chat'));
$('#close-sidebar').addEventListener('click', () => switchPanel(state.panel, false)); $('#settings-quick').addEventListener('click', () => switchPanel('settings'));
document.querySelectorAll('.panel-tab').forEach(button => button.addEventListener('click', () => switchPanel(button.dataset.panel)));
$('#address').addEventListener('focus', event => event.target.select());

window.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'l') { event.preventDefault(); $('#address').focus(); }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 't') { event.preventDefault(); window.jarvis.createTab(); }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'w') { event.preventDefault(); if (state.activeId) window.jarvis.closeTab(state.activeId); }
  if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 't') { event.preventDefault(); window.jarvis.restoreClosedTab(); }
  if ((event.ctrlKey||event.metaKey) && event.key.toLowerCase()==='f'){event.preventDefault();const q=prompt('Najít na stránce:');if(q)window.jarvis.findInPage(q)}
  if ((event.ctrlKey||event.metaKey) && event.key.toLowerCase()==='j'){event.preventDefault();switchPanel('chat',!document.body.classList.contains('sidebar-open'))}
  if ((event.ctrlKey||event.metaKey) && event.key===','){event.preventDefault();switchPanel('settings')}
  if ((event.ctrlKey||event.metaKey) && event.shiftKey && event.key.toLowerCase()==='b'){event.preventDefault();$('#bookmark-bar').hidden=!$('#bookmark-bar').hidden}
  if (event.ctrlKey && event.shiftKey && event.key === 'Escape') { event.preventDefault(); window.jarvis.stopAI(); }
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'b') { event.preventDefault(); switchPanel('bookmarks'); }
});
window.jarvis.on('tabs:changed', data => { state.tabs = data.tabs; state.activeId = data.activeId;window.QwinoBus?.setState('tabs',data);window.QwinoBus?.emit('tabs:changed',data); renderTabs(); const tab=activeTab(); setAddress(tab?.url); $('#bookmark-current').textContent=isBookmarked(tab?.url)?'★':'☆'; });
window.jarvis.on('tab:focused', tab => { state.activeId=tab.id; setAddress(tab.url); $('#bookmark-current').textContent=isBookmarked(tab.url)?'★':'☆'; });
window.jarvis.on('tab:navigated', data => { const tab=state.tabs.find(item=>item.id===data.id); if(tab){tab.url=data.url;tab.title=data.title||tab.title} if(data.id===state.activeId){setAddress(data.url);$('#bookmark-current').textContent=isBookmarked(data.url)?'★':'☆'} rememberVisit(data.url,data.title);renderTabs(); });
window.jarvis.on('tab:loading', data => { const tab=state.tabs.find(item=>item.id===data.id); if(tab)tab.loading=data.loading;renderTabs(); });
window.jarvis.on('tab:error', data => toast(`${t('failedPage')}: ${data.message}`));
let downloadNoticeTimer;
function updateDownloadIndicator(){const active=state.downloads.filter(x=>['started','progressing'].includes(x.state)||(x.state==='interrupted'&&x.paused));const button=$('#download-indicator');if(!button)return;if(active.length){clearTimeout(downloadNoticeTimer);button.hidden=false;button.dataset.state='active';button.querySelector('.download-ring').hidden=false;const total=active.reduce((sum,x)=>sum+(x.total||0),0),received=active.reduce((sum,x)=>sum+(x.received||0),0),percent=total?Math.round(received/total*100):0;$('#download-indicator-label').textContent=total?`${percent}%`:`${active.length}…`;button.title=active.length===1?`Stahuji ${active[0].filename} (${percent}%)`:`Stahuji ${active.length} soubory`;button.style.setProperty('--download-progress',`${percent}%`);return}const latest=state.downloads.find(x=>['completed','cancelled','interrupted'].includes(x.state));if(!latest){button.hidden=true;return}button.hidden=false;button.dataset.state=latest.state==='completed'?'complete':'error';button.querySelector('.download-ring').hidden=true;$('#download-indicator-label').textContent=latest.state==='completed'?'✓':'×';button.title=latest.state==='completed'?`Staženo: ${latest.filename}`:`Stahování selhalo: ${latest.filename}`;clearTimeout(downloadNoticeTimer);downloadNoticeTimer=setTimeout(()=>{if(!state.downloads.some(x=>['started','progressing'].includes(x.state)||(x.state==='interrupted'&&x.paused)))button.hidden=true},1900)}
$('#download-indicator').addEventListener('click',()=>switchPanel('downloads'));
window.jarvis.on('download:changed', data => { const previous=state.downloads.find(item=>item.id===data.id);const index=state.downloads.findIndex(item=>item.id===data.id);if(index>=0)state.downloads[index]=data;else state.downloads.unshift(data);window.QwinoBus?.setState('downloads',state.downloads);window.QwinoBus?.emit('downloads:changed',data);updateDownloadIndicator();if(data.state==='started'&&!previous)toast(`Stahování zahájeno: ${data.filename}`);if(data.state==='completed'&&previous?.state!=='completed')toast(`Staženo: ${data.filename}`);if(data.state==='interrupted'&&!data.paused)toast(`Stahování přerušeno: ${data.filename}`);if(state.panel==='downloads')renderPanel(); });
window.jarvis.on('appearance:changed', appearance=>{document.documentElement.style.setProperty('--windows-accent',appearance.accent);document.documentElement.style.setProperty('--accent-soft',`color-mix(in srgb, ${appearance.accent} 13%, transparent)`);if(state.theme==='system')document.body.classList.toggle('theme-dark',appearance.dark);window.QwinoBus?.setState('appearance',appearance)});
window.jarvis.on('jarvis:selection', text=>{switchPanel('chat');$('#prompt')?.focus();if($('#prompt'))$('#prompt').value=`Vysvětli tento výběr:\n${text}`});
window.jarvis.on('page:find-request',()=>{const q=prompt('Najít na stránce:');if(q)window.jarvis.findInPage(q)});
window.jarvis.on('shortcut:find',()=>{const q=prompt('Najít na stránce:');if(q)window.jarvis.findInPage(q)});
window.jarvis.on('shortcut:jarvis',()=>switchPanel('chat',!document.body.classList.contains('sidebar-open')));
window.jarvis.on('shortcut:settings',()=>switchPanel('settings'));
window.jarvis.on('shortcut:bookmarkbar',()=>$('#bookmark-bar').hidden=!$('#bookmark-bar').hidden);
window.jarvis.on('shortcut:escape',()=>{if(state.busy)window.jarvis.stopAI();else if(document.body.classList.contains('sidebar-open'))switchPanel(state.panel,false)});
window.jarvis.on('ui:toast',message=>toast(message));
window.QwinoBus?.setState('tabs',state.tabs);
window.jarvis.appearance().then(appearance=>{document.documentElement.style.setProperty('--windows-accent',appearance.accent);document.documentElement.style.setProperty('--accent-soft',`color-mix(in srgb, ${appearance.accent} 13%, transparent)`);if(state.theme==='system')document.body.classList.toggle('theme-dark',appearance.dark)}).catch(()=>{});
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if(state.theme==='system')applyTheme(); });
applyTheme(); applyLanguage(); renderBookmarks(); renderPanel();
window.jarvis.loadHistory().then(items=>{if(Array.isArray(items)){const legacy=state.history;state.history=items;if(!items.length&&legacy.length){localStorage.removeItem('jarvis.history')}if(items.length)localStorage.removeItem('jarvis.history');if(state.panel==='history')renderPanel()}}).catch(error=>console.error('History load failed',error));
setTimeout(()=>checkForUpdates(true),2500);



















