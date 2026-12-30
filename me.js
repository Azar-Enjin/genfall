// The account on the website. The browser holds one key; it can say who you are, send a message and sign the game in, nothing else.
const HUB = document.body.dataset.hub, BOX = {
  get(k, s = localStorage) { try { return JSON.parse(s.getItem(k)); } catch { return null; } }, set(k, v, s = localStorage) { try { v === null ? s.removeItem(k) : s.setItem(k, JSON.stringify(v)); } catch { /* private window */ } } };
const el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const k in a) k === 'on' ? e.addEventListener('click', a.on) : k in e && k !== 'list' ? e[k] = a[k] : e.setAttribute(k, a[k]); e.append(...c.filter(x => x || x === 0)); return e; };
const go1 = (t, on) => el('button', { type: 'button', className: 'go', on }, el('span', { textContent: t })), lk = (t, on) => el('button', { type: 'button', className: 'lk', textContent: t, on });
const TOLD = [[/متاخد/, 'That name is taken'], [/محجوز/, 'That name is reserved'], [/من 3/, '3 to 18 English letters and numbers, starting with a letter'], [/الوقت خلص/, 'That took too long. Sign in again'], [/كتير|زحمة/, 'Too many tries. Wait 10 minutes'], [/مربوط/, 'That Google account already plays. Sign in again'], [/الملفات محتاجة/, 'Sign in to add files'], [/سجّل دخول/, 'Sign in again']];
const told = m => W(TOLD.find(t => t[0].test(m))?.[1] ?? 'Something went wrong. Try again', m);
/** Asks the server. A key it no longer knows is thrown away. */
async function ask(q, d = {}, key = BOX.get('gf.web')?.key) { let r; try { r = await (await fetch(`${HUB}/web/${q}`, { method: 'POST', headers: { 'content-type': 'application/json', ...(key ? { authorization: 'Bearer ' + key } : {}) }, body: JSON.stringify(d), referrerPolicy: 'no-referrer' })).json(); } catch { throw new Error(W('No answer. Check your internet', 'مفيش رد. اتأكد من النت')); } if (r.out) { BOX.set('gf.web', null); chip(); } if (r.x) throw new Error(told(r.x)); return r.r; }
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
/** To Google and back to `to`. The secret half stays in this tab. */
async function leave(to) { const v = b64(crypto.getRandomValues(new Uint8Array(48))); BOX.set('gf.ver', v, sessionStorage); location.href = `${HUB}/web/go?` + new URLSearchParams({ c: b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))), to }); }
const signedIn = r => { BOX.set('gf.web', { key: r.key, user: r.me.user }); BOX.set('gf.ver', null, sessionStorage); chip(); return r.me; };
/** What came back in the address is taken out of it at once, so it is in no history and no screenshot. */
const came = new URLSearchParams(location.hash.slice(1)); if (came.has('k') || came.has('x')) history.replaceState(null, '', location.pathname + location.search);
let need = '', wrong = '';
const arrived = (async () => { if (came.get('x')) wrong = 'x'; if (!came.get('k')) return null; try { const r = await ask('in', { k: came.get('k'), ver: BOX.get('gf.ver', sessionStorage) ?? '' }, ''); if (r.need) { need = r.need; return null; } return signedIn(r); } catch (e) { wrong = e.message; return null; } })();
/** Is signing in on the website open? Asked once per visit. */
let is = BOX.get('gf.open', sessionStorage) === true; const opened = is ? Promise.resolve(true) : ask('about', {}, '').then(r => { is = !!r.google; BOX.set('gf.open', is, sessionStorage); return is; }, () => false);
function chip() { const c = document.getElementById('chip'), me = BOX.get('gf.web'); if (!c) return; c.hidden = !me && !is; c.textContent = me ? me.user : W('Sign in', 'دخول'); c.classList.toggle('on', !!me); }
turned.push(chip); void opened.then(chip); void arrived.then(chip);
const G = '<svg viewBox="0 0 48 48" width="26" height="26" aria-hidden="true"><path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8a10 10 0 0 1-4.4 6.6v5.5h7.1c4.2-3.8 6.6-9.5 6.6-16.1z"/><path fill="#34A853" d="M24 46c6 0 11-2 14.6-5.4l-7.1-5.5c-2 1.3-4.5 2.1-7.5 2.1-5.8 0-10.6-3.9-12.4-9.1H4.3v5.7A22 22 0 0 0 24 46z"/><path fill="#FBBC05" d="M11.6 28.1a13 13 0 0 1 0-8.3v-5.7H4.3a22 22 0 0 0 0 19.7z"/><path fill="#EA4335" d="M24 10.8c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3A22 22 0 0 0 4.3 14.1l7.3 5.7c1.8-5.2 6.6-9 12.4-9z"/></svg>';
/** The way in, wherever a page needs it: the button, or the name a new player still has to choose. */
function door(at, to, then) {
  const s = el('p', { className: 'bad', role: 'status', textContent: wrong === 'x' ? W('Google did not sign you in. Try again', 'جوجل مدخّلكش. جرّب تاني') : wrong });
  if (!need) { const b = el('button', { type: 'button', className: 'gg', on: () => { b.disabled = true; void leave(to); } }); b.innerHTML = `<i>${G}</i>`; b.append(el('span', { textContent: W('Continue with Google', 'كمّل بجوجل') })); at.replaceChildren(b, s); return; }
  const i = el('input', { dir: 'ltr', maxLength: 18, autocomplete: 'off', spellcheck: false, placeholder: 'ahmed_10', ariaLabel: W('Your username', 'اليوزر') }), b = el('button', { className: 'go sm' }, el('span', { textContent: W('Take it', 'خده') }));
  const f = el('form', { className: 'pickn', noValidate: true }, el('label', {}, el('span', { textContent: W('Pick your name', 'اختار اسمك') }), i, el('small', { textContent: W('English letters and numbers. Everyone sees it.', 'حروف إنجليزي وأرقام. الكل بيشوفه.') })), b, s);
  f.addEventListener('submit', async e => { e.preventDefault(); if (b.disabled) return; const user = i.value.trim().toLowerCase(); if (!/^[a-z][a-z0-9_.]{2,17}$/.test(user)) { s.textContent = told('من 3'); i.focus(); return; } b.disabled = true; s.textContent = ''; try { const me = signedIn(await ask('new', { k: need, ver: BOX.get('gf.ver', sessionStorage) ?? '', user }, '')); need = ''; then(me); } catch (x) { s.textContent = x.message; b.disabled = false; i.focus(); } });
  at.replaceChildren(f); i.focus();
}
