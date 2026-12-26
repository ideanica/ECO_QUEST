import { connect, makeHelpers } from './cdp.mjs';
const cdp = await connect(); const h = makeHelpers(cdp);
await cdp.send('Runtime.enable'); await cdp.send('Page.enable'); await cdp.send('Log.enable'); await cdp.send('Network.enable'); await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
const sleep = h.sleep; const ev = h.evaluate;
const BASE = 'http://127.0.0.1:8000/index.html';
let seq = 0;
async function boot(hash) { await h.navigate(BASE + '?v=' + (++seq) + (hash || '')); await sleep(330); await ev(`window.EQ = window.EcoQuest`); }
await h.setViewport(1400, 1000); await boot('#/home');
await ev(`localStorage.clear()`); await boot('#/home');
await ev(`(function(){var S=EQ.Storage; S.setNickname('Mira_01'); S.recordLevelResult('level-1',{completed:true,score:200}); S.recordLevelResult('level-2',{completed:true,score:160}); S.recordLevelResult('level-3',{completed:true,score:200}); S.markMaterialRead('jenis-sampah'); S.markMaterialRead('prinsip-3r'); S.recordQuizResult(75); S.recordQuizResult(92);
 var lb=JSON.parse(localStorage.getItem('ecoQuest.leaderboard.v1')||'[]');
 var extra=[{playerId:'q1',name:'Rina',totalScore:700,levelsCompleted:4,badges:4,date:'2026-01-02T00:00:00Z'},{playerId:'q2',name:'Joko',totalScore:560,levelsCompleted:3,badges:3,date:'2026-01-01T00:00:00Z'},{playerId:'q3',name:'Lina',totalScore:150,levelsCompleted:1,badges:1,date:'2026-01-03T00:00:00Z'},{playerId:'q4',name:'Tono',totalScore:0,levelsCompleted:0,badges:0,date:'2026-01-04T00:00:00Z'}];
 localStorage.setItem('ecoQuest.leaderboard.v1', JSON.stringify(lb.concat(extra))); return true;})()`);
await boot('#/home');

