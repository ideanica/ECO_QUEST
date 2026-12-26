import { connect, makeHelpers } from './cdp.mjs';
const cdp = await connect(); const h = makeHelpers(cdp);
await cdp.send('Runtime.enable'); await cdp.send('Page.enable'); await cdp.send('Log.enable');
const sleep = h.sleep; const ev = h.evaluate;
let passed = 0, failed = 0; const fails = [];
function assert(c, m, extra) { if (c) { passed++; console.log('  ok - ' + m); } else { failed++; fails.push(m); console.log('  FAIL - ' + m + (extra !== undefined ? ' :: ' + JSON.stringify(extra) : '')); } }
const click = (sel) => ev(`(function(){var el=document.querySelector(${JSON.stringify(sel)}); if(!el) return 'MISSING'; el.click(); return 'ok';})()`);
const clickText = (sel, text) => ev(`(function(){var els=[...document.querySelectorAll(${JSON.stringify(sel)})]; var el=els.find(e=>e.textContent.replace(/\\s+/g,' ').includes(${JSON.stringify(text)})); if(!el) return 'MISSING'; el.click(); return 'ok';})()`);
const rawState = () => ev(`JSON.parse(localStorage.getItem('ecoQuest.state.v1')||'null')`);
const rawBoard = () => ev(`JSON.parse(localStorage.getItem('ecoQuest.leaderboard.v1')||'null')`);
const topModal = () => ev(`(function(){var t=EQ.UI.Modal.top(); return t?t.el.id:null;})()`);
const active = () => ev(`(function(){var s=document.querySelector('.screen.is-active'); return s?s.id:null;})()`);
const seedStorage = (state, board) => ev(`(function(){var s=${JSON.stringify(state)}; if(s===null) localStorage.removeItem('ecoQuest.state.v1'); else localStorage.setItem('ecoQuest.state.v1', typeof s==='string'?s:JSON.stringify(s)); var b=${JSON.stringify(board)}; if(b!==null) localStorage.setItem('ecoQuest.leaderboard.v1', typeof b==='string'?b:JSON.stringify(b)); return true;})()`);
const BASE = 'http://127.0.0.1:8000/index.html';
let bootSeq = 0;
async function boot(hash) { await h.navigate(BASE + '?t=' + (++bootSeq) + (hash || '')); await sleep(330); await ev(`window.EQ = window.EcoQuest`); }

await h.setViewport(1400, 1000);

