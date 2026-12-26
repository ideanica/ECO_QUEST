import { connect, makeHelpers } from './cdp.mjs';
const cdp = await connect(); const h = makeHelpers(cdp);
await cdp.send('Runtime.enable'); await cdp.send('Page.enable'); await cdp.send('Log.enable');
const sleep = h.sleep;
let passed = 0, failed = 0; const fails = [];
function assert(c, m, extra) { if (c) { passed++; console.log('  ok - ' + m); } else { failed++; fails.push(m); console.log('  FAIL - ' + m + (extra !== undefined ? ' :: ' + JSON.stringify(extra) : '')); } }
const ev = (e) => h.evaluate(e);
const click = (sel) => ev(`(function(){var el=document.querySelector(${JSON.stringify(sel)}); if(!el) return 'MISSING'; el.click(); return 'ok';})()`);
const clickText = (sel, text) => ev(`(function(){var els=[...document.querySelectorAll(${JSON.stringify(sel)})]; var el=els.find(e=>e.textContent.replace(/\\s+/g,' ').includes(${JSON.stringify(text)})); if(!el) return 'MISSING'; el.click(); return 'ok';})()`);
const rawState = () => ev(`JSON.parse(localStorage.getItem('ecoQuest.state.v1')||'null')`);
const gs = () => ev(`(function(){var s=EQ.Game.state(); return {sessionLive:s.sessionLive,status:s.status,levelId:s.levelId,index:s.index,correct:s.correct,wrong:s.wrong,score:s.score,answers:s.answers.length,timeUp:s.timeUp,result:s.result,pendingBadge:s.pendingBadge,timer:s.timer?{running:s.timer.running,expired:s.timer.expired,remainingMs:s.timer.remainingMs,paused:Object.keys(s.timer.pausedReasons)}:null};})()`);
const modalTop = () => ev(`(function(){var t=EQ.UI.Modal.top(); return t?t.el.id:null;})()`);
const wait = sleep;
const pressEsc = () => ev(`document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}))`);
function ms(n=140){ return sleep(n); }

async function answer(correct = true, drag = false) {
  const info = await ev(`(function(){var s=EQ.Game.state(); var st=s.steps[s.index]; if(st.type==='classify'){var it=EQ.Data.getTrashItem(st.itemId); var cats=['organik','anorganik','b3']; return {type:st.type, answer:it.category, wrong:cats.find(c=>c!==it.category)};} var opts=st.options; return {type:st.type, answer:opts.find(o=>o.correct).id, wrong:(opts.find(o=>!o.correct)||{}).id};})()`);
  const pick = correct ? info.answer : info.wrong;
  if (info.type === 'classify') {
    if (drag) {
      const res = await ev(`(function(){var item=document.querySelector('.trash-item'); var bin=document.querySelector('.bin[data-category="${pick}"]'); if(!item||!bin) return 'MISSING'; var dt=new DataTransfer(); item.dispatchEvent(new DragEvent('dragstart',{bubbles:true,cancelable:true,dataTransfer:dt})); var sel=item.classList.contains('is-selected'); bin.dispatchEvent(new DragEvent('dragenter',{bubbles:true,cancelable:true,dataTransfer:dt})); bin.dispatchEvent(new DragEvent('dragover',{bubbles:true,cancelable:true,dataTransfer:dt})); var over=bin.classList.contains('is-dragover'); bin.dispatchEvent(new DragEvent('drop',{bubbles:true,cancelable:true,dataTransfer:dt})); item.dispatchEvent(new DragEvent('dragend',{bubbles:true,cancelable:true,dataTransfer:dt})); return {sel:sel,over:over};})()`);
      if (correct && res.sel !== true) console.log('   drag info:', JSON.stringify(res));
    } else {
      await click('.trash-item'); await ms(40); await click(`.bin[data-category="${pick}"]`);
    }
  } else if (info.type === 'spot') {
    await click(`.spot-card[data-option-id="${pick}"]`);
  } else {
    await click(`.option-card[data-option-id="${pick}"]`);
  }
  await h.waitFor(`EQ.Game.state().status === 'feedback' || EQ.Game.state().status === 'finished'`, 2000, 'feedback');
  return info;
}
async function finishStep() { await click('.feedback-next'); await ms(120); }

