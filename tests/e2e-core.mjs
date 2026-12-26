import { connect, makeHelpers } from './cdp.mjs';
const cdp = await connect(); const h = makeHelpers(cdp);
await cdp.send('Runtime.enable'); await cdp.send('Page.enable'); await cdp.send('Log.enable');
const sleep = h.sleep;
let passed = 0, failed = 0; const fails = [];
function assert(c, m, extra) { if (c) { passed++; console.log('  ok - ' + m); } else { failed++; fails.push(m); console.log('  FAIL - ' + m + (extra !== undefined ? ' :: ' + JSON.stringify(extra) : '')); } }
const ev = (e) => h.evaluate(e);
const click = (sel) => ev(`(function(){var el=document.querySelector(${JSON.stringify(sel)}); if(!el) return 'MISSING'; el.click(); return 'ok';})()`);
const clickText = (sel, text) => ev(`(function(){var els=[...document.querySelectorAll(${JSON.stringify(sel)})]; var el=els.find(e=>e.textContent.replace(/\\s+/g,' ').includes(${JSON.stringify(text)})); if(!el) return 'MISSING'; el.click(); return 'ok';})()`);
const state = () => ev(`JSON.parse(localStorage.getItem('ecoQuest.state.v1')||'null')`);
const gameState = () => ev(`(function(){var s=EQ.Game.state(); return {sessionLive:s.sessionLive,status:s.status,levelId:s.levelId,index:s.index,correct:s.correct,wrong:s.wrong,score:s.score,answers:s.answers.length,timer:s.timer?{running:s.timer.running,expired:s.timer.expired,remainingMs:s.timer.remainingMs,paused:s.timer.pausedReasons}:null};})()`);
async function wait(ms=120){ await sleep(ms); }
async function nextStepCorrect(mode) {
  const before = await gameState();
  const stepInfo = await ev(`(function(){var s=EQ.Game.state(); var st=s.steps[s.index]; if(st.type==='classify'){var it=EQ.Data.getTrashItem(st.itemId); return {type:st.type, answer:it.category, name:it.name};} return {type:st.type, answer:st.options.filter(o=>o.correct)[0].id};})()`);
  if (mode === 'wrong') {
    if (stepInfo.type === 'classify') {
      const wrong = ['organik','anorganik','b3'].find(c=>c!==stepInfo.answer);
      await click('.trash-item'); await click(`.bin[data-category="${wrong}"]`);
    } else {
      const wrong = await ev(`(function(){var s=EQ.Game.state(); var st=s.steps[s.index]; return (st.options.find(o=>!o.correct)||{}).id;})()`);
      const sel = stepInfo.type === 'spot' ? '.spot-card' : '.option-card';
      await click(`${sel}[data-option-id="${wrong}"]`);
    }
  } else {
    if (stepInfo.type === 'classify') {
      // uji guard: klik bin sebelum memilih objek tidak boleh menjawab
      if (before.index === 0) {
        await click(`.bin[data-category="${stepInfo.answer}"]`); await wait(80);
        const g = await gameState();
        assert(g.status === 'playing' && g.answers === 0, 'bin click before selecting item does not answer');
        const hint = await ev(`document.getElementById('classify-hint').textContent`);
        assert(hint.includes('Ketuk dulu objek'), 'hint explains tap-item-first', hint);
        const pressed = await ev(`document.querySelector('.trash-item').getAttribute('aria-pressed')`);
        assert(pressed === 'false', 'item not selected after early bin click');
      }
      await click('.trash-item'); await wait(60);
      const pressed = await ev(`document.querySelector('.trash-item').getAttribute('aria-pressed')`);
      if (before.index === 0) assert(pressed === 'true', 'item aria-pressed true after tap');
      await click(`.bin[data-category="${stepInfo.answer}"]`);
    } else {
      const sel = stepInfo.type === 'spot' ? '.spot-card' : '.option-card';
      await click(`${sel}[data-option-id="${stepInfo.answer}"]`);
    }
  }
  await h.waitFor(`EQ.Game.state().status === 'feedback'`, 2500, 'feedback');
  const after = await gameState();
  return { before, after, stepInfo };
}