console.log('\n== R1. Routing: initial/direct/unknown hashes ==');
await h.navigate(BASE + '#/home'); await sleep(250);
await ev(`localStorage.clear()`); await boot('#/home');
await ev(`localStorage.clear()`);
await boot('#/game');
assert((await active()) === 'screen-map', 'direct #/game without active session shows map');
assert((await ev(`location.hash`)) === '#/map', 'direct #/game replaced with #/map', await ev(`location.hash`));
await boot('#/bogus');
assert((await active()) === 'screen-home' && (await ev(`location.hash`)) === '#/home', 'unknown hash falls back home');
await boot('');
assert((await active()) === 'screen-home' && (await ev(`location.hash`)) === '#/home', 'empty hash becomes #/home');
const routes = ['home', 'guide', 'about', 'learn', 'map', 'reward', 'leaderboard', 'quiz', 'profile'];
const allRoutes = ['home', 'guide', 'about', 'learn', 'map', 'game', 'reward', 'leaderboard', 'quiz', 'profile'];
for (const r of routes) {
  await boot('#/' + r);
  assert((await active()) === 'screen-' + r, 'direct #/' + r + ' opens screen-' + r);
  if (r === 'map' || r === 'quiz') {
    assert(await ev(`document.querySelectorAll('.nav-link.is-active').length === 0`), '#' + r + ': no nav link active');
  } else {
    assert((await ev(`document.querySelector('[data-nav="${r}"]').classList.contains('is-active') && document.querySelector('[data-nav="${r}"]').getAttribute('aria-current') === 'page'`)), '#' + r + ': nav link active + aria-current');
  }
  assert((await ev(`document.querySelectorAll('.screen.is-active').length`)) === 1 && (await ev(`document.querySelectorAll('.screen:not([hidden])').length`)) === 1, '#' + r + ': exactly one visible screen');
}
// register all routes list
assert(JSON.stringify(await ev(`EQ.Navigation.ROUTES`)) === JSON.stringify(allRoutes), 'Navigation.ROUTES lists 10 routes incl. game and about');
// Nav.go invalid → home; Nav.go game inactive → map
await ev(`EQ.Navigation.go('doesnotexist')`); await sleep(150);
assert((await active()) === 'screen-home', 'Nav.go(unknown) routes to home');
await ev(`EQ.Navigation.go('game')`); await sleep(150);
assert((await active()) === 'screen-map' && (await ev(`location.hash`)) === '#/map', 'Nav.go(game) inactive routes to map');
// history back/forward
await ev(`EQ.Navigation.go('quiz')`); await sleep(180);
await ev(`EQ.Navigation.go('profile')`); await sleep(180);
assert((await active()) === 'screen-profile', 'Nav.go(profile)');
await ev(`history.back()`); await sleep(280);
assert((await active()) === 'screen-quiz', 'history.back returns to quiz', await active());
await ev(`history.forward()`); await sleep(280);
assert((await active()) === 'screen-profile', 'history.forward returns to profile', await active());
// nav link click navigates (no active game)
await click('a[data-nav="learn"]'); await sleep(220);
assert((await active()) === 'screen-learn' && (await ev(`location.hash`)) === '#/learn', 'nav link click navigates to learn');
// mobile nav toggle
await h.setViewport(390, 844); await sleep(120);
let vis = await ev(`(function(){var n=document.getElementById('primary-nav'); var t=document.getElementById('nav-toggle'); return {display:getComputedStyle(t).display, open:n.classList.contains('is-open'), exp:t.getAttribute('aria-expanded')};})()`);
assert(vis.display !== 'none' && vis.open === false && vis.exp === 'false', 'mobile: nav toggle visible, nav closed', vis);
await click('#nav-toggle'); await sleep(120);
vis = await ev(`(function(){var n=document.getElementById('primary-nav'); var t=document.getElementById('nav-toggle'); return {open:n.classList.contains('is-open'), exp:t.getAttribute('aria-expanded'), label:t.getAttribute('aria-label'), active:t.classList.contains('is-active'), vis:getComputedStyle(n).display};})()`);
assert(vis.open && vis.exp === 'true' && vis.label === 'Tutup menu navigasi' && vis.active && vis.vis !== 'none', 'mobile: toggle opens dropdown menu', vis);
await click('#nav-toggle'); await sleep(100);
assert(await ev(`!document.getElementById('primary-nav').classList.contains('is-open') && document.getElementById('nav-toggle').getAttribute('aria-expanded') === 'false'`), 'mobile: toggle closes menu');
await click('#nav-toggle'); await sleep(100);
await click('#primary-nav a[data-nav="guide"]'); await sleep(220);
assert((await active()) === 'screen-guide' && await ev(`!document.getElementById('primary-nav').classList.contains('is-open') && window.scrollY >= 0`), 'mobile: clicking link navigates and closes menu');
await h.setViewport(1400, 1000);

console.log('\n== R2. Corrupted / malicious localStorage resilience ==');
await seedStorage('{bad json', null); await boot('#/home');
assert((await active()) === 'screen-home', 'invalid JSON state: app boots home');
assert((await ev(`document.getElementById('header-player-name').textContent`)) === 'Tamu', 'invalid JSON state: guest');
let st = await ev(`EQ.Storage.getState()`);
assert(st && st.player === null && st.progress.badges.length === 0 && st.progress.quiz.attempts === 0 && st.settings.musicOn === true && st.settings.sfxOn === true, 'invalid JSON state: empty defaults', st);
const dirty = { player: { id: '../../etc', nickname: 'x', createdAt: 'nope' }, progress: {
  levels: { 'level-1': { completed: true, bestScore: 99999, bestStars: 9, lastScore: -50, attempts: 999999 },
            'level-2': { completed: 'yes', bestScore: 200, lastScore: 100000, attempts: 1 },
            'level-404': { completed: true, bestScore: 200 } },
  badges: ['badge-trash-hero', 'badge-fake', 'badge-trash-hero', 42],
  materialsRead: ['jenis-sampah', 'fake-material', 'jenis-sampah', 'hemat-energi', 7],
  quiz: { attempts: -3, bestScore: 500, lastScore: 999, lastDate: 'not-a-date' } },
  settings: { musicOn: 'yes', sfxOn: 0 } };
