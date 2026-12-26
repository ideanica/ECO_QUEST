import { connect, makeHelpers } from './cdp.mjs';
const cdp = await connect(); const h = makeHelpers(cdp);
await cdp.send('Runtime.enable'); await cdp.send('Page.enable'); await cdp.send('Log.enable');
const sleep = h.sleep; const ev = h.evaluate;
let passed = 0, failed = 0; const fails = [];
function assert(c, m, extra) { if (c) { passed++; console.log('  ok - ' + m); } else { failed++; fails.push(m); console.log('  FAIL - ' + m + (extra !== undefined ? ' :: ' + JSON.stringify(extra) : '')); } }
const click = (sel) => ev(`(function(){var el=document.querySelector(${JSON.stringify(sel)}); if(!el) return 'MISSING'; el.click(); return 'ok';})()`);
const clickText = (sel, text) => ev(`(function(){var els=[...document.querySelectorAll(${JSON.stringify(sel)})]; var el=els.find(e=>e.textContent.replace(/\\s+/g,' ').includes(${JSON.stringify(text)})); if(!el) return 'MISSING'; el.click(); return 'ok';})()`);
const rawState = () => ev(`JSON.parse(localStorage.getItem('ecoQuest.state.v1')||'null')`);

await h.setViewport(1400, 1000);
await h.navigate('http://127.0.0.1:8000/index.html#/home'); await sleep(300);
await ev(`localStorage.clear()`); await h.reload(); await sleep(500);
await ev(`window.EQ = window.EcoQuest`);
await ev(`(function(){EQ.Storage.setNickname('Mira_01'); EQ.Data.LEVELS.forEach(function(l){EQ.Storage.recordLevelResult(l.id,{completed:true,score:200,stars:3});}); EQ.Navigation.go('quiz',{force:true}); return 1;})()`);
await sleep(400);

console.log('\n== Q1. Quiz intro ==');
assert((await ev(`document.querySelector('.screen.is-active').id`)) === 'screen-quiz', 'quiz screen active');
let introTxt = await ev(`document.getElementById('quiz-content').textContent`);
assert(introTxt.includes('Uji Pemahamanmu, Eco Guardian!'), 'quiz intro hero title');
assert(introTxt.includes('12 soal pilihan ganda'), 'intro mentions 12 questions');
assert(introTxt.includes('Satu soal tampil di setiap layar'), 'intro explains one-question-per-screen');
assert(introTxt.includes('terpisah dari Eco Points'), 'intro explains separate score storage');
assert(await ev(`document.querySelectorAll('.quiz-cat-card').length`) === 4, '4 understanding categories shown');
assert(introTxt.includes('Belum pernah dikerjakan'), 'intro shows no attempt yet');
assert(await ev(`document.querySelector('.quiz-stat-value').textContent`) === '—', 'best score placeholder');
assert((await ev(`document.querySelector('.quiz-hero .btn--primary').textContent`)).includes('Mulai Kuis'), 'start button label Mulai Kuis');
assert(await ev(`EQ.Quiz.isRunning()`) === false, 'quiz session not running yet');

const questions = await ev(`window.EQ.Data.QUIZ_QUESTIONS`);
const qByText = new Map(questions.map(q => [q.question, q]));
const qById = new Map(questions.map(q => [q.id, q]));
assert(questions.length === 12, 'data has 12 quiz questions');

