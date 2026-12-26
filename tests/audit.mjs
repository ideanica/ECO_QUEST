import { connect, makeHelpers } from './cdp.mjs';
const cdp = await connect(); const h = makeHelpers(cdp);
await cdp.send('Runtime.enable'); await cdp.send('Page.enable'); await cdp.send('Log.enable'); await cdp.send('Network.enable'); await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
const ev = h.evaluate; const sleep = h.sleep;
const netFails = []; const netBad = []; const requests = [];
cdp.on('Network.responseReceived', p => {
  requests.push(p.response.url);
  if (p.response.status >= 400) netBad.push(p.response.status + ' ' + p.response.url);
});
cdp.on('Network.loadingFailed', p => { netFails.push(p.errorText + ' ' + (p.requestId || '')); });
const BASE = 'http://127.0.0.1:8000/index.html';
let seq = 0;
async function boot(hash) { await h.navigate(BASE + '?a=' + (++seq) + (hash || '')); await ev(`window.EQ = window.EcoQuest`); }
let pass = 0, fail = 0; const fails = [];
function assert(c, m, extra) { if (c) { pass++; } else { fail++; fails.push(m + (extra !== undefined ? ' :: ' + JSON.stringify(extra) : '')); console.log('FAIL', m, extra === undefined ? '' : JSON.stringify(extra)); } }
await h.setViewport(1400, 1000);
await boot('#/home');
await ev(`localStorage.clear()`);
await h.navigate(BASE + '?a=clr#/home'); await ev(`window.EQ = window.EcoQuest`);
await ev(`(function(){var S=EQ.Storage; S.setNickname('Audit_01'); S.recordLevelResult('level-1',{completed:true,score:200}); S.recordLevelResult('level-2',{completed:true,score:200}); S.recordLevelResult('level-3',{completed:true,score:160}); S.recordLevelResult('level-4',{completed:true,score:200}); S.markMaterialRead('jenis-sampah'); S.recordQuizResult(84);})()`);
for (const r of ['home','guide','learn','map','reward','leaderboard','leaderboard-empty','profile','quiz']) {
  if (r === 'leaderboard-empty') { await ev(`localStorage.setItem('ecoQuest.leaderboard.v1','[]')`); await ev(`EQ.Navigation.go('leaderboard',{force:true})`); await sleep(250); continue; }
  await ev(`EQ.Navigation.go('${r}',{force:true})`); await sleep(260);
}
// open quiz question & check quiz assets
await ev(`EQ.Navigation.go('quiz',{force:true})`); await sleep(250);
await ev(`document.querySelector('.quiz-hero .btn--primary').click()`); await sleep(300);
await ev(`document.querySelectorAll('.quiz-option')[0].click()`); await sleep(120);
await ev(`document.querySelector('.quiz-footer .btn--primary').click()`); await sleep(250);
// game L5 (has classify + choice)
await ev(`document.querySelectorAll('.quiz-option')[0].click()`); await sleep(80);
await ev(`EQ.UI.Modal.closeAll()`).catch(()=>{});
await ev(`EQ.Navigation.go('map',{force:true})`); await sleep(300);
await ev(`document.querySelector('.level-card[data-level-id="level-5"] button').click()`); await sleep(350);
await ev(`document.getElementById('intro-start').click()`); await sleep(500);
await ev(`(function(){var s=EQ.Game.state(); var G=EQ.Game._debug; var guard=0; while(s.sessionLive && s.status!=='finished' && guard++<40){ var st=s.steps[s.index]; if(!st) break; if(s.status==='feedback'){ G.continueAfterFeedback(); } else { var ans = st.type==='classify' ? EQ.Data.getTrashItem(st.itemId).category : st.options.find(function(o){return o.correct;}).id; G.submitAnswer(ans); } } return s.status;})()`);
await sleep(400);
// badge modal then reward
await ev(`document.querySelector('#level-result-actions .btn--primary').click()`); await sleep(400);
await ev(`document.getElementById('badge-continue').click()`); await sleep(350);
console.log('asset requests:', requests.length, '| bad:', netBad.length, '| failed:', netFails.length);
assert(netBad.length === 0, 'no HTTP >= 400 responses', netBad);
assert(netFails.length === 0, 'no failed network loads', netFails);
const missing = await ev(`(function(){var imgs=[...document.images]; return imgs.filter(function(i){return !i.complete || i.naturalWidth===0;}).map(function(i){return i.getAttribute('src');});})()`);
assert(missing.length === 0, 'all visible <img> loaded', missing);

// ---- reduced motion ----
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
await ev(`EQ.Navigation.go('home', {force:true})`); await sleep(300);
const rm = await ev(`(function(){
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var helper = EQ.UI.prefersReducedMotion();
  function eff(el){ var cs=getComputedStyle(el); return {ad: cs.animationDuration, an: cs.animationName, td: cs.transitionDuration}; }
  var cover = document.querySelector('.cover-char--guardian');
  var btn = document.querySelector('.btn');
  var deco = document.querySelector('.cover-sun, .cover-deco, .floating, [class*="float"]') || document.querySelector('.screen.is-active *');
  return { mq: mq, helper: helper, cover: cover?eff(cover):null, btn: btn?eff(btn):null, decoClass: deco?deco.className:null, deco: deco?eff(deco):null, scrollBehavior:getComputedStyle(document.documentElement).scrollBehavior };
})()`);
console.log('reduced-motion:', JSON.stringify(rm));
assert(rm.mq === true && rm.helper === true, 'reduced motion detected by media query + helper');
assert(rm.scrollBehavior === 'auto', 'scroll-behavior auto under reduced motion', rm.scrollBehavior);
function noAnim(o) { return !o || (parseFloat(o.ad) <= 0.001 && parseFloat(o.td) <= 0.001); }
assert(noAnim(rm.btn), 'button transitions/animations disabled under reduced motion', rm.btn);
// start game in reduced motion: feedback scrollIntoView must not throw, timer still works
await ev(`EQ.Navigation.go('map',{force:true})`); await sleep(250);
await ev(`document.querySelector('.level-card[data-level-id="level-1"] button').click()`); await sleep(300);
await ev(`document.getElementById('intro-start').click()`); await sleep(400);
await ev(`document.querySelector('.trash-item').click()`); await sleep(60);
const cat = await ev(`(function(){var s=EQ.Game.state(); return EQ.Data.getTrashItem(s.steps[s.index].itemId).category;})()`);
await ev(`document.querySelector('.bin[data-category="${cat}"]').click()`); await sleep(350);
const gs = await ev(`(function(){var s=EQ.Game.state(); return {status:s.status, correct:s.correct, score:s.score, live:s.sessionLive, timerRunning:s.timer.running};})()`);
assert(gs.status === 'feedback' && gs.correct === 1 && gs.score === 10 && gs.timerRunning, 'gameplay works under reduced motion', gs);
await ev(`document.querySelector('.feedback-next').click()`); await sleep(200);
await ev(`document.getElementById('game-pause-btn').click()`); await sleep(200);
await ev(`document.getElementById('pause-resume').click()`); await sleep(200);
await ev(`EQ.Game.requestExit('map', { force: true })`); await sleep(300);
// back to no-preference
await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
console.log(`AUDIT RESULT: passed=${pass} failed=${fail}`);
if (fails.length) console.log(fails);
console.log('errors', JSON.stringify(h.errors.slice(0,5)), 'console', JSON.stringify(h.consoleMsgs.slice(0,5)));
process.exit(0);