await seedStorage(dirty, '{not an array'); await boot('#/home');
st = await ev(`EQ.Storage.getState()`);
assert(st.player === null, 'dirty state: invalid nickname/id rejected -> no player', st.player);
assert(st.progress.levels['level-1'] && st.progress.levels['level-1'].bestScore === 200 && st.progress.levels['level-1'].bestStars === 3 && st.progress.levels['level-1'].lastScore === 0, 'dirty state: level-1 clamped (200 pts, 3 stars, lastScore 0)', st.progress.levels['level-1']);
assert(st.progress.levels['level-1'].attempts === 9999, 'dirty state: attempts clamped to max 9999', st.progress.levels['level-1'].attempts);
assert(st.progress.levels['level-2'] && st.progress.levels['level-2'].completed === false && st.progress.levels['level-2'].bestScore === 0 && st.progress.levels['level-2'].lastScore === 200, 'dirty state: non-true completed => best 0, last clamped to 200', st.progress.levels['level-2']);
assert(!st.progress.levels['level-404'], 'dirty state: unknown level dropped');
assert(JSON.stringify(st.progress.badges) === JSON.stringify(['badge-trash-hero']), 'dirty state: badges filtered and deduped', st.progress.badges);
assert(JSON.stringify(st.progress.materialsRead.slice().sort()) === JSON.stringify(['hemat-energi', 'jenis-sampah']), 'dirty state: materialsRead filtered/deduped', st.progress.materialsRead);
assert(st.progress.quiz.attempts === 0 && st.progress.quiz.bestScore === 100 && st.progress.quiz.lastScore === 100 && st.progress.quiz.lastDate === null, 'dirty state: quiz clamped (attempts 0, best 100, last 100, date null)', st.progress.quiz);
assert(st.settings.musicOn === true && st.settings.sfxOn === true, 'dirty state: non-false settings fall back to default true', st.settings);
assert((await ev(`EQ.Leaderboard.readEntries()`)).length === 0, 'corrupted leaderboard JSON: readEntries safe empty');
// XSS in leaderboard name + junk entries + dedupe + sort
const mk = (id, name, totalScore, levels, badges, date) => ({ playerId: id, name, totalScore, levelsCompleted: levels, badges, date });
const board = [
  mk('p-a', '<img src=x onerror="window.__xss=1">', 500, 3, 3, '2026-01-05T10:00:00.000Z'),
  mk('p-b', 'Budi', 500, 4, 3, '2026-01-05T10:00:00.000Z'),
  mk('p-c', 'Andi', 500, 4, 3, '2026-01-05T10:00:00.000Z'),
  mk('p-d', 'Citra', 500, 4, 3, '2026-01-04T10:00:00.000Z'),
  mk('p-e', 'Dewi', 900, 5, 5, '2026-02-01T10:00:00.000Z'),
  mk('p-e', 'Dewi Duplikat', 100, 1, 1, '2026-02-01T10:00:00.000Z'),
  { playerId: 'p-f', name: 'A', totalScore: 999, levelsCompleted: 5 },
  { playerId: '', name: 'NoId', totalScore: 999 },
  'junk', null, 42,
  mk('p-g', 'Eka', -50, 'abc', null, 'garbage-date'),
  mk('p-h', 'Fajar', '750', 5, 5, '2026-03-01T10:00:00.000Z'),
  ...Array.from({ length: 12 }, (_, i) => mk('p-x' + i, 'Pemain ' + String(i + 1).padStart(2, '0'), 100 + i * 10, 1, 1, '2026-01-01T00:00:00.000Z'))
];
await seedStorage(null, board); await boot('#/home');
assert((await ev(`window.__xss`)) === undefined, 'no script execution from localStorage payloads');
await ev(`EQ.Navigation.go('leaderboard')`); await sleep(300);
const rows = await ev(`[...document.querySelectorAll('.leader-table tbody tr')].map(function(tr){return {name:tr.querySelector('.leader-name strong').textContent, me:tr.classList.contains('is-me'), cells:[...tr.querySelectorAll('td')].map(function(td){return td.textContent.replace(/\\s+/g,' ').trim();})};})`);
assert(rows.length === 10, 'leaderboard shows top 10 rows', rows.length);
const names = rows.map(r => r.name);
assert(JSON.stringify(names) === JSON.stringify(['Dewi', 'Fajar', 'Citra', 'Andi', 'Budi', '<img src=x onerror="', 'Pemain 12', 'Pemain 11', 'Pemain 10', 'Pemain 09']), 'sort: score desc → levels desc → date asc → name asc', names);
assert(rows[0].cells[2] === '5/5' && rows[0].cells[3] === '5/5' && rows[0].cells[4] === '900', 'row cells: levels, badges, points', rows[0].cells);
assert((await ev(`document.querySelectorAll('.leader-table tbody tr.is-podium').length`)) === 3 && (await ev(`document.querySelectorAll('.rank-badge--1').length`)) === 1, 'podium classes only top 3');
assert((await ev(`document.querySelector('.leader-table .leader-name img')`)) === null, 'player name rendered as text, not HTML');
// p-a should not be top10 (500 pts, 3 levels, dated Jan 5 after Citra Jan 4? same score, levels 3 lower than 4) -> rank 11
const lbEntries = await ev(`EQ.Leaderboard.readEntries()`);
assert(lbEntries.length === 19, 'entries: duplicate collapsed, 4 invalid dropped (19 valid)', lbEntries.length);
assert((await ev(`EQ.Leaderboard.getRank('p-a')`)) === 6 && (await ev(`EQ.Leaderboard.getRank('p-e')`)) === 1, 'getRank uses sorted order');
const eka = lbEntries.find(e => e.playerId === 'p-g');
assert(eka.totalScore === 0 && eka.levelsCompleted === 0 && eka.badges === 0 && eka.date === '1970-01-01T00:00:00.000Z', 'invalid numeric/date fields sanitized', eka);
const pimg = lbEntries.find(e => e.playerId === 'p-a');
assert(pimg.name.startsWith('<img') && pimg.name.length <= 20, 'name kept as literal string, sliced <=20', pimg.name);
// upsert cap at 100
await ev(`(function(){for (var i=0;i<110;i++){ EQ.Leaderboard.upsert({playerId:'cap-'+i,name:'Cap '+i,totalScore:i,levelsCompleted:1,badges:1,date:'2026-01-01T00:00:00Z'}); } return true;})()`);
assert((await ev(`EQ.Leaderboard.readEntries().length`)) === 100, 'leaderboard storage capped at top 100');
// upsert updates existing entry, keeps one per player
await ev(`EQ.Leaderboard.upsert({playerId:'p-b', name:'Budi Baru', totalScore: 950, levelsCompleted: 5, badges: 5, date: '2026-04-01T00:00:00.000Z'})`);
let bRows = await ev(`EQ.Leaderboard.readEntries()`);
assert(bRows.filter(e => e.playerId === 'p-b').length === 1 && bRows[0].playerId === 'p-b' && bRows[0].name === 'Budi Baru' && bRows[0].totalScore === 950, 'upsert replaces existing player entry & re-sorts', bRows[0]);