async function answerAll(mode, opts = {}) {
  // mode: 'correct' | 'wrong' | number (number of correct answers, first N correct)
  const log = { order: [], optionOrders: {}, numbers: [], revealsClean: true, answered: 0 };
  for (let i = 0; i < 12; i++) {
    const dom = await ev(`(function(){
      var opts=[...document.querySelectorAll('.quiz-options .quiz-option')];
      return {
        eyebrow: document.querySelector('.quiz-top .eyebrow').textContent.replace(/\\s+/g,' ').trim(),
        number: document.querySelector('.quiz-number').textContent.trim(),
        question: document.getElementById('quiz-question').textContent,
        options: opts.map(function(b){return b.querySelector('.quiz-option-text').textContent;}),
        selected: opts.map(function(b){return b.classList.contains('is-selected');}),
        checked: opts.map(function(b){return b.getAttribute('aria-checked');}),
        classes: opts.map(function(b){return b.className;}),
        disabled: opts.map(function(b){return b.disabled;}),
        nextDisabled: document.querySelector('.quiz-footer .btn--primary').disabled,
        nextText: document.querySelector('.quiz-footer .btn--primary').textContent.replace(/\\s+/g,' ').trim(),
        progressNow: +document.querySelector('.quiz-progress').getAttribute('aria-valuenow'),
        progressWidth: document.querySelector('.quiz-progress-fill').style.width,
        playCount: document.querySelectorAll('.quiz-play').length
      };
    })()`);
    assert(dom.eyebrow === `Soal ${i + 1} dari 12`, `q${i + 1}: eyebrow number/progress`, dom.eyebrow);
    assert(dom.number === `Soal ${i + 1}`, `q${i + 1}: card number`);
    assert(dom.progressNow === i + 1, `q${i + 1}: progressbar aria-valuenow`, dom.progressNow);
    assert(dom.playCount === 1, `q${i + 1}: single question screen`);
    assert(dom.nextDisabled === true, `q${i + 1}: next disabled before selecting`);
    assert(dom.selected.every(s => !s), `q${i + 1}: nothing selected initially`);
    assert(dom.classes.every(c => !/is-correct|is-wrong|is-answer/.test(c)), `q${i + 1}: no answer revealed before answering`, dom.classes);
    assert(dom.disabled.every(d => !d), `q${i + 1}: options enabled before answering`);
    assert(dom.options.every(o => !dom.classes.some(c => c.includes('revealed'))), `q${i + 1}: no reveal classes`);
    const q = qByText.get(dom.question);
    assert(!!q, `q${i + 1}: question text matches data`, dom.question);
    if (!q) throw new Error('Unknown question: ' + dom.question);
    log.order.push(q.id); log.numbers.push(dom.number);
    log.optionOrders[q.id] = dom.options.slice();
    assert(JSON.stringify(dom.options.slice().sort()) === JSON.stringify(q.options.slice().sort()), `q${i + 1}: all original options present (shuffled safely)`);
    if (opts.toggleTest && i === 0) {
      // choose wrong option first, then correct; selection must switch cleanly
      const wrongIdx = dom.options.findIndex(t => t !== q.options[q.answer]);
      const correctIdx = dom.options.indexOf(q.options[q.answer]);
      await click(`.quiz-options .quiz-option[data-index="${wrongIdx}"]`); await sleep(50);
      let mid = await ev(`(function(){return {sel:[...document.querySelectorAll('.quiz-option')].map(b=>b.classList.contains('is-selected')), checked:[...document.querySelectorAll('.quiz-option')].map(b=>b.getAttribute('aria-checked')), nextDisabled:document.querySelector('.quiz-footer .btn--primary').disabled};})()`);
      assert(mid.sel[wrongIdx] === true && mid.sel.filter(Boolean).length === 1 && mid.checked[wrongIdx] === 'true', 'selecting first option marks only it selected/checked', mid);
      assert(mid.nextDisabled === false, 'next enabled after selecting');
      await click(`.quiz-options .quiz-option[data-index="${correctIdx}"]`); await sleep(50);
      let after = await ev(`(function(){return {sel:[...document.querySelectorAll('.quiz-option')].map(b=>b.classList.contains('is-selected')), checked:[...document.querySelectorAll('.quiz-option')].map(b=>b.getAttribute('aria-checked')), stillClean:[...document.querySelectorAll('.quiz-option')].every(b=>!/is-correct|is-wrong/.test(b.className))};})()`);
      assert(after.sel[correctIdx] === true && after.sel.filter(Boolean).length === 1 && after.sel[wrongIdx] === false && after.checked[correctIdx] === 'true', 'selection can be changed before confirming', after);
      assert(after.stillClean, 'changing selection reveals no correctness');
    } else {
      // determine correctness target
      let wantCorrect;
      if (mode === 'correct') wantCorrect = true;
      else if (mode === 'wrong') wantCorrect = false;
      else wantCorrect = i < mode; // numeric: first N correct
      const correctIdx = dom.options.indexOf(q.options[q.answer]);
      const wrongIdx = dom.options.findIndex(t => t !== q.options[q.answer]);
      const idx = wantCorrect ? correctIdx : wrongIdx;
      if (!opts.toggleTest || i > 0) { await click(`.quiz-options .quiz-option[data-index="${idx}"]`); await sleep(40); }
    }
    // click next
    const nextRes = await click('.quiz-footer .btn--primary'); await sleep(90);
    log.answered++;
    if (i === 11) {
      await h.waitFor(`document.querySelector('.quiz-result') !== null`, 2500, 'quiz result');
      await sleep(150);
    } else {
      await h.waitFor(`(document.querySelector('.quiz-progress') && +document.querySelector('.quiz-progress').getAttribute('aria-valuenow') === ${i + 2}) || document.querySelector('.quiz-result')`, 2000, 'next question ' + (i + 2));
    }
  }
  return log;
}