async function runPerfect(levelId, expected, useDragOnFirstClassify) {
  await h.waitFor(`document.querySelector('.screen.is-active').id === 'screen-game' && EQ.Game.state().sessionLive`, 3000, 'game active for ' + levelId);
  await ms(220);
  const scene = await ev(`document.getElementById('game-scene').className`);
  assert(scene.includes('game-scene--' + expected.scene), `${levelId}: scene ${expected.scene} rendered`, scene);
  assert((await ev(`document.getElementById('hud-level-name').textContent`)) === expected.name, `${levelId}: HUD name ${expected.name}`);
  let dragged = false;
  for (let i = 0; i < 12; i++) {
    const t = await ev(`EQ.Game.state().steps[EQ.Game.state().index].type`);
    const doDrag = useDragOnFirstClassify && !dragged && t === 'classify';
    if (doDrag) dragged = true;
    await answer(true, doDrag);
    const s = await gs();
    if (doDrag) {
      assert(s.status === 'feedback' && s.score === 10, `${levelId}: drag & drop answers classify step`, s);
      assert(await ev(`document.querySelector('.trash-item').classList.contains('is-correct')`), `${levelId}: dropped item marked correct`);
    }
    if (i < 11) await finishStep();
  }
  await click('.feedback-next');
  await h.waitFor(`!document.getElementById('level-result-modal').hidden`, 2500, 'result modal ' + levelId);
  await ms(180);
  return dragged;
}

// ===== SETUP =====
await h.setViewport(1400, 1000);
await h.navigate('http://127.0.0.1:8000/index.html#/home'); await wait(300);
await ev(`localStorage.clear()`); await h.reload(); await wait(500);
await ev(`window.EQ = window.EcoQuest`);
await ev(`(function(){EQ.Storage.setNickname('Mira_01'); EQ.Storage.recordLevelResult('level-1',{completed:true,score:200,stars:3}); EQ.Navigation.go('map',{force:true});})()`);
await wait(300);

console.log('\n== I. Pure scoring rules & timer unit checks ==');
let sres = await ev(`(function(){var S=EQ.Scoring; var out={}; out.max=S.getMaxScore(EQ.Data.getLevel('level-1')); out.stars=[S.calculateStars(200,200),S.calculateStars(191,200),S.calculateStars(190,200),S.calculateStars(189,200),S.calculateStars(160,200),S.calculateStars(159,200),S.calculateStars(120,200),S.calculateStars(119,200),S.calculateStars(0,200)]; out.perfect=S.calculateResult({correct:12,wrong:0,completed:true,stepCount:12}); out.oneWrong=S.calculateResult({correct:11,wrong:1,completed:8>9?0:0,stepCount:12}); out.oneWrong.completed=true; out.oneWrong=S.calculateResult({correct:11,wrong:1,completed:true,stepCount:12}); out.twoWrong=S.calculateResult({correct:10,wrong:2,completed:true,stepCount:12}); out.fiveWrong=S.calculateResult({correct:7,wrong:5,completed:true,stepCount:12}); out.sixWrong=S.calculateResult({correct:6,wrong:6,completed:true,stepCount:12}); out.timeUp=S.calculateResult({correct:8,wrong:0,completed:false,stepCount:12}); return out;})()`);
assert(sres.max === 200, 'max score for 12 steps = 200', sres.max);
assert(JSON.stringify(sres.stars) === JSON.stringify([3,3,3,2,2,1,1,0,0]), 'star thresholds 60/80/95% exact', sres.stars);
assert(sres.perfect.score === 200 && sres.perfect.perfectBonus === 30 && sres.perfect.completionBonus === 50 && sres.perfect.answerPoints === 120, 'perfect result = 120+50+30', sres.perfect);
assert(sres.oneWrong.score === 160 && sres.oneWrong.perfectBonus === 0 && sres.oneWrong.stars === 2, 'one wrong = 160 (2 stars)', sres.oneWrong);
assert(sres.twoWrong.score === 150 && sres.twoWrong.stars === 1, 'two wrong = 150 (1 star)', sres.twoWrong);
assert(sres.fiveWrong.score === 120 && sres.fiveWrong.stars === 1, 'five wrong = 120 (1 star)', sres.fiveWrong);
assert(sres.sixWrong.score === 110 && sres.sixWrong.stars === 0, 'six wrong = 110 (0 stars)', sres.sixWrong);
assert(sres.timeUp.score === 80 && sres.timeUp.completionBonus === 0 && sres.timeUp.perfectBonus === 0 && sres.timeUp.stars === 0, 'time up: answers only, no bonuses/stars', sres.timeUp);
const timerRes = await ev(`(function(){var ticks=0, expired=0; var t=new EQ.Timer(0,{onTick:function(){ticks++;},onExpire:function(){expired++;}}); t.start(); t._tick(); t._tick(); return {ticks:ticks,expired:expired,running:t.running,remaining:t.remainingMs};})()`);
assert(timerRes.expired === 1 && !timerRes.running && timerRes.remaining === 0, 'timer expires once and stops', timerRes);