console.log('\n== R3. Leaderboard page with active player (highlight, rank text) ==');
await ev(`localStorage.clear()`); await boot('#/home');
await ev(`(function(){EQ.Storage.setNickname('Mira_01'); EQ.Storage.recordLevelResult('level-1',{completed:true,score:200}); EQ.Storage.recordLevelResult('level-2',{completed:true,score:160}); EQ.Storage.markMaterialRead('jenis-sampah'); return true;})()`);
let myEntry = (await rawBoard())[0];
assert(myEntry && myEntry.name === 'Mira_01' && myEntry.totalScore === 360 && myEntry.levelsCompleted === 2 && myEntry.badges === 2, 'my leaderboard entry synced (360 pts, 2 levels, 2 badges)', myEntry);
// add more players around
await ev(`(function(){var base=JSON.parse(localStorage.getItem('ecoQuest.leaderboard.v1')); var extra=[
 {playerId:'q1',name:'Rina',totalScore:700,levelsCompleted:4,badges:4,date:'2026-01-02T00:00:00Z'},
 {playerId:'q2',name:'Joko',totalScore:360,levelsCompleted:2,badges:2,date:'2026-01-01T00:00:00Z'},
 {playerId:'q3',name:'Lina',totalScore:150,levelsCompleted:1,badges:1,date:'2026-01-03T00:00:00Z'},
 {playerId:'q4',name:'Tono',totalScore:0,levelsCompleted:0,badges:0,date:'2026-01-04T00:00:00Z'}]; localStorage.setItem('ecoQuest.leaderboard.v1', JSON.stringify(base.concat(extra))); return true;})()`);
