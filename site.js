const F = [['surge', 'Surge', '#19a8ff', 'Fast hands, cold head.', 'إيد سريعة ودماغ باردة.', 'Skybreaker', 'Cold Circuit'], ['encore', 'Encore', '#ff4f9a', 'Saves the best for last.', 'بيسيب الأحلى للآخر.', 'Swarm', 'Full Bloom'], ['incognito', 'Incognito', '#7d8cff', 'You saw nothing.', 'انت ماشفتش حاجة.', 'Ghost Signal', 'Signal Lost'], ['noir', 'Noir', '#ffd24a', 'Turns the lights out first.', 'بيطفي النور الأول.', 'Blackout', 'Lights Out'], ['highroller', 'High Roller', '#ffb91f', 'Always all in.', 'دايماً داخل بكله.', 'Golden Ray', 'Paid in Gold'], ['crossfire', 'Crossfire', '#ff5a2a', 'Brings a bigger friend.', 'بيجيب معاه حد أكبر.', 'Colossus', 'Walk Away'], ['wildcard', 'Wildcard', '#ff8a2e', 'No plan. It works.', 'من غير خطة، وبتنفع.', 'Stampede', 'Crown Slam'], ['lastrain', 'Last Rain', '#ff3b3b', 'One cut, then quiet.', 'ضربة واحدة وبعدها سكوت.', 'Downpour', 'One Petal'], ['terminal', 'Terminal', '#ff7a2e', 'The last one of the season.', 'آخر واحد في الموسم.', 'Meltdown', 'Zero Point']];
const $ = i => document.getElementById(i), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, hs = $('hs'), who = $('who'); let on = 0;
// ---- fighters: nine slanted panels, one of them lit
hs.innerHTML = F.map((f, i) => `<button data-h="${i}" aria-label="${f[1]}" style="--c:${f[2]}"><i></i><img src="img/man-${f[0]}.webp" alt="" loading="lazy"><b lang="en" dir="ltr">${f[1]}</b></button>`).join('');
function pick(i, first) {
  on = i; const f = F[i]; [...hs.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
  who.innerHTML = `<h3 lang="en" dir="ltr" style="color:${f[2]}">${f[1]}</h3><p>${W(f[3], f[4])}</p><dl><div><dt>${W('Ultimate', 'الألتميت')}</dt><dd lang="en" dir="ltr">${f[5]}</dd></div><div><dt>${W('Finisher', 'الفينيشر')}</dt><dd lang="en" dir="ltr">${f[6]}</dd></div></dl>`;
  if (first || calm) return; who.classList.remove('run'); void who.offsetWidth; who.classList.add('run'); const b = hs.children[i]; if (hs.scrollWidth > hs.clientWidth) setTimeout(() => hs.scrollTo({ left: b.offsetLeft - (hs.clientWidth - b.clientWidth) / 2, behavior: 'smooth' }), 260);
}
hs.onclick = e => { const b = e.target.closest('[data-h]'); if (b && +b.dataset.h !== on) pick(+b.dataset.h); }; turned.push(() => pick(on, true));
hs.onkeydown = e => { const d = { ArrowRight: ar ? -1 : 1, ArrowLeft: ar ? 1 : -1 }[e.key]; if (!d) return; e.preventDefault(); pick((on + d + F.length) % F.length); hs.children[on].focus(); };
// ---- maps: one full screen at a time
const view = $('view'), cards = [...document.querySelectorAll('[data-p]')]; let at = 0;
function show(i, quiet) { at = (i + cards.length) % cards.length; cards.forEach((c, k) => c.setAttribute('aria-pressed', k === at)); const c = cards[at], n = $('mn'); n.textContent = ar ? AR[c.dataset.n] : c.dataset.n; if (quiet) return; const m = el('img', { src: `img/map-${c.dataset.p}.webp`, alt: '' }); m.onload = () => { view.append(m); while (view.children.length > 2) view.firstChild.remove(); n.classList.remove('run'); void n.offsetWidth; n.classList.add('run'); }; const s = $('strip'); s.scrollTo({ left: c.offsetLeft - s.clientWidth / 2 + c.clientWidth / 2, behavior: calm ? 'auto' : 'smooth' }); }
cards.forEach((c, i) => c.onclick = () => show(i)); $('mb').onclick = () => show(at - 1); $('mf').onclick = () => show(at + 1); turned.push(() => show(at, true));
// ---- the page follows the scroll: the shards open, the three lines light up
const hero = $('top'), says = [...document.querySelectorAll('.say')], rack = document.querySelector('.rack'), nav = $('nav'); let due = 0;
const step = () => { due = 0; const H = innerHeight, y = scrollY; nav.classList.toggle('on', y > H * .5); for (const s of says) s.classList.toggle('in', calm || s.getBoundingClientRect().top < H * .66); if (calm) return; if (y < H) hero.style.setProperty('--p', (y / H).toFixed(4)); const r = rack.getBoundingClientRect(); if (r.top < H && r.bottom > 0) rack.style.setProperty('--g', ((H - r.top) / (H + r.height)).toFixed(4)); };
addEventListener('scroll', () => { due ||= requestAnimationFrame(step); }, { passive: true }); addEventListener('resize', step); step();
// ---- things come in once, when they are seen
if (!calm && 'IntersectionObserver' in window) { document.documentElement.classList.add('mo'); const io = new IntersectionObserver(l => { for (const e of l) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }, { rootMargin: '0px 0px -12% 0px' }); for (const e of document.querySelectorAll('[data-r]')) io.observe(e); }
new IntersectionObserver((l, o) => { if (l.some(e => e.isIntersecting)) { show(0); o.disconnect(); } }, { rootMargin: '600px' }).observe($('maps'));
// ---- the account
const join = $('join'), seat = $('door'); function ways() { const me = BOX.get('gf.web'); join.hidden = !is && !me; if (me) seat.replaceChildren(el('p', { className: 'hey' }, W('Signed in as ', 'داخل بـ '), el('b', { textContent: me.user, lang: 'en', dir: 'ltr' })), el('a', { className: 'go', href: 'account.html' }, el('span', { textContent: W('My account', 'حسابي') }))); else door(seat, 'account', ways); }
turned.push(ways); void opened.then(ways);
// The game is for Windows: on a phone the button sends the page to a computer instead of downloading a file that cannot open
if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
  turned.push(() => { for (const s of document.querySelectorAll('.dl span')) s.textContent = W('Send to my PC', 'ابعتها لجهازي'); for (const n of document.querySelectorAll('.note')) n.textContent = W('Plays on a Windows 10 or 11 PC', 'بتشتغل على كمبيوتر ويندوز 10 أو 11'); });
  for (const a of document.querySelectorAll('.dl')) { a.href = 'index.html'; a.addEventListener('click', async e => { e.preventDefault(); const url = new URL('index.html', location.href).href; try { if (navigator.share) await navigator.share({ title: 'GENFALL', url }); else { await navigator.clipboard.writeText(url); a.firstElementChild.textContent = W('Copied', 'اتنسخ'); } } catch { /* closed */ } }); }
}
words();