console.log('\n== J. Level 2 intro, pause, escape, restart, exit confirmations ==');
assert(await ev(`document.querySelectorAll('.level-card--completed').length`) === 1 && await ev(`document.querySelectorAll('.level-card--unlocked').length`) === 1, 'seeded map: L1 complete, L2 unlocked');
await click('.level-card[data-level-id="level-2"] button'); await wait(220);
assert(!(await ev(`document.getElementById('level-intro-modal').hidden`)), 'L2 intro opens');
assert((await ev(`document.getElementById('intro-title').textContent`)) === 'River Guardian', 'L2 intro title');
assert((await ev(`document.getElementById('intro-duration').textContent`)) === '90 detik', 'L2 intro duration 90');
await click('#intro-start'); await wait(300);
let g = await gs();
assert(g.sessionLive && g.status === 'playing' && g.levelId === 'level-2' && g.timer.running, 'L2 playing with timer', g);
assert((await ev(`document.getElementById('hud-timer').textContent`)).match(/^01:(2[5-9]|30)$/) !== null, 'HUD timer starts near 01:30', await ev(`document.getElementById('hud-timer').textContent`));
assert((await ev(`document.querySelectorAll('.option-card').length`)) >= 3, 'choice options rendered');

// pause via button
await click('#game-pause-btn'); await wait(160);
g = await gs();
assert(g.status === 'paused' && g.timer.paused.includes('pause-overlay') && (await modalTop()) === 'pause-modal', 'pause opens modal, pauses timer', g);
let r1 = await ev(`EQ.Game.state().timer.remainingMs`); await wait(300); let r2 = await ev(`EQ.Game.state().timer.remainingMs`);
assert(r1 === r2, 'remaining time frozen during pause', { r1, r2 });
await click('#pause-resume'); await wait(180);
g = await gs();
assert(g.status === 'playing' && g.timer.paused.length === 0 && (await modalTop()) === null, 'resume closes modal and resumes timer', g);
r1 = await ev(`EQ.Game.state().timer.remainingMs`); await wait(260); r2 = await ev(`EQ.Game.state().timer.remainingMs`);
assert(r2 < r1, 'timer runs after resume', { r1, r2 });

// Escape open/close
await pressEsc(); await wait(160);
g = await gs();
assert(g.status === 'paused' && (await modalTop()) === 'pause-modal' && g.timer.paused.includes('pause-overlay'), 'Escape opens pause modal');
await pressEsc(); await wait(220);
g = await gs();
assert(g.status === 'playing' && (await modalTop()) === null && g.timer.paused.length === 0, 'Escape closes pause without reopening', g);

// pause -> exit -> cancel -> resume
await click('#game-pause-btn'); await wait(140);
await click('#pause-exit'); await wait(160);
assert((await modalTop()) === 'confirm-modal' && (await ev(`document.getElementById('confirm-title').textContent`)) === 'Keluar dari misi?', 'pause exit opens confirm');
assert((await ev(`location.hash`)) === '#/game' && (await gs()).sessionLive, 'still in game while exit confirm open');
await click('#confirm-cancel'); await wait(160);
g = await gs();
assert((await modalTop()) === 'pause-modal' && g.status === 'paused' && g.sessionLive, 'cancel exit returns to pause modal', { top: await modalTop(), g });
await click('#pause-resume'); await wait(160);
assert((await gs()).status === 'playing', 'resume after cancel');