await ev(`EQ.Navigation.go('leaderboard')`); await sleep(300);
const lbDom = await ev(`(function(){var rows=[...document.querySelectorAll('.leader-table tbody tr')].map(function(tr){return {name:tr.querySelector('.leader-name strong').textContent, me:tr.classList.contains('is-me'), tag:tr.querySelector('.you-tag')?tr.querySelector('.you-tag').textContent:null, cells:[...tr.querySelectorAll('td')].map(function(td){return td.textContent.replace(/\\s+/g,' ').trim();})};}); return {rows:rows, rankText:document.querySelector('.leaderboard-myrank')?document.querySelector('.leaderboard-myrank').textContent:null, demo:document.querySelector('.demo-banner')?document.querySelector('.demo-banner').textContent:null, note:document.querySelector('.leaderboard-note')?document.querySelector('.leaderboard-note').textContent:null};})()`);
assert(lbDom.rows.length === 5, '5 local players displayed', lbDom.rows.length);
assert(JSON.stringify(lbDom.rows.map(r => r.name)) === JSON.stringify(['Rina', 'Joko', 'Mira_01', 'Lina', 'Tono']), 'tie-break: same score → earlier date first', lbDom.rows.map(r => r.name));
assert(lbDom.rows[2].me && lbDom.rows[2].tag === 'Kamu' && lbDom.rows.filter(r => r.me).length === 1, 'my row highlighted with Kamu tag');
assert(lbDom.rankText === 'Posisimu saat ini: peringkat 3 dari 5 pemain lokal.', 'rank text accurate', lbDom.rankText);
assert(lbDom.demo.includes('Leaderboard lokal (versi demo)') && lbDom.demo.includes('localStorage'), 'demo disclaimer shown');
assert(lbDom.rows[0].cells[5].match(/^\d{1,2} \w+ \d{4}$/) !== null, 'date column formatted Indonesian', lbDom.rows[0].cells[5]);
// empty leaderboard state (no player, no entries)
await ev(`localStorage.clear()`); await boot('#/home');
await ev(`EQ.Navigation.go('leaderboard')`); await sleep(250);
const emptyTxt = await ev(`document.getElementById('leaderboard-content').textContent`);
assert(emptyTxt.includes('Belum ada skor tercatat') && await ev(`!!document.querySelector('.empty-state .empty-mascot')`), 'empty leaderboard shows empty state with mascot');
await clickText('.empty-state .btn', 'Mulai Bermain'); await sleep(200);
assert((await active()) === 'screen-map', 'empty leaderboard CTA goes to map');

console.log('\n== R4. Reward page states ==');
// fresh guest
await ev(`EQ.Navigation.go('reward')`); await sleep(220);
let rw = await ev(`(function(){var root=document.getElementById('reward-content'); return {title:root.querySelector('#reward-title').textContent, stats:[...root.querySelectorAll('.hero-stat')].map(function(s){return s.querySelector('.hero-stat-value').textContent;}), earned:root.querySelectorAll('.badge-card.is-earned').length, locked:root.querySelectorAll('.badge-card.is-locked').length, complete:!!root.querySelector('.reward-hero.is-complete'), badge:!!root.querySelector('.reward-hero-badge'), guardian:root.querySelector('.reward-guardian').getAttribute('src'), ctas:[...root.querySelectorAll('.reward-cta button')].map(function(b){return b.textContent.replace(/\\s+/g,' ').trim();}), hint:root.querySelector('.reward-cta .subsection-title').textContent};})()`);
assert(rw.title === 'Koleksi Badge Eco Guardian', 'guest reward title');
assert(JSON.stringify(rw.stats) === JSON.stringify(['0 / 1000', '0/5', '0/15', '0/5', '—']), 'guest reward stats zeros', rw.stats);
assert(rw.earned === 0 && rw.locked === 5 && !rw.complete && !rw.badge && rw.guardian.includes('guardian-happy'), 'guest reward: 5 locked badges, no hero badge');
assert(rw.hint === 'Teruskan Petualanganmu' && rw.ctas.join('|') === 'Kerjakan Kuis|Ke Peta Level|Lihat Peringkat', 'guest reward CTA labels', rw.ctas);
// badge cards expose names + requirements
const badgeCards = await ev(`[...document.querySelectorAll('.badge-card')].map(function(c){return c.getAttribute('data-badge-id')+'|'+c.querySelector('.badge-card-name').textContent+'|'+c.querySelector('.badge-card-desc').textContent+'|'+c.querySelector('.badge-card-img').getAttribute('src');})`);
assert(badgeCards.length === 5 && badgeCards[0].includes('Trash Hero') && badgeCards[4].includes('Eco Master'), 'five badge cards with names/images', badgeCards);
// partial state
await ev(`(function(){EQ.Storage.setNickname('Mira_01'); EQ.Storage.recordLevelResult('level-1',{completed:true,score:200}); EQ.Storage.recordQuizResult(75); return true;})()`);
await ev(`EQ.Navigation.go('reward')`); await sleep(260);
rw = await ev(`(function(){var root=document.getElementById('reward-content'); var first=root.querySelector('.badge-card[data-badge-id="badge-trash-hero"]'); var second=root.querySelector('.badge-card[data-badge-id="badge-river-protector"]'); return {title:root.querySelector('#reward-title').textContent, stats:[...root.querySelectorAll('.hero-stat')].map(function(s){return s.querySelector('.hero-stat-value').textContent;}), earned:root.querySelectorAll('.badge-card.is-earned').length, locked:root.querySelectorAll('.badge-card.is-locked').length, complete:!!root.querySelector('.reward-hero.is-complete'), firstStars:first.querySelectorAll('.badge-stars .star-icon').length, firstFill:first.querySelectorAll('.badge-stars [src*="star.svg"]').length - first.querySelectorAll('.badge-stars [src*="star-empty"]').length, firstScore:first.querySelector('.badge-score-text')?first.querySelector('.badge-score-text').textContent:null, secondHint:second.querySelector('.badge-card-hint')?second.querySelector('.badge-card-hint').textContent:null, secondStatus:second.querySelector('.badge-status').textContent, firstStatus:first.querySelector('.badge-status').textContent, lockingIcons:root.querySelectorAll('.badge-lock').length};})()`);
assert(rw.title === 'Koleksi Badge Eco Guardian' && !rw.complete, 'partial reward keeps collection title');
assert(JSON.stringify(rw.stats) === JSON.stringify(['200 / 1000', '1/5', '3/15', '1/5', '75/100']), 'partial stats incl. quiz best 75/100', rw.stats);
assert(rw.earned === 1 && rw.locked === 4 && rw.lockingIcons === 4, 'partial: 1 earned, 4 locked');
assert(rw.firstStatus.includes('Terbuka') && rw.firstStars === 3 && rw.firstFill === 3 && rw.firstScore === '200 poin', 'earned badge shows 3 stars & score', rw);
assert(rw.secondStatus.includes('Terkunci') && rw.secondHint === 'Level 2 · River Guardian', 'locked badge shows level hint', rw);
// CTA navigation
await clickText('.reward-cta button', 'Kerjakan Kuis'); await sleep(220);
assert((await active()) === 'screen-quiz', 'reward CTA Kerjakan Kuis → quiz');
await ev(`EQ.Navigation.go('reward')`); await sleep(200);
await clickText('.reward-cta button', 'Ke Peta Level'); await sleep(200);
assert((await active()) === 'screen-map', 'reward CTA Ke Peta Level → map');
await ev(`EQ.Navigation.go('reward')`); await sleep(200);
await clickText('.reward-cta button', 'Lihat Peringkat'); await sleep(200);
assert((await active()) === 'screen-leaderboard', 'reward CTA Lihat Peringkat → leaderboard');

