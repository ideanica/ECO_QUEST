/* ============================================================
   ECO QUEST – quiz.js
   Evaluasi akhir: 12 soal pilihan ganda, urutan soal dan pilihan
   diacak dengan pemetaan jawaban yang aman, hasil + pembahasan.
   ============================================================ */
(function (EQ) {
  'use strict';

  var UI = EQ.UI;
  var Data = EQ.Data;
  var Storage = EQ.Storage;

  var els = {};
  var session = null;

  function cache() {
    els.root = document.getElementById('quiz-content');
  }

  function isRunning() {
    return !!(session && session.view === 'question');
  }

  function prepareQuestion(question) {
    var order = UI.shuffle(question.options.map(function (_, i) { return i; }));
    return {
      id: question.id,
      question: question.question,
      options: order.map(function (originalIndex) { return { text: question.options[originalIndex], originalIndex: originalIndex }; }),
      answer: order.indexOf(question.answer),
      answerText: question.options[question.answer],
      explanation: question.explanation
    };
  }

  function categoryFor(score) {
    var cats = Data.QUIZ_CATEGORIES;
    for (var i = 0; i < cats.length; i++) {
      if (score >= cats[i].min) return cats[i];
    }
    return cats[cats.length - 1];
  }

  function shuffleIsEffective(order) {
    // Hindari urutan yang persis sama dengan aslinya agar pengacakan terasa.
    var same = true;
    for (var i = 0; i < order.length; i++) { if (order[i] !== i) { same = false; break; } }
    return !same;
  }

  function shuffledIndices(length) {
    var order = UI.shuffle(Array.from({ length: length }, function (_, i) { return i; }));
    if (length > 1 && !shuffleIsEffective(order)) order = UI.shuffle(order);
    if (length > 1 && !shuffleIsEffective(order)) order = order.reverse();
    return order;
  }

  /* ---------------- Render: Intro ---------------- */
  function renderIntro() {
    session = null;
    var st = Storage.getState();
    var quiz = st.progress.quiz;
    var bestCat = quiz.bestScore !== null ? categoryFor(quiz.bestScore) : null;
    els.root.innerHTML = '';
    var wrap = UI.el('div', { className: 'quiz-intro' });

    var hero = UI.el('section', { className: 'panel quiz-hero' });
    var copy = UI.el('div', { className: 'quiz-hero-copy' });
    copy.appendChild(UI.el('span', { className: 'eyebrow' }, [
      UI.icon('assets/icons/quiz.svg', '', 'inline-icon'),
      document.createTextNode('Evaluasi Akhir')
    ]));
    copy.appendChild(UI.el('h1', { className: 'section-title', text: 'Uji Pemahamanmu, Eco Guardian!' }));
    copy.appendChild(UI.el('p', {
      className: 'section-lead',
      text: 'Kerjakan ' + Data.QUIZ_QUESTIONS.length + ' soal pilihan ganda dari seluruh materi: jenis sampah, 3R, pencemaran air, penghijauan, serta hemat energi dan air.'
    }));
    var facts = UI.el('ul', { className: 'quiz-facts' });
    [
      'Satu soal tampil di setiap layar dengan nomor dan progress yang jelas.',
      'Urutan soal dan pilihan jawaban diacak setiap kali kuis dimulai.',
      'Nilai kuis (0–100) terpisah dari Eco Points permainan dan disimpan di perangkat ini.',
      'Pembahasan lengkap muncul setelah semua soal dijawab.'
    ].forEach(function (text) {
      facts.appendChild(UI.el('li', {}, [UI.icon('assets/icons/check-circle.svg', '', 'inline-icon'), document.createTextNode(text)]));
    });
    copy.appendChild(facts);

    var actions = UI.el('div', { className: 'button-row' });
    var startBtn = UI.el('button', { type: 'button', className: 'btn btn--primary btn--lg' }, [
      UI.icon('assets/icons/play.svg', '', 'btn-icon'),
      document.createTextNode(quiz.attempts > 0 ? 'Kerjakan Kuis Lagi' : 'Mulai Kuis')
    ]);
    startBtn.addEventListener('click', function () {
      if (!Storage.getState().player) {
        if (EQ.App && EQ.App.openNicknameModal) {
          EQ.App.openNicknameModal({ onSaved: function () { startQuiz(); } });
        }
        return;
      }
      startQuiz();
    });
    var learnBtn = UI.el('button', { type: 'button', className: 'btn btn--secondary' }, [
      UI.icon('assets/icons/learn.svg', '', 'btn-icon'),
      document.createTextNode('Baca Materi Dulu')
    ]);
    learnBtn.addEventListener('click', function () { EQ.Navigation.go('learn'); });
    actions.appendChild(startBtn);
    actions.appendChild(learnBtn);
    copy.appendChild(actions);
    hero.appendChild(copy);

    var side = UI.el('aside', { className: 'quiz-hero-side' });
    side.appendChild(UI.el('img', { src: 'assets/characters/guardian-happy.svg', alt: 'Eco Guardian', className: 'quiz-guardian' }));
    var statBox = UI.el('div', { className: 'quiz-stat-box' });
    statBox.appendChild(UI.el('span', { className: 'quiz-stat-label', text: 'Nilai terbaikmu' }));
    statBox.appendChild(UI.el('strong', { className: 'quiz-stat-value', text: quiz.bestScore !== null ? quiz.bestScore + '/100' : '—' }));
    if (bestCat) {
      statBox.appendChild(UI.el('span', { className: 'quiz-stat-cat', text: bestCat.label }));
    }
    statBox.appendChild(UI.el('span', {
      className: 'quiz-stat-meta',
      text: quiz.attempts > 0
        ? 'Percobaan: ' + quiz.attempts + ' · Terakhir: ' + (quiz.lastScore !== null ? quiz.lastScore : '—') + (quiz.lastDate ? ' (' + UI.formatDate(quiz.lastDate) + ')' : '')
        : 'Belum pernah dikerjakan'
    }));
    side.appendChild(statBox);
    hero.appendChild(side);
    wrap.appendChild(hero);

    var catSection = UI.el('section', { className: 'quiz-levels panel' });
    catSection.appendChild(UI.el('h2', { className: 'subsection-title', text: 'Kategori Pemahaman' }));
    var catGrid = UI.el('div', { className: 'quiz-cat-grid' });
    Data.QUIZ_CATEGORIES.forEach(function (cat) {
      var range = cat.min === 0 ? '< ' + (Data.QUIZ_CATEGORIES[2].min) : (cat.min + '–100');
      catGrid.appendChild(UI.el('div', { className: 'quiz-cat-card' }, [
        UI.el('img', { src: cat.icon, alt: '', className: 'quiz-cat-icon' }),
        UI.el('strong', { text: cat.label }),
        UI.el('span', { className: 'quiz-cat-range', text: 'Nilai ' + range }),
        UI.el('p', { text: cat.description })
      ]));
    });
    catSection.appendChild(catGrid);
    wrap.appendChild(catSection);

    els.root.appendChild(wrap);
  }

  /* ---------------- Render: Question ---------------- */
  function startQuiz() {
    var questions = Data.QUIZ_QUESTIONS;
    var order = shuffledIndices(questions.length);
    session = {
      view: 'question',
      order: order,
      index: 0,
      selected: null,
      answers: [],
      startedAt: Date.now()
    };
    renderQuestion();
  }

  function renderQuestion() {
    var q = prepareQuestion(Data.QUIZ_QUESTIONS[session.order[session.index]]);
    session.current = q;
    session.selected = null;
    var total = session.order.length;
    var number = session.index + 1;

    els.root.innerHTML = '';
    var wrap = UI.el('section', { className: 'panel quiz-play' });

    var top = UI.el('div', { className: 'quiz-top' });
    top.appendChild(UI.el('span', { className: 'eyebrow' }, [
      UI.icon('assets/icons/quiz.svg', '', 'inline-icon'),
      document.createTextNode('Soal ' + number + ' dari ' + total)
    ]));
    var quitBtn = UI.el('button', { type: 'button', className: 'btn btn--ghost btn--sm' }, [
      UI.icon('assets/icons/close.svg', '', 'btn-icon'),
      document.createTextNode('Keluar Kuis')
    ]);
    quitBtn.addEventListener('click', function () {
      UI.confirm({
        title: 'Keluar dari kuis?',
        message: 'Jawaban kuis yang sedang dikerjakan akan hilang dan tidak dinilai. Kamu bisa memulai kuis lagi kapan saja.',
        confirmLabel: 'Ya, keluar',
        cancelLabel: 'Lanjut mengerjakan',
        danger: true,
        onConfirm: function () { session = null; renderIntro(); }
      });
    });
    top.appendChild(quitBtn);
    wrap.appendChild(top);

    var progress = UI.el('div', { className: 'quiz-progress', attrs: { role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(total), 'aria-valuenow': String(number), 'aria-label': 'Progress kuis' } });
    progress.appendChild(UI.el('span', { className: 'quiz-progress-fill', style: 'width:' + Math.round(number / total * 100) + '%' }));
    wrap.appendChild(progress);

    var card = UI.el('div', { className: 'quiz-card' });
    card.appendChild(UI.el('div', { className: 'quiz-number', text: 'Soal ' + number }));
    card.appendChild(UI.el('h1', { className: 'quiz-question', id: 'quiz-question', text: q.question }));
    var opts = UI.el('div', { className: 'quiz-options', attrs: { role: 'radiogroup', 'aria-labelledby': 'quiz-question' } });
    var letters = ['A', 'B', 'C', 'D', 'E'];
    var optionButtons = [];
    q.options.forEach(function (opt, i) {
      var btn = UI.el('button', {
        type: 'button', className: 'quiz-option', dataset: { index: String(i) },
        attrs: { role: 'radio', 'aria-checked': 'false', 'aria-label': letters[i] + '. ' + opt.text }
      }, [
        UI.el('span', { className: 'quiz-option-letter', text: letters[i] }),
        UI.el('span', { className: 'quiz-option-text', text: opt.text }),
        UI.el('span', { className: 'quiz-option-mark', attrs: { 'aria-hidden': 'true' } })
      ]);
      btn.addEventListener('click', function () { selectOption(i, optionButtons); });
      optionButtons.push(btn);
      opts.appendChild(btn);
    });
    card.appendChild(opts);
    wrap.appendChild(card);

    var footer = UI.el('div', { className: 'quiz-footer' });
    footer.appendChild(UI.el('p', { className: 'quiz-footer-hint', text: 'Pilih satu jawaban yang paling tepat, lalu tekan tombol di kanan.' }));
    var nextBtn = UI.el('button', { type: 'button', className: 'btn btn--primary', disabled: true }, [
      document.createTextNode(number === total ? 'Kirim & Lihat Hasil' : 'Soal Berikutnya'),
      UI.icon('assets/icons/arrow-right.svg', '', 'btn-icon btn-icon--right')
    ]);
    nextBtn.addEventListener('click', function () {
      if (session.selected === null) return;
      confirmOption(optionButtons, nextBtn);
    });
    footer.appendChild(nextBtn);
    wrap.appendChild(footer);

    els.root.appendChild(wrap);
    session.nextBtn = nextBtn;
    session.optionButtons = optionButtons;
    session.locked = false;

    var heading = els.root.querySelector('.quiz-question');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      window.setTimeout(function () { try { heading.focus({ preventScroll: true }); } catch (e) {} }, 30);
    }
  }

  function selectOption(index, buttons) {
    if (!session || session.locked) return;
    session.selected = index;
    buttons.forEach(function (btn, i) {
      var on = i === index;
      btn.classList.toggle('is-selected', on);
      btn.setAttribute('aria-checked', on ? 'true' : 'false');
    });
    if (session.nextBtn) session.nextBtn.disabled = false;
    EQ.Audio.sfx('select');
  }

  function confirmOption(buttons, nextBtn) {
    if (!session || session.locked || session.selected === null) return;
    session.locked = true;
    if (nextBtn) nextBtn.disabled = true;
    buttons.forEach(function (btn) { btn.disabled = true; });
    var q = session.current;
    session.answers.push({
      questionId: q.id,
      selectedText: q.options[session.selected].text,
      correctText: q.answerText,
      correct: session.selected === q.answer
    });
    EQ.Audio.sfx(session.selected === q.answer ? 'correct' : 'wrong');
    if (session.index + 1 >= session.order.length) {
      finishQuiz();
    } else {
      session.index += 1;
      renderQuestion();
    }
  }

  /* ---------------- Render: Result ---------------- */
  function finishQuiz() {
    var total = session.answers.length;
    var correct = session.answers.filter(function (a) { return a.correct; }).length;
    var score = total ? Math.round(correct / total * 100) : 0;
    var previousBest = Storage.getState().progress.quiz.bestScore;
    var saved = Storage.recordQuizResult(score);
    var cat = categoryFor(score);
    var isNewBest = previousBest === null || score > previousBest;
    session = { view: 'result', lastAnswers: session.answers, lastScore: score };

    els.root.innerHTML = '';
    var wrap = UI.el('div', { className: 'quiz-result' });

    var head = UI.el('section', { className: 'panel quiz-result-head' });
    var ring = UI.el('div', { className: 'quiz-score-ring quiz-score-ring--' + cat.id });
    ring.appendChild(UI.el('strong', { className: 'quiz-score-value', text: String(score) }));
    ring.appendChild(UI.el('span', { className: 'quiz-score-max', text: 'dari 100' }));
    head.appendChild(ring);
    var headCopy = UI.el('div', { className: 'quiz-result-copy' });
    headCopy.appendChild(UI.el('span', { className: 'eyebrow' }, [
      UI.icon('assets/icons/trophy.svg', '', 'inline-icon'),
      document.createTextNode('Hasil Evaluasi')
    ]));
    headCopy.appendChild(UI.el('h1', { className: 'section-title', text: cat.label }));
    headCopy.appendChild(UI.el('p', { className: 'section-lead', text: cat.description }));
    var scoreFacts = UI.el('div', { className: 'quiz-result-facts' });
    [
      ['Jawaban benar', correct + ' dari ' + total],
      ['Nilai kuis', score + ' / 100' + (isNewBest ? ' · Rekor baru!' : '')],
      ['Nilai terbaik', saved.bestScore + ' / 100'],
      ['Percobaan', String(saved.attempts)]
    ].forEach(function (pair) {
      scoreFacts.appendChild(UI.el('div', { className: 'quiz-fact' }, [
        UI.el('span', { text: pair[0] }),
        UI.el('strong', { text: pair[1] })
      ]));
    });
    headCopy.appendChild(scoreFacts);
    var note = UI.el('p', { className: 'quiz-separate-note' }, [
      UI.icon('assets/icons/info.svg', '', 'inline-icon'),
      document.createTextNode('Nilai kuis ini terpisah dari Eco Points permainan dan tidak mengubah peringkat level.')
    ]);
    headCopy.appendChild(note);
    head.appendChild(headCopy);
    head.appendChild(UI.el('img', { src: 'assets/characters/guardian-' + (score >= 70 ? 'cheer' : 'thinking') + '.svg', alt: 'Eco Guardian', className: 'quiz-result-guardian' }));
    wrap.appendChild(head);

    var actions = UI.el('div', { className: 'button-row quiz-result-actions' });
    var retryBtn = UI.el('button', { type: 'button', className: 'btn btn--primary' }, [
      UI.icon('assets/icons/reset.svg', '', 'btn-icon'), document.createTextNode('Ulangi Kuis')
    ]);
    retryBtn.addEventListener('click', function () { startQuiz(); });
    var reviewBtn = UI.el('button', { type: 'button', className: 'btn btn--secondary' }, [
      UI.icon('assets/icons/learn.svg', '', 'btn-icon'), document.createTextNode('Baca Materi Lagi')
    ]);
    reviewBtn.addEventListener('click', function () { EQ.Navigation.go('learn'); });
    var rewardBtn = UI.el('button', { type: 'button', className: 'btn btn--ghost' }, [
      UI.icon('assets/icons/reward.svg', '', 'btn-icon'), document.createTextNode('Lihat Reward')
    ]);
    rewardBtn.addEventListener('click', function () { EQ.Navigation.go('reward'); });
    actions.appendChild(retryBtn);
    actions.appendChild(reviewBtn);
    actions.appendChild(rewardBtn);
    wrap.appendChild(actions);

    var discSection = UI.el('section', { className: 'panel quiz-discussion' });
    discSection.appendChild(UI.el('h2', { className: 'subsection-title', text: 'Pembahasan Jawaban' }));
    discSection.appendChild(UI.el('p', { className: 'quiz-discussion-lead', text: 'Periksa jawabanmu. Soal yang belum tepat bisa dipelajari lagi sebelum mengulang kuis.' }));

    var list = UI.el('ol', { className: 'quiz-discussion-list' });
    session.lastAnswers.forEach(function (ans, i) {
      var q = Data.QUIZ_QUESTIONS.filter(function (item) { return item.id === ans.questionId; })[0];
      if (!q) return;
      var item = UI.el('li', { className: 'quiz-discussion-item ' + (ans.correct ? 'is-correct' : 'is-wrong') });
      var itemHead = UI.el('div', { className: 'quiz-discussion-head' }, [
        UI.el('span', { className: 'quiz-discussion-num', text: String(i + 1) }),
        UI.icon(ans.correct ? 'assets/icons/check-circle.svg' : 'assets/icons/close.svg', '', 'quiz-discussion-status'),
        UI.el('h3', { className: 'quiz-discussion-q', text: q.question })
      ]);
      item.appendChild(itemHead);
      var answers = UI.el('div', { className: 'quiz-discussion-answers' });
      answers.appendChild(UI.el('p', { className: 'quiz-answer-line quiz-answer-line--yours' + (ans.correct ? ' is-correct' : ' is-wrong') }, [
        UI.el('span', { className: 'quiz-answer-label', text: 'Jawabanmu: ' }),
        UI.el('span', { text: ans.selectedText })
      ]));
      if (!ans.correct) {
        answers.appendChild(UI.el('p', { className: 'quiz-answer-line quiz-answer-line--correct' }, [
          UI.el('span', { className: 'quiz-answer-label', text: 'Jawaban benar: ' }),
          UI.el('span', { text: ans.correctText })
        ]));
      }
      answers.appendChild(UI.el('p', { className: 'quiz-answer-explanation', text: q.explanation }));
      item.appendChild(answers);
      list.appendChild(item);
    });
    discSection.appendChild(list);
    wrap.appendChild(discSection);

    els.root.appendChild(wrap);
    if (score >= 70) EQ.Audio.sfx('reward');
    var heading = els.root.querySelector('.quiz-result-head .section-title');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      window.setTimeout(function () { try { heading.focus({ preventScroll: true }); } catch (e) {} }, 60);
    }
  }

  function init() {
    cache();
  }

  function render() {
    if (!els.root) return;
    if (isRunning()) return; // jangan hapus sesi yang sedang berjalan
    renderIntro();
  }

  EQ.Quiz = {
    init: init,
    render: render,
    isRunning: isRunning,
    _start: startQuiz
  };
})(window.EcoQuest = window.EcoQuest || {});