const widths = [360, 390, 768, 1024, 1400];
const routes = ['home', 'guide', 'about', 'learn', 'map', 'reward', 'leaderboard', 'quiz', 'profile'];
const problems = [];
async function checkOverflow(label) {
  const res = await ev(`(function(){
    var vw = window.innerWidth;
    var doc = document.documentElement;
    var out = { vw: vw, scrollW: doc.scrollWidth, bodyScrollW: document.body.scrollWidth, offenders: [] };
    var active = document.querySelector('.screen.is-active');
    if (!active) return out;
    var all = active.querySelectorAll('*');
    for (var i=0;i<all.length;i++) {
      var el = all[i];
      if (el.closest('[hidden]')) continue;
      var cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      var r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.right > vw + 1.5 || r.left < -1.5) {
        // ignore intentional offscreen decorations inside overflow-hidden ancestors
        var p = el.parentElement, clipped = false;
        while (p && p !== active) { var pcs = getComputedStyle(p); if (/(hidden|clip)/.test(pcs.overflowX) || pcs.overflow === 'hidden' || pcs.overflow === 'clip') { clipped = true; break; } p = p.parentElement; }
        if (!clipped) {
          var q = el.parentElement, inScroller = false;
          while (q && q !== active) {
            var qcs = getComputedStyle(q);
            if (/(auto|scroll)/.test(qcs.overflowX) || /(auto|scroll)/.test(qcs.overflow)) {
              var qr = q.getBoundingClientRect();
              if (qr.left >= -1.5 && qr.right <= vw + 1.5) { inScroller = true; break; }
            }
            q = q.parentElement;
          }
          if (!inScroller) out.offenders.push({ tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0,60), id: el.id, left: Math.round(r.left), right: Math.round(r.right), w: Math.round(r.width) });
        }
      }
    }
    out.offenders = out.offenders.slice(0, 6);
    return out;
  })()`);
  const bad = res.scrollW > res.vw + 1 || res.offenders.length;
  if (bad) problems.push({ label, ...res });
  return res;
}
for (const w of widths) {
  await h.setViewport(w, w < 500 ? 800 : 950);
  for (const r of routes) {
    if (r === 'quiz') {
      await ev(`EQ.Navigation.go('quiz', {force:true})`); await sleep(160);
      await checkOverflow(`quiz-intro@${w}`);
      continue;
    }
    await ev(`EQ.Navigation.go('${r}', {force:true})`); await sleep(200);
    await checkOverflow(`${r}@${w}`);
  }
}
console.log('SCREEN OVERFLOW PROBLEMS:', problems.length);
for (const p of problems) console.log(JSON.stringify(p));
// modals at 360 width: nickname, intro, pause, confirm
const modalProblems = [];
async function checkModal(label, modalId) {
  const res = await ev(`(function(){
    var vw = window.innerWidth; var m=document.getElementById(${JSON.stringify(modalId)}); var card=m.querySelector('.modal-card')||m.firstElementChild;
    var r=card.getBoundingClientRect(); var cr=m.getBoundingClientRect();
    return { vw:vw, scrollW:document.documentElement.scrollWidth, modal:{l:Math.round(cr.left),r:Math.round(cr.right),t:Math.round(cr.top),b:Math.round(cr.bottom),w:Math.round(cr.width),h:Math.round(cr.height)}, card:{l:Math.round(r.left),r:Math.round(r.right),t:Math.round(r.top),b:Math.round(r.bottom),w:Math.round(r.width),h:Math.round(r.height)}, innerH:window.innerHeight, hidden:m.hidden };
  })()`);
  const bad = res.scrollW > res.vw + 1 || res.modal.l < -1 || res.modal.r > res.vw + 1 || res.modal.t < -1 || res.modal.b > res.innerH + 1;
  if (bad) modalProblems.push({ label, ...res });
  return res;
}
for (const w of [360, 390]) {
  await h.setViewport(w, 740);
  await boot('#/home');
  await ev(`EQ.App.openNicknameModal({})`); await sleep(280);
  await checkModal(`nickname@${w}`, 'nickname-modal');
  await ev(`EQ.UI.Modal.closeAll()`); await sleep(120);
  await ev(`EQ.Navigation.go('map', {force:true})`); await sleep(200);
  await ev(`document.querySelector('.level-card[data-level-id="level-2"] button').click()`); await sleep(260);
  await checkModal(`intro@${w}`, 'level-intro-modal');
  await ev(`document.getElementById('intro-cancel').click()`); await sleep(160);
  // pause + confirm inside L2
  await ev(`document.querySelector('.level-card[data-level-id="level-2"] button').click()`); await sleep(220);
  await ev(`document.getElementById('intro-start').click()`); await sleep(360);
  await ev(`document.getElementById('game-pause-btn').click()`); await sleep(220);
  await checkModal(`pause@${w}`, 'pause-modal');
  await ev(`document.getElementById('pause-exit').click()`); await sleep(220);
  await checkModal(`confirm@${w}`, 'confirm-modal');
  await ev(`document.getElementById('confirm-cancel').click()`); await sleep(160);
  await ev(`document.getElementById('pause-resume').click()`); await sleep(160);
  // force time-up result
  await ev(`(function(){var t=EQ.Game.state().timer; t.endTime=performance.now()-5; t.remainingMs=0; return true;})()`);
  await sleep(450);
  await checkModal(`result-timeup@${w}`, 'level-result-modal');
  await ev(`EQ.Game.requestExit('map', {force:true})`).catch(()=>{});
  // close result & exit if needed
}
// full-screen modal result height must fit and be scrollable; check result modal card height <= innerH? allow scroll within modal
console.log('MODAL PROBLEMS:', modalProblems.length);
for (const p of modalProblems) console.log(JSON.stringify(p));
console.log('errors', JSON.stringify(h.errors.slice(0,5)), 'console', JSON.stringify(h.consoleMsgs.slice(0,5)));
process.exit(0);