console.log('\n== R5. Profile: rename, audio toggles, persistence ==');
await ev(`EQ.Navigation.go('profile')`); await sleep(260);
let pf = await ev(`(function(){var root=document.getElementById('profile-content'); return {name:root.querySelector('.profile-name').textContent, since:root.querySelector('.profile-since').textContent, stats:[...root.querySelectorAll('.profile-stat')].map(function(s){return s.querySelector('strong').textContent+' '+s.querySelector('span').textContent;}), avatar:root.querySelector('.profile-avatar').getAttribute('src'), switches:[...root.querySelectorAll('[data-profile-switch]')].map(function(b){return {action:b.getAttribute('data-profile-switch'), checked:b.getAttribute('aria-checked'), on:b.classList.contains('is-on'), text:b.querySelector('.switch-text').textContent, icon:b.querySelector('.switch-icon').getAttribute('src')};}), resetDisabled:root.querySelector('.danger-panel .btn--danger').disabled, privacy:root.querySelector('.profile-privacy').textContent};})()`);
assert(pf.name === 'Mira_01' && pf.since.startsWith('Bergabung ') && pf.avatar.includes('guardian-happy'), 'profile shows player name, join date, avatar', pf.name);
assert(JSON.stringify(pf.stats) === JSON.stringify(['200 / 1000 Eco Points', '1/5 Level Selesai', '3/15 Bintang', '1/5 Badge', '0/5 Materi Dibaca', '75/100 Nilai Kuis Terbaik']), 'profile stats accurate', pf.stats);
assert(pf.switches.length === 2 && pf.switches.every(s => s.checked === 'true' && s.on && s.text === 'Nyala'), 'both switches default on', pf.switches);
assert(pf.resetDisabled === false && pf.privacy.includes('localStorage'), 'reset enabled with progress; privacy note present');
// audio toggle via profile switches
await click('[data-profile-switch="music"]'); await sleep(160);
let stg = (await rawState()).settings;
let hdr = await ev(`(function(){var m=document.querySelector('[data-action="toggle-music"]'); return {pressed:m.getAttribute('aria-pressed'), label:m.getAttribute('aria-label'), icon:m.querySelector('img').getAttribute('src')};})()`);
let swM = await ev(`(function(){var b=document.querySelector('[data-profile-switch="music"]'); return {checked:b.getAttribute('aria-checked'), on:b.classList.contains('is-on'), text:b.querySelector('.switch-text').textContent, icon:b.querySelector('.switch-icon').getAttribute('src')};})()`);
assert(stg.musicOn === false && stg.sfxOn === true, 'music switch persists musicOn=false, sfx stays true', stg);
assert(hdr.pressed === 'false' && hdr.label.includes('Nyalakan') && hdr.icon.includes('music-off') && swM.checked === 'false' && !swM.on && swM.text === 'Mati' && swM.icon.includes('music-off'), 'music switch syncs profile + header', { hdr, swM });
await click('[data-profile-switch="sfx"]'); await sleep(160);
stg = (await rawState()).settings;
hdr = await ev(`(function(){var m=document.querySelector('[data-action="toggle-sfx"]'); return {pressed:m.getAttribute('aria-pressed'), label:m.getAttribute('aria-label'), icon:m.querySelector('img').getAttribute('src')};})()`);
let swS = await ev(`(function(){var b=document.querySelector('[data-profile-switch="sfx"]'); return {checked:b.getAttribute('aria-checked'), text:b.querySelector('.switch-text').textContent, icon:b.querySelector('.switch-icon').getAttribute('src')};})()`);
assert(stg.musicOn === false && stg.sfxOn === false, 'sfx switch persists sfxOn=false', stg);
assert(hdr.pressed === 'false' && hdr.icon.includes('sound-off') && swS.checked === 'false' && swS.text === 'Mati' && swS.icon.includes('sound-off'), 'sfx switch syncs profile + header', { hdr, swS });
// header toggles
await click('[data-action="toggle-music"]'); await sleep(140);
stg = (await rawState()).settings;
assert(stg.musicOn === true && (await ev(`document.querySelector('[data-action="toggle-music"]').getAttribute('aria-pressed')`)) === 'true', 'header music button re-enables music', stg);
await click('[data-action="toggle-sfx"]'); await sleep(140);
stg = (await rawState()).settings;
assert(stg.sfxOn === true && (await ev(`document.querySelector('[data-action="toggle-sfx"]').getAttribute('aria-pressed')`)) === 'true', 'header sfx button re-enables sfx', stg);
// set music off again to test persistence
await click('[data-action="toggle-music"]'); await sleep(140);
await h.reload(); await sleep(430); await ev(`window.EQ = window.EcoQuest`);
stg = (await rawState()).settings;
assert(stg.musicOn === false && stg.sfxOn === true, 'settings persist after reload', stg);
assert((await ev(`document.querySelector('[data-action="toggle-music"]').getAttribute('aria-pressed')`)) === 'false' && (await ev(`document.querySelector('[data-action="toggle-sfx"]').getAttribute('aria-pressed')`)) === 'true', 'header reflects persisted settings after reload');
await ev(`EQ.Navigation.go('profile')`); await sleep(250);
assert((await ev(`document.querySelector('[data-profile-switch="music"]').getAttribute('aria-checked')`)) === 'false' && (await ev(`document.querySelector('[data-profile-switch="sfx"]').getAttribute('aria-checked')`)) === 'true', 'profile switches reflect persisted settings');
// rename via modal
await clickText('#profile-content button', 'Ubah Nickname'); await sleep(200);
assert((await topModal()) === 'nickname-modal' && (await ev(`document.getElementById('nickname-input').value`)) === 'Mira_01', 'Ubah Nickname opens modal prefilled');
await ev(`(function(){var i=document.getElementById('nickname-input'); i.value='  Mira   Hijau  '; i.dispatchEvent(new Event('input',{bubbles:true}));})()`);
await click('#nickname-submit'); await sleep(320);
assert((await topModal()) === null, 'nickname modal closes after save');
assert((await ev(`document.getElementById('header-player-name').textContent`)) === 'Mira Hijau', 'rename updates header name');
assert((await ev(`document.querySelector('.profile-name').textContent`)) === 'Mira Hijau', 'rename re-renders profile name');
assert((await rawBoard()).find(e => e.name === 'Mira Hijau') !== undefined, 'rename updates leaderboard entry name', await rawBoard());
assert((await rawState()).player.nickname === 'Mira Hijau' && (await rawState()).settings.musicOn === false, 'rename keeps settings');
const before = (await rawState()).player;
// cancel rename
await clickText('#profile-content button', 'Ubah Nickname'); await sleep(200);
await ev(`(function(){var i=document.getElementById('nickname-input'); i.value='Nama Lain'; i.dispatchEvent(new Event('input',{bubbles:true}));})()`);
await click('#nickname-cancel'); await sleep(200);
assert((await topModal()) === null && (await rawState()).player.nickname === 'Mira Hijau' && (await rawState()).player.id === before.id, 'cancel rename keeps nickname & player id');