// pause -> restart -> cancel -> restart
await click('#game-pause-btn'); await wait(120);
await click('#pause-restart'); await wait(150);
assert((await modalTop()) === 'confirm-modal' && (await ev(`document.getElementById('confirm-title').textContent`)) === 'Ulangi misi dari awal?', 'restart opens confirm');
await click('#confirm-cancel'); await wait(150);
g = await gs();
assert((await modalTop()) === 'pause-modal' && g.status === 'paused' && g.index === 0 && g.score === 0, 'cancel restart keeps pause state');
await click('#pause-restart'); await wait(140);
await click('#confirm-ok'); await wait(320);
g = await gs();
assert(g.sessionLive && g.status === 'playing' && g.index === 0 && g.answers === 0 && g.score === 0 && g.timer.running, 'restart starts fresh session', g);
assert((await modalTop()) === null, 'all modals closed after restart');
assert((await ev(`document.getElementById('hud-timer').textContent`)).match(/^01:(2[6-9]|30)$/) !== null, 'timer reset after restart', await ev(`document.getElementById('hud-timer').textContent`));

// answer one then HUD exit cancel/resume
await answer(true); let st2 = await gs();
assert(st2.score === 10 && st2.status === 'feedback', 'L2 correct choice gives +10');
await finishStep();
g = await gs();
assert(g.index === 1 && g.status === 'playing', 'advanced to L2 step 2');
let beforeExitRemain = await ev(`EQ.Game.state().timer.remainingMs`);
await click('#game-exit-btn'); await wait(160);
g = await gs();
assert((await modalTop()) === 'confirm-modal' && g.timer.paused.includes('exit-confirm') && g.status === 'paused', 'HUD exit confirms and pauses timer', g);
assert((await ev(`location.hash`)) === '#/game', 'hash stays #/game during exit confirm');
r1 = await ev(`EQ.Game.state().timer.remainingMs`); await wait(250); r2 = await ev(`EQ.Game.state().timer.remainingMs`);
assert(r1 === r2, 'timer frozen during exit confirm');
await click('#confirm-cancel'); await wait(180);
g = await gs();
assert(g.status === 'playing' && g.timer.paused.length === 0 && g.timer.running || g.timer.paused.length === 0, 'cancel HUD exit resumes', g);
assert((await ev(`location.hash`)) === '#/game' && g.sessionLive, 'cancel HUD exit keeps session');

// navigation guard via nav link
await click('a[data-nav="learn"]'); await wait(180);
g = await gs();
assert((await modalTop()) === 'confirm-modal' && (await ev(`location.hash`)) === '#/game' && g.status === 'paused' && g.timer.paused.includes('exit-confirm'), 'nav link guard opens confirm, stays in game', { top: await modalTop(), hash: await ev(`location.hash`), g });
await click('#confirm-cancel'); await wait(180);
g = await gs();
assert(g.status === 'playing' && g.sessionLive && (await modalTop()) === null, 'cancel nav guard resumes play');
// popstate guard: change hash directly
await ev(`location.hash = '#/home'`); await wait(260);
g = await gs();
assert((await modalTop()) === 'confirm-modal' && (await ev(`location.hash`)) === '#/game' && g.sessionLive, 'manual hash change intercepted by guard', { top: await modalTop(), hash: await ev(`location.hash`) });
await click('#confirm-cancel'); await wait(150);
// now confirm exit to home
await ev(`location.hash = '#/home'`); await wait(220);
await click('#confirm-ok'); await wait(320);
assert((await ev(`location.hash`)) === '#/home' && (await ev(`document.querySelector('.screen.is-active').id`)) === 'screen-home', 'confirming hash guard exits to target home');
g = await gs();
assert(!g.sessionLive && g.status === 'idle' && g.timer === null, 'session cleaned after confirmed exit', g);
let rs = await rawState();
assert(!rs.progress.levels['level-2'], 'aborted session records no attempt');
assert(rs.progress.badges.length === 1, 'aborted session awards no badge');

