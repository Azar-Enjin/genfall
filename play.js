// The launcher opened this page. Whoever is signed in here is handed over to it, on this same computer and nowhere else.
const at = document.getElementById('acc'), num = (v, r) => typeof v === 'string' && r.test(v) ? v : '';
if (came.has('p')) { BOX.set('gf.play', { p: came.get('p'), s: came.get('s'), c: came.get('c') }, sessionStorage); history.replaceState(null, '', location.pathname + location.search); }
const w = BOX.get('gf.play', sessionStorage), port = num(w?.p, /^\d{4,5}$/), st = num(w?.s, /^[\w-]{24}$/), ch = num(w?.c, /^[\w-]{43}$/), good = +port > 1023 && +port < 65536 && st && ch && window.top === window; let user = '', step = 'wait', fault = '', t = 0;
function draw() {
  const T = x => el('h2', { textContent: x }), P = x => el('p', { textContent: x });
  if (step === 'none') return at.replaceChildren(T(W('Open the game', 'افتح اللعبة')), P(W('The game opens this page by itself when it needs you to sign in.', 'اللعبة بتفتح الصفحة دي لوحدها لما تحتاج تدخل.')), el('a', { className: 'go', href: 'index.html' }, el('span', { textContent: W('Get the game', 'هات اللعبة') })));
  if (step === 'door') { const d = el('div', { className: 'door' }); at.replaceChildren(T(need ? W('One last thing', 'آخر حاجة') : W('Sign in to play', 'ادخل عشان تلعب')), d); door(d, 'play', m => { user = m.user; hand(); }); return; }
  if (step === 'hand') return at.replaceChildren(el('h2', { textContent: user, className: 'as', lang: 'en', dir: 'ltr' }), P(W('Opening the game with this account', 'بنفتح اللعبة بالحساب ده')), el('i', { className: 'bar' }), lk(W('Use another account', 'ادخل بحساب تاني'), async () => { clearTimeout(t); try { await ask('out'); } catch { /* gone */ } BOX.set('gf.web', null); chip(); step = 'door'; draw(); }));
  if (step === 'bad') return at.replaceChildren(T(W('Try again', 'جرّب تاني')), P(fault));
  at.replaceChildren(T(W('One moment', 'ثانية واحدة')));
}
function hand() { step = 'hand'; draw(); t = setTimeout(async () => { try { const r = await ask('link', { c: ch }); BOX.set('gf.play', null, sessionStorage); location.replace(`http://127.0.0.1:${port}/?` + new URLSearchParams({ state: st, code: r.k })); } catch (e) { if (BOX.get('gf.web')) { fault = e.message; step = 'bad'; } else { wrong = e.message; step = 'door'; } draw(); } }, 1800); }
turned.push(draw); words();
(async () => { if (!good) { step = 'none'; draw(); return; } const m = await arrived; if (m) user = m.user; else if (BOX.get('gf.web')) try { user = (await ask('me')).user; } catch (e) { if (BOX.get('gf.web')) { fault = e.message; step = 'bad'; draw(); return; } } if (user) hand(); else { step = 'door'; draw(); } })();