await h.setViewport(1400, 1000);
await h.navigate('http://127.0.0.1:8000/index.html#/home');
await ev(`localStorage.clear()`);
await h.reload(); await wait(500);
await ev('window.EQ = window.EcoQuest');

console.log('\n== A. Nickname & onboarding ==');
assert(await ev(`document.querySelector('.screen.is-active').id`) === 'screen-home', 'home screen active');
assert((await ev(`document.getElementById('header-player-name').textContent`)) === 'Tamu', 'header shows Tamu before profile');
await click('#cover-start-btn'); await wait(250);
assert(await ev(`!document.getElementById('nickname-modal').hidden`), 'cover start opens nickname modal when no player');
// submit empty
await click('#nickname-submit'); await wait(80);
let err = await ev(`document.getElementById('nickname-error').textContent`);
assert(err.includes('minimal 2'), 'empty nickname validation message', err);
// 1 char
await ev(`(function(){var i=document.getElementById('nickname-input'); i.value='A'; i.dispatchEvent(new Event('input',{bubbles:true}));})()`);
await click('#nickname-submit'); await wait(80);
err = await ev(`document.getElementById('nickname-error').textContent`);
assert(err.includes('minimal 2'), '1-char nickname rejected', err);
// invalid char
await ev(`(function(){var i=document.getElementById('nickname-input'); i.value='A@B!'; i.dispatchEvent(new Event('input',{bubbles:true}));})()`);
await click('#nickname-submit'); await wait(80);
err = await ev(`document.getElementById('nickname-error').textContent`);
assert(err.includes('huruf, angka'), 'invalid chars rejected', err);
// >20 via programmatic value (maxlength normally blocks typing; sanitize slices to 20)
await ev(`(function(){var i=document.getElementById('nickname-input'); i.value='A'.repeat(21); i.dispatchEvent(new Event('input',{bubbles:true}));})()`);
await click('#nickname-submit'); await wait(180);
let stLong = await state();
assert(stLong.player && stLong.player.nickname.length === 20, 'nickname longer than 20 is truncated to 20 on save', stLong.player && stLong.player.nickname.length);
assert((await ev(`document.getElementById('nickname-input').getAttribute('maxlength')`)) === '20', 'nickname input maxlength attribute is 20');
// reset for next valid submission flow by logging? Nama sudah tersimpan (20 A) dan modal tertutup; buka ulang via profil? Instead langsung pakai Storage.setNickname via UI? 
// Untuk menguji alur onboarding pertama, bersihkan dan muat ulang.
await ev(`localStorage.clear()`); await h.reload(); await wait(500); await ev('window.EQ = window.EcoQuest');
await click('#cover-start-btn'); await wait(200);
// valid
await ev(`(function(){var i=document.getElementById('nickname-input'); i.value='  Mira_01  '; i.dispatchEvent(new Event('input',{bubbles:true}));})()`);
await click('#nickname-submit'); await wait(350);
let st = await state();
assert(st.player && st.player.nickname === 'Mira_01', 'nickname saved trimmed', st && st.player);
assert(await ev(`document.getElementById('nickname-modal').hidden`), 'nickname modal closes after save');
assert((await ev(`location.hash`)) === '#/guide', 'after first onboarding navigates to guide', await ev(`location.hash`));
assert((await ev(`document.getElementById('header-player-name').textContent`)) === 'Mira_01', 'header updates nickname');
assert(!(await ev(`document.getElementById('toast').hidden`)), 'welcome toast visible');
assert((await ev(`document.getElementById('guide-cta-label').textContent`)) === 'Mulai Belajar', 'guide CTA label: Mulai Belajar when no materials read');
assert(await ev(`JSON.parse(localStorage.getItem('ecoQuest.leaderboard.v1')||'[]').length`) >= 1, 'leaderboard entry synced for new player (zero score)');
assert(await ev(`document.querySelector('.btn--primary .btn-icon, .btn--primary') !== null`), 'primary CTA styled exists');