console.log('\n== K. Time-up path (no completion, no unlock, no badge) ==');
await ev(`EQ.Navigation.go('map',{force:true})`); await wait(220);
await click('.level-card[data-level-id="level-2"] button'); await wait(180);
await click('#intro-start'); await wait(250);
await answer(true); await finishStep();
await answer(true); await finishStep();
g = await gs();
assert(g.correct === 2 && g.score === 20 && g.index === 2, 'before time-up: 2 correct', g);
// force countdown expiry through real tick
await ev(`(function(){var t=EQ.Game.state().timer; t.endTime = performance.now() - 5; t.remainingMs = 0; return true;})()`);
await h.waitFor(`!document.getElementById('level-result-modal').hidden`, 2500, 'timeup result');
await wait(180);
g = await gs();
assert(g.status === 'finished' && g.timeUp === true && !g.sessionLive && g.timer === null, 'time-up finishes session & stops timer', g);
const txt = await ev(`document.getElementById('level-result-content').textContent`);
assert(txt.includes('Waktu Habis!'), 'time-up result title');
assert(txt.includes('20 / 200'), 'time-up score = answer points only (20/200)', txt.slice(0, 300));
assert(txt.includes('Belum didapat (waktu habis)'), 'time-up no completion bonus row');
assert((await ev(`document.querySelectorAll('#level-result-content .star-icon.is-filled').length`)) === 0, 'time-up shows 0 stars');
assert((await ev(`document.getElementById('level-result-actions').textContent`)).includes('Coba Lagi') && !(await ev(`document.getElementById('level-result-actions').textContent`)).includes('Lanjut ke'), 'time-up actions: Coba Lagi + Kembali ke Peta only');
assert(await ev(`document.querySelectorAll('.option-card').length > 0 && [...document.querySelectorAll('.option-card')].every(b=>b.disabled)`), 'inputs disabled after time-up');
rs = await rawState();
let rec2 = rs.progress.levels['level-2'];
assert(rec2.attempts === 1 && rec2.lastScore === 20 && rec2.completed === false && rec2.bestScore === 0 && rec2.bestStars === 0, 'time-up recorded attempt but not completed/best', rec2);
assert(!rs.progress.badges.includes('badge-river-protector') && rs.progress.badges.length === 1, 'time-up awards no badge');
assert(!(await ev(`EQ.Storage.isLevelUnlocked('level-3')`)), 'time-up does not unlock next level');
assert((await ev(`EQ.Storage.getTotalPoints()`)) === 200, 'time-up does not change total points');
const recT = await ev(`EQ.Storage.recordLevelResult.toString().length > 0`);
assert(recT, 'storage record function present');
// Coba Lagi restarts level immediately
await click('#level-result-actions .btn--primary'); await wait(350);
g = await gs();
assert(g.sessionLive && g.status === 'playing' && g.levelId === 'level-2' && g.index === 0 && g.score === 0 && g.timer.running, 'Coba Lagi restarts level 2 fresh', g);
assert((await ev(`document.getElementById('level-result-modal').hidden`)) === true, 'result modal closed on retry');
// exit cleanly
await click('#game-exit-btn'); await wait(150); await click('#confirm-ok'); await wait(300);
assert((await ev(`document.querySelector('.screen.is-active').id`)) === 'screen-map', 'exit from retried L2 to map');

console.log('\n== L. Complete Level 2 (River Guardian) ==');
await click('.level-card[data-level-id="level-2"] button'); await wait(180);
await click('#intro-start'); await wait(260);
await runPerfect('level-2', { scene: 'river', name: 'River Guardian' }, false);
let rt = await ev(`document.getElementById('level-result-content').textContent`);
assert(rt.includes('Sempurna! Misi Selesai!') && rt.includes('200 / 200'), 'L2 perfect score 200');
assert(rt.includes('Badge baru: River Protector'), 'L2 announces River Protector badge');
rs = await rawState();
rec2 = rs.progress.levels['level-2'];
assert(rec2.completed && rec2.bestScore === 200 && rec2.bestStars === 3 && rec2.attempts === 2 && rec2.lastScore === 200, 'L2 record: completed 200 3 stars attempts 2', rec2);
assert(rs.progress.badges.includes('badge-river-protector') && rs.progress.badges.length === 2, 'River Protector badge awarded');
assert(await ev(`EQ.Storage.isLevelUnlocked('level-3')`), 'L3 unlocked');
assert((await ev(`EQ.Storage.getTotalPoints()`)) === 400, 'total points 400');
const actText = await ev(`document.getElementById('level-result-actions').textContent`);
assert(actText.includes('Lanjut ke Green Forest') && actText.includes('Ulangi Misi') && actText.includes('Kembali ke Peta'), 'L2 result actions include Lanjut ke Green Forest');
await click('#level-result-actions .btn--primary'); await wait(220);
assert((await ev(`document.getElementById('badge-modal-name').textContent`)) === 'River Protector' && !(await ev(`document.getElementById('badge-modal').hidden`)), 'badge celebration River Protector');
await click('#badge-continue'); await wait(300);
assert((await ev(`document.getElementById('intro-title').textContent`)) === 'Green Forest' && !(await ev(`document.getElementById('level-intro-modal').hidden`)), 'L3 intro opens after badge');

