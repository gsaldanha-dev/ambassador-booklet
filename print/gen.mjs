// Builds booklet.html (A5, 12 pages) from the site's own content.js, so the print and the site say the same thing.
import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';
copyFileSync('../web/content.js', './content.mjs');
const C = await import('./content.mjs');
const W = '../web/';
const slug = (n) => n.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
const qr = readFileSync('qr.svg', 'utf8').replace(/<\?xml[^>]*>/, '');
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

let n = 0;
const page = (cls, body, opts = {}) => {
  n += 1;
  return `<section class="pg ${cls}">${body}${opts.nofoot ? '' : `<footer><span>Start Here, St. Nicholas Pinheiros</span><span>${n}</span></footer>`}</section>`;
};
const head = (kicker, title) => `<header class="ph"><span class="no">${String(n + 1).padStart(2, '0')}</span><p class="k">${kicker}</p><h2>${title}</h2></header>`;

const pages = [];

// 1 · Cover
pages.push(page('cover', `
  <div class="lock"><img src="${W}shield.png" alt=""><span>St. Nicholas School · Pinheiros</span></div>
  <h1>Start<br>Here<span class="dot">.</span></h1>
  <p class="sub">The guide for new students,<br>written by the students who were new once too.</p>
  <img class="cover-ph" src="${W}img/campus-field.webp" alt="">
  <p class="by">By the St. Nicholas Ambassadors</p>`, { nofoot: true }));

// 2 · Welcome
pages.push(page('sun', `
  ${head('Welcome', 'You are going<br>to be fine.')}
  <p class="lead">Everyone in this school was new once. This booklet is what we wish someone had given us on our first day: how the day works, who to ask, and the words you will hear in your first week.</p>
  <div class="facts">${C.FACTS.map((f) => `<div><b class="grad">${e(f.n)}</b><span>${e(f.t)}</span></div>`).join('')}</div>
  <h3>Our values</h3>
  <p class="values">${C.VALUES.map((v) => `<span>${e(v)}</span>`).join('')}</p>
  <h3>Dates to know</h3>
  <ul class="dates">${C.CALENDAR.map(([d, t]) => `<li><b>${e(d)}</b><span>${e(t)}</span></li>`).join('')}</ul>`));

// 3 · Your day
pages.push(page('sky', `
  ${head('Your day', '08:00 to 15:40.<br>Seven periods.')}
  <ol class="day">${C.DAY.map((d) => `<li class="${/Break|Lunch|Tutor/.test(d.h) ? 'hl' : ''}"><time>${d.s}<i>${d.e}</i></time><div><b>${e(d.h)}</b><p>${e(d.p)}</p></div></li>`).join('')}</ol>`));

// 4 · Who to ask
pages.push(page('leaf', `
  ${head('Who to ask', 'Start with<br>your tutor.')}
  <ol class="ladder">${C.HELP.map((h) => `<li><b>${e(h.who)}</b><p>${e(h.when)}</p></li>`).join('')}</ol>
  <h3>Faces to know</h3>
  <ul class="faces">${C.PEOPLE.map((p) => `<li><img src="${W}img/people/${p.img}.webp" alt=""><b>${e(p.name)}</b><span>${e(p.role)}</span></li>`).join('')}</ul>`));

// 5 · Ambassadors
const grades = [...new Set(C.AMBASSADORS.map(([, g]) => g))].sort((a, b) => a - b);
pages.push(page('sun', `
  ${head('Your Ambassadors', 'Look for<br>these faces.')}
  <p class="lead s">We wear the Ambassador vest at events, and we meet on Wednesdays at break in Humanities 3. Come and say hi.</p>
  <div class="amb">${grades.map((g) => `<div class="ag"><h4>Grade ${g}</h4><ul>${C.AMBASSADORS.filter(([, x]) => x === g).map(([nm]) => `<li><img src="${W}img/amb/${slug(nm)}.webp" alt=""><span>${e(nm)}</span></li>`).join('')}</ul></div>`).join('')}</div>`));