console.log('\n== B. Guide CTA -> Learn ==');
await click('#guide-cta'); await wait(250);
assert(await ev(`document.querySelector('.screen.is-active').id`) === 'screen-learn', 'guide CTA routes to learn');
assert(await ev(`document.querySelectorAll('.learn-tab').length`) === 5, '5 material tabs rendered');
assert((await ev(`document.querySelector('.learn-tab.is-active strong').textContent`)).length > 3, 'first chapter active');
assert((await ev(`document.querySelector('.learn-progress-label').textContent`)).includes('0 dari 5'), 'learn progress starts 0/5');
// mark first read
await clickText('.learn-actions .btn', 'Tandai Sudah Dibaca'); await wait(200);
st = await state();
assert(st.progress.materialsRead.length === 1 && st.progress.materialsRead[0] === 'jenis-sampah', 'mark read records first material', st.progress.materialsRead);
assert((await ev(`document.querySelector('.learn-progress-label').textContent`)).includes('1 dari 5'), 'learn progress updates 1/5');
assert(await ev(`document.querySelector('.learn-actions .btn[disabled]') !== null`), 'marked read button disabled');
// next through chapters 2..4
for (let i = 2; i <= 4; i++) {
  await clickText('.learn-actions .btn', 'Materi Berikutnya'); await wait(180);
  const activeNum = await ev(`document.querySelector('.learn-tab.is-active .learn-tab-num').textContent`);
  assert(Number(activeNum) === i, `next goes to chapter ${i}`, activeNum);
}
// move to chapter 5
await clickText('.learn-actions .btn', 'Materi Berikutnya'); await wait(180);
const activeNum5 = await ev(`document.querySelector('.learn-tab.is-active .learn-tab-num').textContent`);
assert(Number(activeNum5) === 5, 'next goes to chapter 5', activeNum5);
// mark chapter 5 read
await clickText('.learn-actions .btn', 'Tandai Sudah Dibaca'); await wait(250);
st = await state();
assert(st.progress.materialsRead.length === 5, 'all 5 materials marked read', st.progress.materialsRead);
assert((await ev(`document.querySelector('.learn-actions').textContent`)).includes('Lanjut ke Kuis'), 'last chapter shows quiz action');
assert(await ev(`!!document.querySelector('.learn-complete-note')`), 'learn complete note shown');
// sidebar navigation back to chapter 1 persists read markers
await click('.learn-tab[data-material-id="jenis-sampah"]'); await wait(200);
assert(await ev(`document.querySelectorAll('.learn-tab.is-read').length`) === 5, 'all tabs show read state');
// nav CTA update: guide label updated only when guide render? syncChrome called -> label Mulai Misi
assert((await ev(`document.getElementById('guide-cta-label').textContent`)) === 'Mulai Misi', 'guide CTA label updated to Mulai Misi');
await clickText('.learn-nav .btn', 'Ke Peta Level'); await wait(250);

console.log('\n== C. Map initial state ==');
assert(await ev(`document.querySelector('.screen.is-active').id`) === 'screen-map', 'learn sidebar routes to map');
assert(await ev(`document.querySelectorAll('.level-card').length`) === 5, 'map renders 5 level cards');
assert(await ev(`document.querySelectorAll('.level-card--locked').length`) === 4, '4 levels locked initially');
assert(await ev(`document.querySelectorAll('.level-card--unlocked').length`) === 1, '1 level unlocked initially');
assert(await ev(`document.querySelector('.level-card--locked button').disabled === true`), 'locked level button disabled');
// lock bypass attempts
await ev(`EQ.Game._debug ? EQ.Game.startLevel('level-2') : null`); await wait(200);
assert(await ev(`EQ.Game.state().sessionLive`) === false, 'startLevel locked does not start session');
assert(await ev(`location.hash`) === '#/map', 'still on map after locked start attempt');
await click('.level-card[data-level-id="level-1"] button'); await wait(250);
assert(await ev(`!document.getElementById('level-intro-modal').hidden`), 'intro modal opens for level 1');
assert((await ev(`document.getElementById('intro-title').textContent`)) === 'Trash Hero', 'intro title Trash Hero');
assert((await ev(`document.getElementById('intro-duration').textContent`)) === '90 detik', 'intro duration 90 detik');
assert((await ev(`document.getElementById('intro-count').textContent`)) === '12 tantangan', 'intro count 12');
assert((await ev(`document.getElementById('intro-max').textContent`)) === '200 poin', 'intro max 200 poin');
assert((await ev(`document.getElementById('intro-badge').textContent`)) === 'Trash Hero', 'intro badge');
await click('#intro-cancel'); await wait(200);
assert(await ev(`document.getElementById('level-intro-modal').hidden`), 'intro cancel closes modal');
assert(await ev(`document.querySelector('.screen.is-active').id`) === 'screen-map', 'still on map after cancel');