console.log('\n== Q2. Attempt 1: all correct (100) ==');
await click('.quiz-hero .btn--primary'); await sleep(250);
assert(await ev(`document.querySelectorAll('.quiz-play').length === 1`), 'quiz starts into question view');
assert(await ev(`EQ.Quiz.isRunning()`) === true, 'Quiz.isRunning true during quiz');
const log1 = await answerAll('correct', { toggleTest: true });
let resTxt = await ev(`document.getElementById('quiz-content').textContent`);
assert(resTxt.includes('Hasil Evaluasi'), 'results view shown');
assert((await ev(`document.querySelector('.quiz-score-value').textContent`)) === '100', 'score ring 100');
assert(resTxt.includes('Eco Master'), 'category Eco Master for 100');
assert(resTxt.includes('12 dari 12'), 'correct count 12 of 12');
assert(resTxt.includes('100 / 100 · Rekor baru!'), 'fact: score 100 and new record');
assert(resTxt.includes('Nilai terbaik') && resTxt.includes('Percobaan'), 'facts include best & attempts');
assert(resTxt.includes('Nilai kuis ini terpisah dari Eco Points'), 'separate-score note on results');
assert(await ev(`document.querySelectorAll('.quiz-discussion-item').length`) === 12, 'discussion lists all 12 questions');
assert(await ev(`document.querySelectorAll('.quiz-discussion-item.is-correct').length`) === 12 && await ev(`document.querySelectorAll('.quiz-discussion-item.is-wrong').length`) === 0, 'all discussion items marked correct');
assert(await ev(`document.querySelectorAll('.quiz-answer-explanation').length`) === 12, 'every discussion item has explanation');
assert(await ev(`document.querySelectorAll('.quiz-discussion-item .quiz-answer-line--correct').length`) === 0, 'no wrong-answer lines when all correct');
let rs = await rawState();
assert(rs.progress.quiz.attempts === 1 && rs.progress.quiz.bestScore === 100 && rs.progress.quiz.lastScore === 100 && !!rs.progress.quiz.lastDate, 'quiz stored separately: attempts 1, best/last 100', rs.progress.quiz);
assert((await ev(`EQ.Storage.getTotalPoints()`)) === 1000 && (await ev(`EQ.Storage.getCompletedCount()`)) === 5 && (await ev(`EQ.Leaderboard.getTop(1)[0].totalScore`)) === 1000, 'quiz does not change Eco Points / levels / leaderboard score');
let buttons = await ev(`document.querySelector('.quiz-result-actions').textContent`);
assert(buttons.includes('Ulangi Kuis') && buttons.includes('Baca Materi Lagi') && buttons.includes('Lihat Reward'), 'results actions present');