// 6 · Practical
pages.push(page('rose', `
  ${head('The practical stuff', 'What nobody<br>tells you.')}
  <div class="prac">${C.PRACTICAL.map((b) => `<div class="pb"><h4>${e(b.block)}</h4>${b.items.map((i) => `<p><b>${e(i.h)}.</b> ${e(i.p)}</p>`).join('')}</div>`).join('')}</div>`));

// 7 · The IB
pages.push(page('sky', `
  ${head('The IB, explained', 'MYP, then DP.')}
  <div class="ib">
    <div><h4>MYP · Grades 6 to 10</h4>${C.MYP.map((m) => `<p><b>${e(m.h)}.</b> ${e(m.p)}</p>`).join('')}</div>
    <div><h4>DP · Grades 11 and 12</h4>${C.DP.map((m) => `<p><b>${e(m.h)}.</b> ${e(m.p)}</p>`).join('')}</div>
  </div>
  <div class="note"><b>A 6 is not a bad mark.</b> MYP criteria go from 0 to 8, so a 6 out of 8 is strong. Ask your teacher what the next level needs.</div>`));

// 8 · The year
pages.push(page('leaf', `
  ${head('The year', 'What happens<br>when.')}
  <div class="houses">${[['London', 'green'], ['Cambridge', 'yellow'], ['Oxford', 'blue']].map(([h, c]) => `<div class="h ${c}"><b>${h}</b></div>`).join('')}</div>
  <p class="small">Every student is placed in one of three houses. On PE days you wear your house T-shirt.</p>
  <ul class="events">${C.EVENTS.map((ev) => `<li><b>${e(ev.k)}</b><em>${e(ev.when)}</em><p>${e(ev.d)}</p></li>`).join('')}</ul>`));

// 9 · Places
pages.push(page('rose', `
  ${head('Places', 'Where things<br>happen.')}
  <img class="wide" src="${W}img/deck.webp" alt="">
  <ul class="places">${C.PLACES.map((p) => `<li><b>${e(p.n)}</b><p>${e(p.p)}</p></li>`).join('')}</ul>`));

// 10 · Week one
pages.push(page('sun', `
  ${head('Week one', 'Your first-week<br>list.')}
  <ul class="check">${C.CHECKLIST.map((c) => `<li><i></i>${e(c)}</li>`).join('')}</ul>
  <div class="card"><p class="k">My Ambassador</p><div class="line"></div><p class="k">My tutor</p><div class="line"></div><p class="k">My tutor group room</p><div class="line"></div></div>
  <h3>Myth or not?</h3>
  <ul class="myths">${C.MYTHS.slice(1, 3).map((m) => `<li><b>${e(m.q)}</b> <em>${e(m.a)}</em> ${e(m.p.replace(' Use “Ask an Ambassador” on this site.', ''))}</li>`).join('')}</ul>`));

// 11 · Words
const words = ['IB', 'MYP', 'DP', 'Criteria', 'Tutor group', 'Timetable', 'Bulletin', 'PSHE', 'ECA', 'House', 'MADD', 'Nosso Recanto (NR)', 'Half-term', 'Personal Project', 'Student Council', 'Class representative'];
pages.push(page('sky', `
  ${head('Words', 'You will hear<br>these on day one.')}
  <dl class="gl">${C.GLOSSARY.filter(([w]) => words.includes(w)).map(([w, d]) => `<div><dt>${e(w)}</dt><dd>${e(d)}</dd></div>`).join('')}</dl>`));

// 12 · Back cover
pages.push(page('back', `
  <h2>More on<br>the site<span class="dot">.</span></h2>
  <p class="sub">Your grade's page, videos, the universities our students go to, and a form to ask an Ambassador anything.</p>
  <div class="qr">${qr}</div>
  <p class="url">start-here-stnicholas.onrender.com</p>
  <div class="lock bottom"><img src="${W}shield.png" alt=""><span>Made by the St. Nicholas Ambassadors, 2026–27</span></div>`, { nofoot: true }));

const css = readFileSync('booklet.css', 'utf8');
writeFileSync('booklet.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Start Here · booklet</title>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;1,8..60,400&display=swap" rel="stylesheet">
<style>${css}</style></head><body>${pages.join('\n')}</body></html>`);
console.log('pages', pages.length);