console.log('\n== D. Level 1 perfect run (real UI clicks) ==');
await click('.level-card[data-level-id="level-1"] button'); await wait(200);
await click('#intro-start'); await wait(350);
let gs = await gameState();
assert(await ev(`location.hash`) === '#/game' && await ev(`document.querySelector('.screen.is-active').id`) === 'screen-game', 'game screen active after start');
assert(gs.sessionLive && gs.status === 'playing' && gs.levelId === 'level-1', 'session playing level 1', gs);
assert(gs.timer && gs.timer.running, 'timer running after start');
assert((await ev(`document.getElementById('hud-level-name').textContent`)) === 'Trash Hero', 'HUD level name');
assert((await ev(`document.getElementById('hud-progress').textContent`)) === '0/12', 'HUD progress 0/12');
assert((await ev(`document.querySelectorAll('.game-scene img').length`) > 0), 'scene art rendered');
const tBefore = await ev(`EQ.Game.state().timer.remainingMs`);
await wait(350);
const tAfter = await ev(`EQ.Game.state().timer.remainingMs`);
assert(tAfter < tBefore, 'timer counts down', { tBefore, tAfter });

for (let i = 0; i < 12; i++) {
  const r = await nextStepCorrect('correct');
  if (i === 0) {
    assert(r.after.status === 'feedback', 'classify answer shows feedback');
    assert(r.after.score === 10 && r.after.correct === 1, 'correct gives +10', r.after);
    assert(r.after.timer && r.after.timer.paused.feedback === true, 'timer paused during feedback');
    assert(await ev(`!document.getElementById('game-feedback').hidden`), 'feedback panel visible');
    assert((await ev(`document.querySelector('.game-feedback').classList.contains('is-correct')`)), 'feedback has is-correct');
    assert((await ev(`document.querySelector('.feedback-mascot').getAttribute('src')`)).includes('mascot-cheer'), 'correct feedback uses cheering mascot');
    const preT = await ev(`EQ.Game.state().timer.remainingMs`); await wait(260); const postT = await ev(`EQ.Game.state().timer.remainingMs`);
    assert(Math.abs(postT - preT) < 30, 'remaining time frozen while feedback visible', { preT, postT });
    // double submit guard
    await ev(`EQ.Game._debug.submitAnswer('b3')`); await wait(50);
    assert((await gameState()).score === 10, 'double submit blocked (score unchanged)');
    assert(await ev(`document.querySelector('.trash-item').disabled === true`), 'trash item disabled after answer');
  }
  if (i === 0) {
    const fbText = await ev(`document.querySelector('.feedback-text').textContent`);
    assert(fbText.length > 15, 'feedback explanation text present');
  }
  // click next / result
  if (i < 11) {
    await click('.feedback-next'); await wait(140);
    const ns = await gameState();
    assert(ns.status === 'playing' && ns.index === i + 1, `continue advances to step ${i + 2}`, ns);
    if (i === 0) {
      const tR = await ev(`EQ.Game.state().timer.remainingMs`); await wait(220); const tR2 = await ev(`EQ.Game.state().timer.remainingMs`);
      assert(tR2 < tR, 'timer resumes after continue');
      assert((await ev(`document.getElementById('hud-score').textContent`)) === '10', 'HUD score reflects 10');
    }
  } else {
    // last step: feedback button should say Lihat Hasil
    assert((await ev(`document.querySelector('.feedback-next').textContent`)).includes('Lihat Hasil'), 'last step button says Lihat Hasil');
    await click('.feedback-next');
  }
}
await h.waitFor(`!document.getElementById('level-result-modal').hidden`, 2500, 'result modal');
await wait(200);
gs = await gameState();
assert(gs.status === 'finished' && gs.sessionLive === false && gs.correct === 12 && gs.wrong === 0 && gs.score === 120 && gs.answers === 12, 'level finished with 12 correct / 0 wrong (raw 120 + 50 + 30 bonuses)', gs);
const resultText = await ev(`document.getElementById('level-result-content').textContent`);
assert(resultText.includes('Sempurna! Misi Selesai!'), 'result title perfect');
assert(resultText.includes('200 / 200'), 'result shows 200 / 200');
assert(resultText.includes('12/12'), 'result shows 12/12 correct');
assert(resultText.includes('+50') && resultText.includes('+30'), 'result shows +50 completion and +30 perfect bonus');
assert((await ev(`document.querySelectorAll('#level-result-content .star-icon.is-filled').length`)) === 3, 'result shows 3 filled stars');
assert(resultText.includes('Badge baru: Trash Hero'), 'result announces new badge');
assert(await ev(`!!document.querySelector('#level-result-actions .btn--primary')`), 'result has primary next action');
st = await state();
let rec = st.progress.levels['level-1'];
assert(rec.completed === true && rec.bestScore === 200 && rec.bestStars === 3 && rec.attempts === 1 && rec.lastScore === 200, 'storage level-1 record perfect', rec);
assert(st.progress.badges.includes('badge-trash-hero'), 'badge-trash-hero awarded', st.progress.badges);
assert(st.progress.badges.length === 1, 'exactly one badge awarded');
assert(await ev(`EQ.Storage.isLevelUnlocked('level-2')`) === true, 'level 2 unlocked after level 1');
assert(await ev(`EQ.Storage.getTotalPoints()`) === 200, 'total points 200 after first completion');