console.log('\n== M. Complete Level 3 (Green Forest, spot + choice) ==');
assert((await ev(`document.getElementById('intro-duration').textContent`)) === '80 detik', 'L3 intro duration 80');
await click('#intro-start'); await wait(260);
// verify spot UI first step then perfect run
assert((await ev(`document.querySelectorAll('.spot-card').length`)) >= 2 && await ev(`!!document.querySelector('.spot-board')`), 'L3 first step is spot-the-planting-location UI');
await runPerfect('level-3', { scene: 'forest', name: 'Green Forest' }, false);
rt = await ev(`document.getElementById('level-result-content').textContent`);
assert(rt.includes('Sempurna! Misi Selesai!') && rt.includes('200 / 200') && rt.includes('Badge baru: Green Guardian'), 'L3 perfect result & badge preview');
rs = await rawState();
assert(rs.progress.levels['level-3'].bestScore === 200 && rs.progress.badges.includes('badge-green-guardian'), 'L3 record & Green Guardian badge');
assert(await ev(`EQ.Storage.isLevelUnlocked('level-4')`) && (await ev(`EQ.Storage.getTotalPoints()`)) === 600, 'L4 unlocked, total 600');
assert((await ev(`document.getElementById('level-result-actions').textContent`)).includes('Lanjut ke Energy Saver'), 'L3 result next action Energy Saver');
await click('#level-result-actions .btn--primary'); await wait(200);
assert((await ev(`document.getElementById('badge-modal-name').textContent`)) === 'Green Guardian', 'badge celebration Green Guardian');
await click('#badge-continue'); await wait(280);
assert((await ev(`document.getElementById('intro-title').textContent`)) === 'Energy Saver' && (await ev(`document.getElementById('intro-duration').textContent`)) === '75 detik', 'L4 intro Energy Saver, 75 detik');

console.log('\n== N. Complete Level 4 (Energy Saver) ==');
await click('#intro-start'); await wait(250);
await runPerfect('level-4', { scene: 'house', name: 'Energy Saver' }, false);
rt = await ev(`document.getElementById('level-result-content').textContent`);
assert(rt.includes('Sempurna! Misi Selesai!') && rt.includes('200 / 200') && rt.includes('Badge baru: Energy Saver'), 'L4 perfect result & badge preview');
rs = await rawState();
assert(rs.progress.levels['level-4'].bestScore === 200 && rs.progress.badges.includes('badge-energy-saver'), 'L4 record & Energy Saver badge');
assert(await ev(`EQ.Storage.isLevelUnlocked('level-5')`) && (await ev(`EQ.Storage.getTotalPoints()`)) === 800, 'L5 unlocked, total 800');
assert((await ev(`document.getElementById('level-result-actions').textContent`)).includes('Lanjut ke Eco Master'), 'L4 result next action Eco Master');
await click('#level-result-actions .btn--primary'); await wait(200);
assert((await ev(`document.getElementById('badge-modal-name').textContent`)) === 'Energy Saver', 'badge celebration Energy Saver');
await click('#badge-continue'); await wait(280);
assert((await ev(`document.getElementById('intro-title').textContent`)) === 'Eco Master' && (await ev(`document.getElementById('intro-duration').textContent`)) === '90 detik', 'L5 intro Eco Master, 90 detik');