console.log('\n== Q3. Attempt 2: all wrong (0) via retry ==');
await click('.quiz-result-actions .btn--primary'); await sleep(240);
const log2 = await answerAll('wrong');
resTxt = await ev(`document.getElementById('quiz-content').textContent`);
assert((await ev(`document.querySelector('.quiz-score-value').textContent`)) === '0', 'score ring 0');
assert(resTxt.includes('Calon Eco Guardian'), 'category Calon Eco Guardian for 0');
assert(resTxt.includes('0 dari 12'), 'correct count 0 of 12');
assert(!resTxt.includes('Rekor baru!'), 'no new record on worse attempt');
assert(resTxt.includes('Nilai terbaik') && resTxt.includes('100 / 100'), 'best stays 100');
assert(await ev(`document.querySelectorAll('.quiz-discussion-item.is-wrong').length`) === 12, 'all 12 discussion items marked wrong');
assert(await ev(`document.querySelectorAll('.quiz-discussion-item .quiz-answer-line--correct').length`) === 12, 'each wrong item shows correct answer');
assert((await ev(`document.querySelector('.quiz-discussion-item .quiz-answer-explanation').textContent`)).length > 20, 'explanations present');
rs = await rawState();
assert(rs.progress.quiz.attempts === 2 && rs.progress.quiz.bestScore === 100 && rs.progress.quiz.lastScore === 0, 'stored: attempts 2, best 100, last 0', rs.progress.quiz);
assert((await ev(`EQ.Storage.getTotalPoints()`)) === 1000, 'gameplay total still 1000');
// randomization checks
assert(JSON.stringify(log1.order) !== JSON.stringify(log2.order), 'question order differs between attempts (randomized)', { a: log1.order, b: log2.order });
assert(log1.order.slice().sort().join() === log2.order.slice().sort().join() && new Set(log1.order).size === 12, 'both attempts contain all 12 questions exactly once');
const origOrder = questions.map(q => q.id);
assert(JSON.stringify(log1.order) !== JSON.stringify(origOrder), 'first attempt question order is not the original order');
assert(new Set(log1.order).size === 12 && new Set(log2.order).size === 12, 'questions never repeat within an attempt');
let diffOptions = 0;
for (const q of questions) { if (JSON.stringify(log1.optionOrders[q.id]) !== JSON.stringify(q.options)) diffOptions++; }
assert(diffOptions >= 6, 'option order shuffled on most questions in attempt 1', diffOptions);
const keyFor = (log, qid) => log.optionOrders[qid].join('|');
let diffBetween = 0; for (const q of questions) { if (keyFor(log1, q.id) !== keyFor(log2, q.id)) diffBetween++; }
assert(diffBetween >= 5, 'option order varies between attempts', diffBetween);

console.log('\n== Q4. Attempt 3: 9 correct / 3 wrong => 75, Eco Guardian ==');
await click('.quiz-result-actions .btn--primary'); await sleep(240);
const log3 = await answerAll(9);
resTxt = await ev(`document.getElementById('quiz-content').textContent`);
assert((await ev(`document.querySelector('.quiz-score-value').textContent`)) === '75', 'score ring 75');
assert(resTxt.includes('Eco Guardian') && !resTxt.includes('Eco Master!'), 'category Eco Guardian for 75');
assert(resTxt.includes('9 dari 12'), 'correct count 9 of 12');
assert(!resTxt.includes('Rekor baru!'), 'no new record for 75');
assert(await ev(`document.querySelectorAll('.quiz-discussion-item.is-correct').length`) === 9 && await ev(`document.querySelectorAll('.quiz-discussion-item.is-wrong').length`) === 3, 'discussion: 9 correct, 3 wrong');
rs = await rawState();
assert(rs.progress.quiz.attempts === 3 && rs.progress.quiz.bestScore === 100 && rs.progress.quiz.lastScore === 75, 'stored: attempts 3, best 100, last 75', rs.progress.quiz);
assert((await ev(`EQ.Storage.getTotalPoints()`)) === 1000, 'gameplay total unchanged after 3 attempts');