console.log('\n== E. Result actions + badge celebration + map ==');
const actionsText = await ev(`document.getElementById('level-result-actions').textContent`);
assert(actionsText.includes('Lanjut ke River Guardian') && actionsText.includes('Ulangi Misi') && actionsText.includes('Kembali ke Peta'), 'result actions available', actionsText);
await click('#level-result-actions .btn--primary'); await wait(250);
assert(await ev(`!document.getElementById('badge-modal').hidden`), 'badge celebration opens after result action');
assert((await ev(`document.getElementById('badge-modal-name').textContent`)) === 'Trash Hero', 'badge modal name Trash Hero');
assert(await ev(`document.querySelectorAll('#badge-confetti .confetti-piece').length`) > 10, 'confetti pieces rendered');
assert((await ev(`document.getElementById('badge-modal-image').getAttribute('src')`)) === 'assets/badges/badge-trash-hero.svg', 'badge image correct');
await wait(200);
await click('#badge-continue'); await wait(300);
assert(await ev(`document.getElementById('badge-modal').hidden`), 'badge modal closes on continue');
assert(await ev(`!document.getElementById('level-intro-modal').hidden`), 'next level intro opens after badge continue');
assert((await ev(`document.getElementById('intro-title').textContent`)) === 'River Guardian', 'intro shows level 2 River Guardian');
assert(await ev(`document.querySelector('.screen.is-active').id`) === 'screen-map', 'map screen underneath next intro');
await click('#intro-cancel'); await wait(200);
assert(await ev(`document.querySelectorAll('.level-card--completed').length`) === 1, 'map shows 1 completed');
assert(await ev(`document.querySelectorAll('.level-card--unlocked').length`) === 1, 'map shows 1 unlocked (level 2)');
assert(await ev(`document.querySelectorAll('.level-card--locked').length`) === 3, 'map shows 3 locked');
assert((await ev(`document.querySelector('.level-card--completed .level-best').textContent`)).includes('200'), 'map shows best 200');
assert(await ev(`document.querySelector('.level-card--completed').dataset.levelId`) === 'level-1', 'completed card is level-1');

console.log('\n== F. Persistence after reload ==');
await h.reload(); await wait(600); await ev('window.EQ = window.EcoQuest');
st = await state();
assert(st.player.nickname === 'Mira_01' && st.progress.levels['level-1'].bestScore === 200, 'progress persists after reload');
assert(await ev(`EQ.Storage.isLevelUnlocked('level-2')`) === true && await ev(`EQ.Storage.isLevelUnlocked('level-3')`) === false, 'unlock state persists correctly after reload');
assert(await ev(`document.querySelector('.screen.is-active').id`) === 'screen-map', 'hash map restored after reload');
assert((await ev(`document.getElementById('header-player-name').textContent`)) === 'Mira_01', 'header nickname restored after reload');