console.log('\n== O. Complete Level 5 (Eco Master, drag-drop + mixed) ==');
await click('#intro-start'); await wait(260);
const dragged = await runPerfect('level-5', { scene: 'master', name: 'Eco Master' }, true);
assert(dragged, 'L5 included drag & drop classify path');
rt = await ev(`document.getElementById('level-result-content').textContent`);
assert(rt.includes('Sempurna! Misi Selesai!') && rt.includes('200 / 200') && rt.includes('Badge baru: Eco Master'), 'L5 perfect result & Eco Master badge preview');
const act5 = await ev(`document.getElementById('level-result-actions').textContent`);
assert(act5.includes('Lihat Reward & Badge') && act5.includes('Kerjakan Evaluasi') && act5.includes('Ulangi Misi') && act5.includes('Kembali ke Peta') && !act5.includes('Lanjut ke'), 'L5 result has final actions', act5);
rs = await rawState();
assert(rs.progress.levels['level-5'].bestScore === 200 && rs.progress.badges.includes('badge-eco-master') && rs.progress.badges.length === 5, 'all 5 badges earned');
assert((await ev(`EQ.Storage.getTotalPoints()`)) === 1000 && (await ev(`EQ.Storage.getCompletedCount()`)) === 5 && (await ev(`EQ.Storage.getTotalStars()`)) === 15, 'max totals: 1000 points, 5 levels, 15 stars');
await click('#level-result-actions .btn--primary'); await wait(220);
assert((await ev(`document.getElementById('badge-modal-name').textContent`)) === 'Eco Master' && !(await ev(`document.getElementById('badge-modal').hidden`)), 'badge celebration Eco Master');
await click('#badge-continue'); await wait(350);
assert((await ev(`document.querySelector('.screen.is-active').id`)) === 'screen-reward', 'badge continue on L5 routes to reward screen');
const rewardTxt = await ev(`document.getElementById('reward-content').textContent`);
assert(rewardTxt.includes('Selamat, Kamu Eco Master Sejati!'), 'reward hero complete title');
assert(rewardTxt.includes('1000 / 1000') && rewardTxt.includes('15/15') && rewardTxt.includes('5/5'), 'reward stats maxed', rewardTxt.slice(0, 500));
assert(await ev(`document.querySelectorAll('.badge-card.is-earned').length`) === 5 && await ev(`document.querySelectorAll('.badge-card.is-locked').length`) === 0, 'reward grid shows 5 earned badges');
assert(await ev(`document.querySelector('.reward-hero').classList.contains('is-complete') && !!document.querySelector('.reward-hero-badge') && document.querySelector('.reward-guardian').getAttribute('src').includes('guardian-cheer')`), 'reward complete art & hero badge');

console.log('\n== P. Post-completion map & leaderboard sync ==');
await ev(`EQ.Navigation.go('map', {force:true})`); await wait(300);
assert(await ev(`document.querySelectorAll('.level-card--completed').length`) === 5 && await ev(`document.querySelectorAll('.level-card--locked').length`) === 0 && await ev(`document.querySelectorAll('.level-card--unlocked').length`) === 0, 'all map levels completed');
const heroMapTxt = await ev(`document.querySelector('.map-hero').textContent`);
assert(heroMapTxt.includes('Semua misi sudah selesai!') && heroMapTxt.includes('Lihat Reward') && heroMapTxt.includes('Kerjakan Evaluasi'), 'map allDone hero copy and actions', heroMapTxt.slice(0, 400));
assert((await ev(`document.querySelectorAll('.level-best').length`)) === 5, 'all cards show best score');
const lb = await ev(`JSON.parse(localStorage.getItem('ecoQuest.leaderboard.v1')||'[]')`);
assert(lb.length === 1 && lb[0].name === 'Mira_01' && lb[0].totalScore === 1000 && lb[0].levelsCompleted === 5 && lb[0].badges === 5, 'leaderboard synced to 1000/5/5', lb);

console.log('\n== CONSOLE/ERRORS ==');
console.log('errors:', JSON.stringify(h.errors));
console.log('console:', JSON.stringify(h.consoleMsgs));
assert(h.errors.length === 0, 'no runtime/log errors');
assert(h.consoleMsgs.filter(m => m.startsWith('error')).length === 0, 'no console errors');
console.log(`\nRESULT: passed=${passed} failed=${failed}`);
if (failed) console.log('FAILED:', fails);
process.exit(failed ? 1 : 0);