console.log('\n== Q5. Back to intro, quit-confirm flow, persistence ==');
await click('a[data-nav="reward"]'); await sleep(220);
await ev(`EQ.Navigation.go('quiz')`); await sleep(300);
assert(await ev(`document.querySelector('.quiz-intro') !== null`), 'revisiting quiz renders intro (not stale result)');
assert(await ev(`EQ.Quiz.isRunning()`) === false, 'no quiz session active on intro');
introTxt = await ev(`document.getElementById('quiz-content').textContent`);
assert(introTxt.includes('100/100'), 'intro shows best 100/100');
assert(introTxt.includes('Percobaan: 3') && introTxt.includes('Terakhir: 75'), 'intro shows attempts 3 and last 75', introTxt.slice(-400));
assert(introTxt.includes('Kerjakan Kuis Lagi'), 'intro button label after attempts');
// start, answer 1, exit via confirm cancel then ok
await click('.quiz-hero .btn--primary'); await sleep(220);
assert(await ev(`EQ.Quiz.isRunning()`), 'quiz restarted');
let q0 = await ev(`(function(){var t=document.getElementById('quiz-question').textContent; var q=EQ.Data.QUIZ_QUESTIONS.find(x=>x.question===t); var opts=[...document.querySelectorAll('.quiz-option-text')].map(e=>e.textContent); return {idx:opts.indexOf(q.options[q.answer])};})()`);
await click(`.quiz-options .quiz-option[data-index="${q0.idx}"]`); await sleep(50);
await click('.quiz-footer .btn--primary'); await sleep(180);
assert(await ev(`+document.querySelector('.quiz-progress').getAttribute('aria-valuenow') === 2`), 'advanced to question 2');
// click Keluar Kuis (ghost button in top)
await click('.quiz-top .btn--ghost'); await sleep(150);
assert(await ev(`!document.getElementById('confirm-modal').hidden`) && (await ev(`document.getElementById('confirm-title').textContent`)) === 'Keluar dari kuis?', 'exit quiz opens confirm');
await click('#confirm-cancel'); await sleep(150);
assert(await ev(`document.querySelector('.quiz-play') !== null && EQ.Quiz.isRunning()`), 'cancel exit keeps in-progress quiz');
rs = await rawState(); assert(rs.progress.quiz.attempts === 3, 'in-progress quiz does not increment attempts yet');
await click('.quiz-top .btn--ghost'); await sleep(150);
await click('#confirm-ok'); await sleep(250);
assert(await ev(`document.querySelector('.quiz-intro') !== null && EQ.Quiz.isRunning() === false`), 'confirm exit discards quiz and returns to intro');
rs = await rawState(); assert(rs.progress.quiz.attempts === 3 && rs.progress.quiz.lastScore === 75, 'abandoned quiz leaves stored quiz stats unchanged', rs.progress.quiz);
// persistence after reload
await h.reload(); await sleep(500); await ev(`window.EQ = window.EcoQuest`);
await ev(`EQ.Navigation.go('quiz',{force:true})`); await sleep(250);
introTxt = await ev(`document.getElementById('quiz-content').textContent`);
assert(introTxt.includes('100/100') && introTxt.includes('Percobaan: 3'), 'quiz stats persist after reload');
assert((await ev(`EQ.Storage.getTotalPoints()`)) === 1000, 'gameplay total persists after reload');

console.log('\n== Q6. Quiz needs player? (fresh) ==');
await ev(`localStorage.clear()`); await h.reload(); await sleep(450); await ev(`window.EQ = window.EcoQuest`);
await ev(`EQ.Navigation.go('quiz',{force:true})`); await sleep(200);
await click('.quiz-hero .btn--primary'); await sleep(200);
assert(await ev(`!document.getElementById('nickname-modal').hidden`), 'start quiz without player prompts nickname');
assert(await ev(`EQ.Quiz.isRunning() === false`), 'quiz does not start before nickname saved');
await ev(`(function(){var i=document.getElementById('nickname-input'); i.value='Tester'; i.dispatchEvent(new Event('input',{bubbles:true}));})()`);
await click('#nickname-submit'); await sleep(350);
assert(await ev(`EQ.Quiz.isRunning() === true && document.querySelector('.quiz-play') !== null`), 'saving nickname starts quiz automatically');
// exit cleanly
await click('.quiz-top .btn--ghost'); await sleep(120); await click('#confirm-ok'); await sleep(200);

console.log('\n== CONSOLE/ERRORS ==');
console.log('errors:', JSON.stringify(h.errors));
console.log('console:', JSON.stringify(h.consoleMsgs));
assert(h.errors.length === 0, 'no runtime/log errors');
assert(h.consoleMsgs.filter(m => m.startsWith('error')).length === 0, 'no console errors');
console.log(`\nRESULT: passed=${passed} failed=${failed}`);
if (failed) console.log('FAILED:', fails);
process.exit(failed ? 1 : 0);