console.log('\n== G. Replay level 1 with one wrong = 160 (2 stars), best not double-counted ==');
await click('.level-card[data-level-id="level-1"] button'); await wait(200);
assert((await ev(`document.getElementById('intro-title').textContent`)) === 'Trash Hero', 'replay intro title');
await click('#intro-start'); await wait(300);
for (let i = 0; i < 12; i++) {
  await nextStepCorrect(i === 3 ? 'wrong' : 'correct');
  const s = await gameState();
  if (i === 3) {
    assert(s.wrong === 1 && s.correct === 3 && s.score === 30, 'wrong answer gives 0 points (no hidden penalty)', s);
    assert(await ev(`document.querySelector('.game-feedback').classList.contains('is-wrong')`), 'wrong feedback styled is-wrong');
    assert((await ev(`document.querySelector('.feedback-title').textContent`)).includes('0 poin'), 'wrong feedback title shows 0 poin');
    assert((await ev(`document.querySelector('.feedback-mascot').getAttribute('src')`)).includes('mascot-thinking'), 'wrong feedback mascot thinking');
  }
  if (i < 11) { await click('.feedback-next'); await wait(110); } else { await click('.feedback-next'); }
}
await h.waitFor(`!document.getElementById('level-result-modal').hidden`, 2500, 'result modal replay');
await wait(150);
const rt2 = await ev(`document.getElementById('level-result-content').textContent`);
assert(rt2.includes('Misi Selesai!') && !rt2.includes('Sempurna!'), 'replay title non-perfect');
assert(rt2.includes('160 / 200'), 'replay score 160/200', rt2.slice(0, 500));
assert((await ev(`document.querySelectorAll('#level-result-content .star-icon.is-filled').length`)) === 2, 'replay shows 2 stars');
assert(rt2.includes('Skor terbaikmu sebelumnya (200) tetap dipakai'), 'result explains best score kept', rt2);
st = await state();
rec = st.progress.levels['level-1'];
assert(rec.bestScore === 200 && rec.bestStars === 3 && rec.attempts === 2 && rec.lastScore === 160 && rec.completed === true, 'best kept 200 while lastScore 160 attempts 2', rec);
assert(await ev(`EQ.Storage.getTotalPoints()`) === 200, 'total points unchanged after worse replay (no double counting)');
assert(await ev(`EQ.Storage.getCompletedCount()`) === 1, 'completed count remains 1');
assert(st.progress.badges.length === 1, 'badge not duplicated');
// kembali ke peta
await clickText('#level-result-actions .btn', 'Kembali ke Peta'); await wait(350);
assert(await ev(`document.querySelector('.screen.is-active').id`) === 'screen-map', 'back to map action works');
assert(await ev(`document.getElementById('level-result-modal').hidden`), 'result modal closed');

console.log('\n== H. Guide CTA now goes to map, cover stats ==');
await ev(`EQ.Navigation.go('guide')`); await wait(200);
assert((await ev(`document.getElementById('guide-cta-label').textContent`)) === 'Mulai Misi', 'guide CTA label Mulai Misi with player+read materials');
await click('#guide-cta'); await wait(200);
assert(await ev(`document.querySelector('.screen.is-active').id`) === 'screen-map', 'guide CTA routes to map');
await ev(`EQ.Navigation.go('home')`); await wait(200);
assert((await ev(`document.getElementById('cover-start-label').textContent`)) === 'Lanjutkan Petualangan', 'cover label changes for returning player');
assert(await ev(`document.getElementById('cover-stats').textContent.includes('Halo, Mira_01!')`), 'cover stats show greeting');
assert(await ev(`document.getElementById('cover-stats').textContent.includes('200 Eco Points')`), 'cover stats show 200 points');

console.log('\n== CONSOLE/ERRORS ==');
console.log('errors:', JSON.stringify(h.errors));
console.log('console:', JSON.stringify(h.consoleMsgs));
assert(h.errors.length === 0, 'no runtime/log errors');
assert(h.consoleMsgs.filter(m => m.startsWith('error')).length === 0, 'no console errors');
console.log(`\nRESULT: passed=${passed} failed=${failed}`);
if (failed) console.log('FAILED:', fails);
process.exit(failed ? 1 : 0);
