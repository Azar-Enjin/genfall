const at = document.getElementById('acc'), num = n => Number(n).toLocaleString('en'), day = t => new Date(t).toLocaleDateString(ar ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long' }); let me = null, state = '';
const title = t => el('h2', { textContent: t });
function draw() {
  if (state === 'wait') return at.replaceChildren(title(W('Your account', 'حسابك')));
  if (state === 'shut') return at.replaceChildren(title(W('Your account', 'حسابك')), el('p', { textContent: W('Signing in on the website opens soon. You can make your account inside the game.', 'الدخول من الموقع هيفتح قريب. تقدر تعمل حسابك من جوه اللعبة.') }), el('a', { className: 'go', href: 'index.html' }, el('span', { textContent: W('Get the game', 'هات اللعبة') })));
  if (!me) { const d = el('div', { className: 'door' }); at.replaceChildren(title(need ? W('One last thing', 'آخر حاجة') : W('Sign in', 'دخول')), d); door(d, 'account', m => { me = m; draw(); }); return; }
  const cell = (t, v, i) => el('div', {}, el('dt', { textContent: t }), el('dd', {}, i && el('img', { src: `img/i-${i}.webp`, alt: '' }), v));
  const l = el('dl', { className: 'pc' }, cell(W('Level', 'مستوى'), me.lv), cell(W('Pass', 'الباس'), me.pass), cell(W('Coins', 'عملات'), num(me.coins), 'coin'), cell(W('Gems', 'جواهر'), num(me.gems), 'gem'), cell(W('Fighters', 'مقاتلين'), `${me.skins} / 9`));
  const msgs = me.msgs.map(m => el('li', {}, el('p', { textContent: m.body }), el('small', { textContent: day(m.at) }))), sent = me.sent.map(t => el('li', { className: t.done ? 'ok' : '' }, el('p', { textContent: t.body }), el('small', { textContent: `${day(t.at)}، ${t.done ? W('done', 'خلصت') : W('being read', 'بنشوفها')}`.replace('،', ar ? '،' : ',') })));
  at.replaceChildren(el('div', { className: 'pcard' }, el('img', { src: 'img/man-surge.webp', alt: '', className: 'pman' }), el('div', {}, el('small', { textContent: W('Signed in', 'داخل') }), el('h2', { textContent: me.user, lang: 'en', dir: 'ltr' }), l)),
    me.ban && el('p', { className: 'bad big', textContent: W('This account is banned', 'الحساب ده متبند') + (me.ban.no ? ` (${me.ban.no})` : '') }) || '',
    el('div', { className: 'row' }, el('a', { className: 'go', href: 'support.html' }, el('span', { textContent: W('Write to us', 'اكتب لنا') })), el('p', { textContent: W('Open the game on this PC and it signs in as you.', 'افتح اللعبة على الجهاز ده وهتدخل بحسابك.') })),
    msgs.length ? el('div', { className: 'ml' }, el('h3', { textContent: W('From the team', 'من فريق اللعبة') }), el('ul', {}, ...msgs)) : '', sent.length ? el('div', { className: 'ml' }, el('h3', { textContent: W('What you sent', 'اللي بعته') }), el('ul', {}, ...sent)) : '',
    el('p', { className: 'outs' }, lk(W('Sign out', 'اخرج'), () => out(false)), lk(W('Sign out on every browser', 'اخرج من كل المتصفحات'), () => out(true))));
}
async function out(all) { try { await ask('out', { all }); } catch { /* the key goes away here in any case */ } BOX.set('gf.web', null); me = null; chip(); draw(); }
turned.push(draw); state = 'wait'; words();
(async () => { me = await arrived; const open = await opened; if (!me && BOX.get('gf.web')) try { me = await ask('me'); } catch (e) { wrong = e.message; } state = me || open || need ? 'on' : 'shut'; draw(); })();