console.log('\n== R6. Reset progression (cancel then confirm) ==');
let progressBefore = await rawState();
const snap = JSON.stringify(progressBefore.progress);
await click('#profile-content .danger-panel .btn--danger'); await sleep(200);
assert((await topModal()) === 'confirm-modal' && (await ev(`document.getElementById('confirm-title').textContent`)) === 'Reset seluruh progres?', 'reset asks confirm');
assert((await ev(`document.getElementById('confirm-message').textContent`)).includes('tidak dapat dibatalkan'), 'reset confirm explains consequence');
await click('#confirm-cancel'); await sleep(180);
assert((await topModal()) === null && JSON.stringify((await rawState()).progress) === snap, 'cancel reset leaves progress untouched');
// confirm
await click('#profile-content .danger-panel .btn--danger'); await sleep(180);
await click('#confirm-ok'); await sleep(320);
let after = await rawState();
assert(after.player && after.player.nickname === 'Mira Hijau' && after.player.id === before.id, 'reset keeps player identity');
assert(JSON.stringify(after.settings) === JSON.stringify({ musicOn: false, sfxOn: true }), 'reset keeps audio settings', after.settings);
assert(Object.keys(after.progress.levels).length === 0 && after.progress.materialsRead.length === 0 && after.progress.badges.length === 0, 'reset clears levels, materials, badges', after.progress);
assert(after.progress.quiz.attempts === 0 && after.progress.quiz.bestScore === null && after.progress.quiz.lastScore === null && after.progress.quiz.lastDate === null, 'reset clears quiz stats', after.progress.quiz);
const boardAfter = await rawBoard();
assert(boardAfter.length === 1 && boardAfter[0].name === 'Mira Hijau' && boardAfter[0].totalScore === 0 && boardAfter[0].levelsCompleted === 0 && boardAfter[0].badges === 0, 'reset clears leaderboard then re-adds 0-score entry', boardAfter);
assert((await ev(`document.getElementById('header-player-name').textContent`)) === 'Mira Hijau', 'header keeps nickname after reset');
assert((await ev(`document.getElementById('toast').classList.contains('is-visible')`)) && (await ev(`document.getElementById('toast').textContent`)).includes('Progres berhasil direset'), 'reset shows info toast');
pf = await ev(`(function(){var root=document.getElementById('profile-content'); return {stats:[...root.querySelectorAll('.profile-stat')].map(function(s){return s.querySelector('strong').textContent+' '+s.querySelector('span').textContent;}), resetDisabled:root.querySelector('.danger-panel .btn--danger').disabled};})()`);
assert(JSON.stringify(pf.stats) === JSON.stringify(['0 / 1000 Eco Points', '0/5 Level Selesai', '0/15 Bintang', '0/5 Badge', '0/5 Materi Dibaca', '— Nilai Kuis Terbaik']), 'profile stats reset to zero', pf.stats);
assert(pf.resetDisabled === true, 'reset button disabled when nothing to reset');
// sidebar / cover state after leaving profile
await ev(`EQ.Navigation.go('home')`); await sleep(220);
assert((await ev(`document.querySelector('.cover-stats').textContent`)).includes('0 Eco Points') && (await ev(`document.getElementById('cover-start-label').textContent`)) === 'Lanjutkan Petualangan', 'cover reflects reset state and existing player');
// guest profile state
await ev(`localStorage.clear()`); await boot('#/home');
await ev(`EQ.Navigation.go('profile')`); await sleep(240);
const guestPf = await ev(`document.getElementById('profile-content').textContent`);
assert(guestPf.includes('Belum ada nickname') && guestPf.includes('Isi Nickname') && !guestPf.includes('Reset Progres'), 'guest profile shows CTA, hides player reset panel');
assert(await ev(`document.getElementById('cover-start-label').textContent === 'Mulai Petualangan'`), 'guest cover label');
await clickText('#profile-content button', 'Isi Nickname'); await sleep(180);
assert((await topModal()) === 'nickname-modal', 'Isi Nickname opens nickname modal');
await ev(`(function(){var i=document.getElementById('nickname-input'); i.value='Tester Baru'; i.dispatchEvent(new Event('input',{bubbles:true}));})()`);
await click('#nickname-submit'); await sleep(300);
assert((await ev(`document.querySelector('.profile-name').textContent`)) === 'Tester Baru' && (await ev(`document.getElementById('header-player-name').textContent`)) === 'Tester Baru', 'saving from profile renders player card + header');
assert((await rawBoard()).length === 1 && (await rawBoard())[0].totalScore === 0, 'new player gets 0-score leaderboard entry');

console.log('\n== CONSOLE/ERRORS ==');
console.log('errors:', JSON.stringify(h.errors));
console.log('console:', JSON.stringify(h.consoleMsgs));
assert(h.errors.length === 0, 'no runtime/log errors');
assert(h.consoleMsgs.filter(m => m.startsWith('error')).length === 0, 'no console errors');
console.log(`\nRESULT: passed=${passed} failed=${failed}`);
if (failed) console.log('FAILED:', fails);
process.exit(failed ? 1 : 0);
