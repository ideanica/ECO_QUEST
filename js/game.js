/* ============================================================
   ECO QUEST – game.js
   Sesi permainan lima level: HUD, timer, jawaban, umpan balik,
   hasil, badge, peta level, dan konfirmasi keluar.
   ============================================================ */
(function (EQ) {
  'use strict';

  var UI = EQ.UI;
  var Data = EQ.Data;
  var Storage = EQ.Storage;
  var Scoring = EQ.Scoring;
  var Nav = EQ.Navigation;
  var SceneRenderer = EQ.SceneRenderer;
  var LevelRuntime = EQ.LevelRuntime;

  var state = {
    sessionLive: false,
    status: 'idle', // idle | playing | feedback | paused | finished
    levelId: null,
    level: null,
    steps: [],
    index: 0,
    correct: 0,
    wrong: 0,
    score: 0,
    answers: [],
    plantedCorrect: 0,
    answered: false,
    view: null,
    timer: null,
    result: null,
    saveInfo: null,
    timeUp: false,
    pendingBadge: null,
    pausedPrevStatus: null,
    exitRequest: null,
    introLevelId: null
  };

  var els = {};

  function $(id) { return document.getElementById(id); }

  function cacheElements() {
    els.screen = $('screen-game');
    els.hud = $('game-hud');
    els.levelNumber = $('hud-level-number');
    els.levelName = $('hud-level-name');
    els.levelIcon = $('hud-level-icon');
    els.stepLabel = $('hud-step-label');
    els.timer = $('hud-timer');
    els.timerWrap = $('hud-timer-wrap');
    els.score = $('hud-score');
    els.progress = $('hud-progress');
    els.progressFill = $('hud-progress-fill');
    els.scene = $('game-scene');
    els.stage = $('game-stage');
    els.feedback = $('game-feedback');
    els.pauseBtn = $('game-pause-btn');
    els.exitBtn = $('game-exit-btn');
    els.pauseModal = $('pause-modal');
    els.pauseResume = $('pause-resume');
    els.pauseRestart = $('pause-restart');
    els.pauseExit = $('pause-exit');
    els.resultModal = $('level-result-modal');
    els.resultContent = $('level-result-content');
    els.resultActions = $('level-result-actions');
    els.badgeModal = $('badge-modal');
    els.badgeImage = $('badge-modal-image');
    els.badgeName = $('badge-modal-name');
    els.badgeDesc = $('badge-modal-desc');
    els.badgeContinue = $('badge-continue');
    els.badgeConfetti = $('badge-confetti');
    els.introModal = $('level-intro-modal');
    els.introCancel = $('intro-cancel');
    els.mapContent = $('map-content');
  }

  /* ------------------------------------------------------------------
     LEVEL MAP
     ------------------------------------------------------------------ */
  var SCENE_THUMBS = {
    town: 'assets/backgrounds/bg-town.svg',
    river: 'assets/backgrounds/bg-river.svg',
    forest: 'assets/backgrounds/bg-forest.svg',
    house: 'assets/backgrounds/bg-house.svg',
    master: 'assets/backgrounds/bg-hills.svg'
  };

  function starRow(count, large) {
    var wrap = UI.el('span', { className: 'star-row' + (large ? ' star-row--large' : ''), attrs: { 'aria-label': count + ' dari 3 bintang' } });
    for (var i = 0; i < 3; i++) {
      wrap.appendChild(UI.icon(i < count ? 'assets/icons/star.svg' : 'assets/icons/star-empty.svg', '', 'star-icon' + (i < count ? ' is-filled' : '')));
    }
    return wrap;
  }

  function renderMap() {
    if (!els.mapContent) return;
    var st = Storage.getState();
    var player = st.player;
    var totalPoints = Storage.getTotalPoints(st);
    var completedCount = Storage.getCompletedCount(st);
    var totalStars = Storage.getTotalStars(st);
    var badgeCount = st.progress.badges.length;
    var levels = Data.LEVELS;
    var recommended = null;
    for (var i = 0; i < levels.length; i++) {
      if (Storage.isLevelUnlocked(levels[i].id) && !Storage.getLevelRecord(levels[i].id).completed) { recommended = levels[i]; break; }
    }
    if (!recommended) {
      recommended = levels[0];
    }
    var allDone = completedCount === levels.length;

    els.mapContent.innerHTML = '';
    var frag = document.createDocumentFragment();

    // Hero ringkasan
    var hero = UI.el('section', { className: 'map-hero panel' });
    var heroLeft = UI.el('div', { className: 'map-hero-copy' });
    heroLeft.appendChild(UI.el('span', { className: 'eyebrow' }, [
      UI.icon('assets/icons/map.svg', '', 'inline-icon'), document.createTextNode('Peta Petualangan')
    ]));
    heroLeft.appendChild(UI.el('h1', { className: 'section-title', text: player ? 'Ayo lanjutkan, ' + player.nickname + '!' : 'Peta Level Green Valley' }));
    heroLeft.appendChild(UI.el('p', {
      className: 'section-lead',
      text: allDone
        ? 'Semua misi sudah selesai! Kamu bisa mengulang level untuk memperbaiki skor, mengerjakan kuis, atau melihat badge dan reward.'
        : (player
          ? 'Lima misi menanti. Selesaikan level secara berurutan untuk membuka level berikutnya dan mengumpulkan badge.'
          : 'Isi nickname dulu, lalu pilih Level 1 untuk memulai petualanganmu. Level berikutnya terbuka setelah level sebelumnya selesai.')
    }));
    var heroActions = UI.el('div', { className: 'button-row' });
    if (!player) {
      var nickBtn = UI.el('button', { type: 'button', className: 'btn btn--primary' }, [
        UI.icon('assets/icons/profile.svg', '', 'btn-icon'), document.createTextNode('Isi Nickname')
      ]);
      nickBtn.addEventListener('click', function () {
        if (EQ.App && EQ.App.openNicknameModal) EQ.App.openNicknameModal({ onSaved: renderMap });
      });
      heroActions.appendChild(nickBtn);
    } else if (allDone) {
      var rewardBtn = UI.el('button', { type: 'button', className: 'btn btn--primary' }, [
        UI.icon('assets/icons/reward.svg', '', 'btn-icon'), document.createTextNode('Lihat Reward')
      ]);
      rewardBtn.addEventListener('click', function () { Nav.go('reward'); });
      var quizBtn = UI.el('button', { type: 'button', className: 'btn btn--secondary' }, [
        UI.icon('assets/icons/quiz.svg', '', 'btn-icon'), document.createTextNode('Kerjakan Evaluasi')
      ]);
      quizBtn.addEventListener('click', function () { Nav.go('quiz'); });
      heroActions.appendChild(rewardBtn);
      heroActions.appendChild(quizBtn);
    } else {
      var startBtn = UI.el('button', { type: 'button', className: 'btn btn--primary' }, [
        UI.icon('assets/icons/play.svg', '', 'btn-icon'), document.createTextNode(completedCount > 0 ? 'Lanjutkan: ' + recommended.name : 'Mulai: Level 1 – ' + recommended.name)
      ]);
      startBtn.addEventListener('click', function () { MapUI.openIntro(recommended.id); });
      var learnBtn = UI.el('button', { type: 'button', className: 'btn btn--secondary' }, [
        UI.icon('assets/icons/learn.svg', '', 'btn-icon'), document.createTextNode('Baca Materi')
      ]);
      learnBtn.addEventListener('click', function () { Nav.go('learn'); });
      heroActions.appendChild(startBtn);
      heroActions.appendChild(learnBtn);
    }
    heroLeft.appendChild(heroActions);
    hero.appendChild(heroLeft);

    var heroSide = UI.el('div', { className: 'map-hero-side' });
    var stats = UI.el('div', { className: 'hero-stats' });
    [
      ['Eco Points', String(totalPoints), 'assets/icons/star.svg', 'yellow'],
      ['Level Selesai', completedCount + '/' + levels.length, 'assets/icons/check-circle.svg', 'green'],
      ['Bintang', totalStars + '/' + (levels.length * 3), 'assets/icons/star.svg', 'gold'],
      ['Badge', badgeCount + '/' + Object.keys(Data.BADGES).length, 'assets/icons/medal.svg', 'sky']
    ].forEach(function (item) {
      stats.appendChild(UI.el('div', { className: 'hero-stat hero-stat--' + item[3] }, [
        UI.el('img', { src: item[2], alt: '', className: 'hero-stat-icon' }),
        UI.el('span', { className: 'hero-stat-value', text: item[1] }),
        UI.el('span', { className: 'hero-stat-label', text: item[0] })
      ]));
    });
    heroSide.appendChild(stats);
    heroSide.appendChild(UI.el('div', { className: 'map-mascot' }, [
      UI.el('img', { src: player ? 'assets/characters/mascot-happy.svg' : 'assets/characters/mascot-thinking.svg', alt: 'Rubi si rubah pemandu', className: 'map-mascot-img' }),
      UI.el('p', { className: 'map-mascot-bubble', text: allDone ? 'Kamu sudah menjelajahi semua misi. Keren!' : 'Selesaikan satu misi, lalu level berikutnya terbuka. Semangat!' })
    ]));
    hero.appendChild(heroSide);
    frag.appendChild(hero);

    // Daftar level
    var grid = UI.el('div', { className: 'level-grid' });
    levels.forEach(function (level) {
      var rec = Storage.getLevelRecord(level.id);
      var unlocked = Storage.isLevelUnlocked(level.id);
      var status = rec.completed ? 'completed' : (unlocked ? 'unlocked' : 'locked');
      var card = UI.el('article', { className: 'level-card level-card--' + status, dataset: { levelId: level.id } });
      var thumb = UI.el('div', { className: 'level-thumb' }, [
        UI.el('img', { src: SCENE_THUMBS[level.scene] || SCENE_THUMBS.town, alt: '', className: 'level-thumb-img' }),
        UI.el('span', { className: 'level-order', text: 'Level ' + level.order }),
        UI.el('span', { className: 'level-status level-status--' + status }, [
          UI.icon(status === 'completed' ? 'assets/icons/check-circle.svg' : (status === 'locked' ? 'assets/icons/lock.svg' : 'assets/icons/play.svg'), '', 'inline-icon'),
          document.createTextNode(status === 'completed' ? 'Selesai' : (status === 'locked' ? 'Terkunci' : 'Terbuka'))
        ])
      ]);
      card.appendChild(thumb);

      var body = UI.el('div', { className: 'level-card-body' });
      body.appendChild(UI.el('div', { className: 'level-card-title-row' }, [
        UI.el('img', { src: level.icon, alt: '', className: 'level-card-icon' }),
        UI.el('h2', { className: 'level-card-title', text: level.name })
      ]));
      body.appendChild(UI.el('p', { className: 'level-card-desc', text: level.mission }));
      var meta = UI.el('div', { className: 'level-meta' }, [
        UI.el('span', {}, [UI.icon('assets/icons/clock.svg', '', 'inline-icon'), document.createTextNode(level.duration + ' detik')]),
        UI.el('span', {}, [UI.icon('assets/icons/target.svg', '', 'inline-icon'), document.createTextNode(level.steps.length + ' tantangan')]),
        UI.el('span', {}, [UI.icon('assets/icons/star.svg', '', 'inline-icon'), document.createTextNode('Maks ' + Scoring.getMaxScore(level) + ' poin')])
      ]);
      body.appendChild(meta);

      if (status === 'completed') {
        body.appendChild(UI.el('div', { className: 'level-score-row' }, [
          starRow(rec.bestStars, false),
          UI.el('span', { className: 'level-best', text: 'Terbaik: ' + rec.bestScore + ' poin' })
        ]));
      } else if (status === 'locked') {
        body.appendChild(UI.el('p', { className: 'level-locked-note' }, [
          UI.icon('assets/icons/lock.svg', '', 'inline-icon'),
          document.createTextNode('Selesaikan Level ' + (level.order - 1) + ' untuk membuka misi ini.')
        ]));
      } else {
        body.appendChild(UI.el('p', { className: 'level-open-note' }, [
          UI.icon('assets/icons/leaf.svg', '', 'inline-icon'),
          document.createTextNode('Siap dimainkan. Badge: ' + Data.BADGES[level.badgeId].name + '.')
        ]));
      }

      var btn = UI.el('button', {
        type: 'button',
        className: 'btn ' + (status === 'unlocked' ? 'btn--primary' : (status === 'completed' ? 'btn--secondary' : 'btn--locked')) + ' btn--full',
        disabled: status === 'locked' ? true : null
      }, [
        UI.icon(status === 'locked' ? 'assets/icons/lock.svg' : (status === 'completed' ? 'assets/icons/reset.svg' : 'assets/icons/play.svg'), '', 'btn-icon'),
        document.createTextNode(status === 'locked' ? 'Terkunci' : (status === 'completed' ? 'Ulangi Misi' : 'Mulai Misi'))
      ]);
      if (status !== 'locked') {
        btn.addEventListener('click', function () { MapUI.openIntro(level.id); });
      }
      body.appendChild(btn);
      card.appendChild(body);
      grid.appendChild(card);
    });
    frag.appendChild(grid);
    els.mapContent.appendChild(frag);
  }

  /* ------------------------------------------------------------------
     LEVEL INTRO MODAL
     ------------------------------------------------------------------ */
  function openIntro(levelId) {
    var level = Data.getLevel(levelId);
    if (!level) return;
    if (!Storage.isLevelUnlocked(levelId)) {
      UI.toast('Selesaikan level sebelumnya terlebih dahulu, ya!', 'info');
      return;
    }
    var st = Storage.getState();
    if (!st.player) {
      if (EQ.App && EQ.App.openNicknameModal) {
        EQ.App.openNicknameModal({ onSaved: function () { openIntro(levelId); } });
      }
      return;
    }
    state.introLevelId = levelId;
    var badge = Data.BADGES[level.badgeId];
    var kicker = $('intro-level-kicker');
    if (kicker) kicker.textContent = 'Level ' + level.order + ' dari ' + Data.LEVELS.length;
    $('intro-title').textContent = level.name;
    $('intro-mission').textContent = level.mission;
    $('intro-duration').textContent = level.duration + ' detik';
    $('intro-count').textContent = level.steps.length + ' tantangan';
    $('intro-max').textContent = Scoring.getMaxScore(level) + ' poin';
    $('intro-badge').textContent = badge.name;
    var list = $('intro-instructions');
    list.innerHTML = '';
    level.instructions.forEach(function (line) {
      list.appendChild(UI.el('li', { text: line }));
    });
    var mascot = $('intro-mascot');
    if (mascot) mascot.src = 'assets/characters/mascot-happy.svg';
    var startBtn = $('intro-start');
    startBtn.onclick = function () {
      var id = state.introLevelId;
      UI.Modal.close(els.introModal, 'start');
      startLevel(id);
    };
    UI.Modal.open(els.introModal, {
      dismissible: true,
      onClose: function () { state.introLevelId = null; }
    });
  }

  function closeIntro() {
    if (els.introModal && UI.Modal.isOpen(els.introModal)) UI.Modal.close(els.introModal, 'close');
    state.introLevelId = null;
  }

  /* ------------------------------------------------------------------
     SESSION START
     ------------------------------------------------------------------ */
  function startLevel(levelId) {
    var level = Data.getLevel(levelId);
    if (!level) return;
    if (!Storage.isLevelUnlocked(levelId)) {
      UI.toast('Level masih terkunci. Selesaikan level sebelumnya dulu!', 'info');
      return;
    }
    var st = Storage.getState();
    if (!st.player) {
      if (EQ.App && EQ.App.openNicknameModal) {
        EQ.App.openNicknameModal({ onSaved: function () { startLevel(levelId); } });
      }
      return;
    }
    closeIntro();
    cleanupSession();
    if (els.feedback) { els.feedback.hidden = true; els.feedback.innerHTML = ''; }
    state.sessionLive = true;
    state.status = 'playing';
    state.levelId = levelId;
    state.level = level;
    state.steps = level.steps;
    state.index = 0;
    state.correct = 0;
    state.wrong = 0;
    state.score = 0;
    state.answers = [];
    state.plantedCorrect = 0;
    state.answered = false;
    state.result = null;
    state.saveInfo = null;
    state.timeUp = false;
    state.pendingBadge = null;
    state.pausedPrevStatus = null;
    state.exitRequest = null;

    if (level.scene === 'master') SceneRenderer.render(els.scene, level);
    else SceneRenderer.render(els.scene, level);
    state.scene = els.scene;
    updateHud();
    updateScene({});
    mountCurrentStep();

    state.timer = new EQ.Timer(level.duration, {
      onTick: function (remainingMs) { updateTimer(remainingMs); },
      onExpire: function () { handleTimeUp(); }
    });
    updateTimer(level.duration * 1000);
    state.timer.start();
    Nav.go('game', { force: true });
    if (els.stage) {
      try { els.stage.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function cleanupSession() {
    if (state.timer) { state.timer.stop(); state.timer = null; }
    if (state.view) { state.view.destroy(); state.view = null; }
    state.sessionLive = false;
    state.answered = false;
  }

  function abortSession() {
    cleanupSession();
    state.status = 'idle';
    state.exitRequest = null;
    if (els.feedback) { els.feedback.hidden = true; els.feedback.innerHTML = ''; }
    if (els.stage) els.stage.innerHTML = '';
    if (els.scene) els.scene.innerHTML = '';
  }

  function mountCurrentStep() {
    var step = state.steps[state.index];
    state.answered = false;
    state.view = LevelRuntime.mount(els.stage, state.level, step, {
      index: state.index,
      total: state.steps.length,
      onAnswer: function (selectionId) { submitAnswer(selectionId); }
    });
    if (els.feedback) { els.feedback.hidden = true; els.feedback.innerHTML = ''; }
    updateHud();
  }

  function updateTimer(remainingMs) {
    if (!els.timer) return;
    var seconds = Math.max(0, Math.ceil(remainingMs / 1000));
    els.timer.textContent = UI.formatTime(seconds);
    if (els.timerWrap) els.timerWrap.classList.toggle('is-low', remainingMs <= 10000 && remainingMs > 0);
  }

  function updateHud() {
    var level = state.level;
    if (!level) return;
    var total = state.steps.length;
    var answered = state.answers.length;
    els.levelNumber.textContent = String(level.order);
    els.levelName.textContent = level.name;
    if (els.levelIcon) els.levelIcon.src = level.icon;
    els.stepLabel.textContent = 'Tahap ' + Math.min(state.index + 1, total) + ' dari ' + total;
    els.score.textContent = String(state.score);
    els.progress.textContent = answered + '/' + total;
    els.progressFill.style.width = (total ? Math.round(answered / total * 100) : 0) + '%';
    var progressBar = $('hud-progress-bar');
    if (progressBar) progressBar.setAttribute('aria-valuenow', String(total ? Math.round(answered / total * 100) : 0));
  }

  function updateScene(extra) {
    if (!state.level || !els.scene) return;
    SceneRenderer.update(els.scene, state.level, {
      correctCount: state.correct,
      total: state.steps.length,
      planted: state.plantedCorrect,
      completed: !!extra.completed,
      lastCorrect: extra.lastCorrect
    });
  }

  /* ------------------------------------------------------------------
     ANSWERING
     ------------------------------------------------------------------ */
  function evaluateAnswer(step, selectionId) {
    if (step.type === 'classify') {
      var item = Data.getTrashItem(step.itemId);
      var correctCat = Data.CATEGORIES[item.category];
      var correct = selectionId === item.category;
      var chosenCat = Data.CATEGORIES[selectionId];
      var text;
      if (correct) {
        text = item.explanation;
      } else {
        text = 'Kamu memilih ' + (chosenCat ? chosenCat.label : '-') + '. ' + item.explanation + ' Jawaban yang tepat: ' + correctCat.label + '.';
      }
      return { correct: correct, explanation: text, title: correct ? 'Tepat sekali!' : 'Belum tepat', answerLabel: correctCat.label };
    }
    var selected = null, correctOpt = null;
    step.options.forEach(function (opt) {
      if (opt.id === selectionId) selected = opt;
      if (opt.correct) correctOpt = opt;
    });
    var isCorrect = !!(selected && selected.correct);
    var explanation;
    if (isCorrect) {
      explanation = selected.feedback;
    } else {
      explanation = (selected ? selected.feedback : '') + ' Jawaban yang tepat: ' + correctOpt.label + '. ' + correctOpt.feedback;
    }
    return { correct: isCorrect, explanation: explanation, title: isCorrect ? 'Tepat sekali!' : 'Belum tepat', answerLabel: correctOpt.label };
  }

  function submitAnswer(selectionId) {
    if (state.status !== 'playing' || state.answered) return;
    var step = state.steps[state.index];
    if (!step) return;
    var evaluation = evaluateAnswer(step, selectionId);
    state.answered = true;
    state.status = 'feedback';
    if (state.timer) state.timer.pause('feedback');

    if (evaluation.correct) {
      state.correct += 1;
      state.score += Scoring.RULES.correctPoints;
      if (step.type === 'spot') state.plantedCorrect += 1;
    } else {
      state.wrong += 1;
    }
    state.answers.push({
      stepId: step.id,
      stepType: step.type,
      selectionId: selectionId,
      correct: evaluation.correct
    });

    if (state.view) state.view.lock(selectionId, evaluation.correct);
    updateHud();
    updateScene({ lastCorrect: evaluation.correct });
    EQ.Audio.sfx(evaluation.correct ? 'correct' : 'wrong');
    showFeedback(evaluation);
  }

  function showFeedback(evaluation) {
    if (!els.feedback) return;
    var isLast = state.index + 1 >= state.steps.length;
    els.feedback.innerHTML = '';
    els.feedback.className = 'game-feedback ' + (evaluation.correct ? 'is-correct' : 'is-wrong');
    els.feedback.appendChild(UI.el('img', {
      src: evaluation.correct ? 'assets/characters/mascot-cheer.svg' : 'assets/characters/mascot-thinking.svg',
      alt: '', className: 'feedback-mascot'
    }));
    var body = UI.el('div', { className: 'feedback-body' });
    body.appendChild(UI.el('div', { className: 'feedback-title-row' }, [
      UI.icon(evaluation.correct ? 'assets/icons/check-circle.svg' : 'assets/icons/info.svg', '', 'feedback-status-icon'),
      UI.el('h3', { className: 'feedback-title', text: (evaluation.correct ? 'Tepat! +' + Scoring.RULES.correctPoints + ' poin' : 'Belum tepat · 0 poin') })
    ]));
    body.appendChild(UI.el('p', { className: 'feedback-text', text: evaluation.explanation }));
    var nextBtn = UI.el('button', { type: 'button', className: 'btn btn--primary feedback-next' }, [
      document.createTextNode(isLast ? 'Lihat Hasil' : 'Lanjut'),
      UI.icon('assets/icons/arrow-right.svg', '', 'btn-icon btn-icon--right')
    ]);
    nextBtn.addEventListener('click', continueAfterFeedback);
    body.appendChild(nextBtn);
    els.feedback.appendChild(body);
    els.feedback.hidden = false;
    state.answered = true;
    try { els.feedback.scrollIntoView({ block: 'nearest', behavior: UI.prefersReducedMotion() ? 'auto' : 'smooth' }); } catch (e) {}
    window.setTimeout(function () { try { nextBtn.focus({ preventScroll: true }); } catch (e) {} }, 80);
  }

  function continueAfterFeedback() {
    if (state.status !== 'feedback') return;
    if (state.index + 1 >= state.steps.length) {
      finishLevel(false);
      return;
    }
    state.index += 1;
    state.status = 'playing';
    state.answered = false;
    if (els.feedback) { els.feedback.hidden = true; els.feedback.innerHTML = ''; }
    if (state.timer) state.timer.resume('feedback');
    mountCurrentStep();
  }

  /* ------------------------------------------------------------------
     PAUSE & EXIT
     ------------------------------------------------------------------ */
  function openPause() {
    if (!state.sessionLive || (state.status !== 'playing' && state.status !== 'feedback')) return;
    state.pausedPrevStatus = state.status;
    state.status = 'paused';
    if (state.timer) state.timer.pause('pause-overlay');
    UI.Modal.open(els.pauseModal, {
      dismissible: true,
      onClose: function (reason) {
        if (reason === 'resume' || reason === 'escape' || reason === 'backdrop') resumeFromPause();
      }
    });
  }

  function resumeFromPause() {
    if (state.status !== 'paused') return;
    if (UI.Modal.isOpen($('confirm-modal'))) return;
    state.status = state.pausedPrevStatus || 'playing';
    if (state.timer) state.timer.resume('pause-overlay');
  }

  function requestExit(target) {
    target = target || 'map';
    if (!state.sessionLive) {
      Nav.go(target, { force: true });
      return;
    }
    if (state.exitRequest) return;
    state.exitRequest = { target: target, statusBefore: state.status };
    if (state.status !== 'paused') state.status = 'paused';
    if (state.timer) state.timer.pause('exit-confirm');
    UI.confirm({
      title: 'Keluar dari misi?',
      message: 'Progres misi yang sedang berjalan belum disimpan dan akan hilang. Kamu akan kembali ke peta level.',
      confirmLabel: 'Ya, keluar',
      cancelLabel: 'Lanjut bermain',
      danger: true,
      onConfirm: function () {
        var req = state.exitRequest;
        state.exitRequest = null;
        if (els.pauseModal && UI.Modal.isOpen(els.pauseModal)) UI.Modal.close(els.pauseModal, 'exit');
        abortSession();
        Nav.go(req ? req.target : target, { force: true });
      },
      onCancel: function () {
        var req = state.exitRequest;
        state.exitRequest = null;
        if (state.status === 'paused' && !(els.pauseModal && UI.Modal.isOpen(els.pauseModal))) {
          state.status = (req && req.statusBefore === 'feedback') ? 'feedback' : 'playing';
        }
        if (state.timer) state.timer.resume('exit-confirm');
      }
    });
  }

  /* ------------------------------------------------------------------
     FINISH, RESULT, BADGE
     ------------------------------------------------------------------ */
  function handleTimeUp() {
    if (!state.sessionLive || state.status === 'finished') return;
    finishLevel(true);
  }

  function finishLevel(timeUp) {
    if (!state.sessionLive || state.status === 'finished') return;
    var level = state.level;
    state.status = 'finished';
    state.timeUp = !!timeUp;
    state.sessionLive = false;
    if (state.timer) { state.timer.stop(); state.timer = null; }
    if (timeUp && state.view) { state.view.lock(null, false); }

    var evaluation = Scoring.calculateResult({
      correct: state.correct,
      wrong: state.wrong,
      completed: !timeUp,
      stepCount: state.steps.length
    });
    var saveInfo = Storage.recordLevelResult(state.levelId, {
      completed: !timeUp,
      score: evaluation.score,
      stars: evaluation.stars,
      correct: evaluation.correct,
      wrong: evaluation.wrong
    });
    state.result = evaluation;
    state.saveInfo = saveInfo;
    state.pendingBadge = saveInfo ? saveInfo.newBadgeId : null;
    updateScene({ completed: !timeUp });
    updateHud();
    EQ.Audio.sfx(timeUp ? 'timeup' : 'complete');
    showResult();
  }

  function showResult() {
    var evaluation = state.result;
    var saveInfo = state.saveInfo;
    var level = state.level;
    var timeUp = state.timeUp;
    var rec = saveInfo ? saveInfo.record : Storage.getLevelRecord(state.levelId);
    var totalPoints = saveInfo ? saveInfo.totalPoints : Storage.getTotalPoints();

    els.resultContent.innerHTML = '';
    els.resultActions.innerHTML = '';

    var head = UI.el('div', { className: 'result-head' });
    head.appendChild(UI.el('img', {
      src: timeUp ? 'assets/characters/mascot-surprised.svg' : 'assets/characters/mascot-cheer.svg',
      alt: '', className: 'result-mascot'
    }));
    var headText = UI.el('div', { className: 'result-head-text' });
    headText.appendChild(UI.el('span', { className: 'eyebrow' }, [
      UI.icon(timeUp ? 'assets/icons/clock.svg' : 'assets/icons/trophy.svg', '', 'inline-icon'),
      document.createTextNode('Level ' + level.order + ' · ' + level.name)
    ]));
    headText.appendChild(UI.el('h2', {
      className: 'result-title',
      id: 'result-title',
      text: timeUp ? 'Waktu Habis!' : (evaluation.perfectBonus ? 'Sempurna! Misi Selesai!' : 'Misi Selesai!')
    }));
    headText.appendChild(UI.el('p', {
      className: 'result-subtitle',
      text: timeUp
        ? 'Waktu untuk misi ini habis. Skor misi ini belum masuk ke total Eco Points—coba lagi, kamu pasti bisa!'
        : (evaluation.perfectBonus
          ? 'Semua jawaban benar! Kamu mendapatkan bonus tanpa kesalahan.'
          : 'Kerja bagus! Pelajari kembali jawaban yang belum tepat dan coba tingkatkan skormu.')
    }));
    head.appendChild(headText);
    els.resultContent.appendChild(head);

    var starsWrap = UI.el('div', { className: 'result-stars' });
    starsWrap.appendChild(starRow(timeUp ? 0 : evaluation.stars, true));
    starsWrap.appendChild(UI.el('span', { className: 'result-stars-label', text: (timeUp ? 0 : evaluation.stars) + ' dari 3 bintang' }));
    els.resultContent.appendChild(starsWrap);

    var breakdown = UI.el('div', { className: 'result-breakdown' });
    function addRow(label, value, tone) {
      breakdown.appendChild(UI.el('div', { className: 'result-row' + (tone ? ' result-row--' + tone : '') }, [
        UI.el('span', { className: 'result-row-label', text: label }),
        UI.el('strong', { className: 'result-row-value', text: value })
      ]));
    }
    addRow('Jawaban benar', evaluation.correct + '/' + evaluation.stepCount + '  (+' + evaluation.answerPoints + ')', 'green');
    addRow('Bonus menyelesaikan misi', timeUp ? 'Belum didapat (waktu habis)' : '+' + evaluation.completionBonus, timeUp ? 'muted' : 'green');
    addRow('Bonus tanpa kesalahan', evaluation.perfectBonus ? '+' + evaluation.perfectBonus : (timeUp ? 'Belum didapat' : 'Tidak didapat (ada jawaban salah)'), evaluation.perfectBonus ? 'gold' : 'muted');
    var scoreRow = UI.el('div', { className: 'result-row result-row--total' }, [
      UI.el('span', { className: 'result-row-label', text: 'Skor Level ' + level.order }),
      UI.el('strong', { className: 'result-row-value', text: evaluation.score + ' / ' + evaluation.maxScore })
    ]);
    breakdown.appendChild(scoreRow);
    addRow('Skor terbaik level ini', rec.completed ? rec.bestScore + ' poin (bintang ' + rec.bestStars + ')' : 'Belum ada', rec.completed ? 'green' : 'muted');
    addRow('Total Eco Points', totalPoints + ' poin', 'gold');
    if (!timeUp && rec.bestScore > evaluation.score) {
      breakdown.appendChild(UI.el('p', { className: 'result-note', text: 'Skor terbaikmu sebelumnya (' + rec.bestScore + ') tetap dipakai. Skor total tidak dihitung ganda saat mengulang level.' }));
    } else if (!timeUp && saveInfo && saveInfo.isNewBest) {
      breakdown.appendChild(UI.el('p', { className: 'result-note', text: 'Skor terbaik level ini diperbarui!' }));
    }
    if (timeUp) {
      breakdown.appendChild(UI.el('p', { className: 'result-note', text: 'Selesaikan seluruh tantangan sebelum waktu habis untuk membuka level berikutnya.' }));
    }
    els.resultContent.appendChild(breakdown);

    if (state.pendingBadge) {
      var badge = Data.BADGES[state.pendingBadge];
      els.resultContent.appendChild(UI.el('div', { className: 'result-badge-preview' }, [
        UI.el('img', { src: badge.image, alt: '', className: 'result-badge-img' }),
        UI.el('div', {}, [
          UI.el('strong', { text: 'Badge baru: ' + badge.name }),
          UI.el('span', { text: 'Layar perayaan badge akan muncul setelah ini.' })
        ])
      ]));
    }

    var levelId = state.levelId;
    var nextId = Storage.getNextLevelId(levelId);
    var nextLevel = nextId ? Data.getLevel(nextId) : null;

    function addAction(label, variant, icon, handler, primaryFocus) {
      var btn = UI.el('button', { type: 'button', className: 'btn ' + variant }, [
        UI.icon(icon, '', 'btn-icon'), document.createTextNode(label)
      ]);
      if (primaryFocus) btn.setAttribute('data-autofocus', '');
      btn.addEventListener('click', handler);
      els.resultActions.appendChild(btn);
    }

    if (!timeUp && nextLevel) {
      addAction('Lanjut ke ' + nextLevel.name, 'btn--primary', 'assets/icons/play.svg', function () {
        runAfterResult(function () {
          Nav.go('map', { force: true });
          openIntro(nextId);
        });
      }, true);
      addAction('Ulangi Misi', 'btn--secondary', 'assets/icons/reset.svg', function () {
        runAfterResult(function () { startLevel(levelId); });
      });
      addAction('Kembali ke Peta', 'btn--ghost', 'assets/icons/map.svg', function () {
        runAfterResult(function () { Nav.go('map', { force: true }); });
      });
    } else if (!timeUp) {
      // Level terakhir selesai
      addAction('Lihat Reward & Badge', 'btn--primary', 'assets/icons/reward.svg', function () {
        runAfterResult(function () { Nav.go('reward', { force: true }); });
      }, true);
      addAction('Kerjakan Evaluasi', 'btn--secondary', 'assets/icons/quiz.svg', function () {
        runAfterResult(function () { Nav.go('quiz', { force: true }); });
      });
      addAction('Ulangi Misi', 'btn--ghost', 'assets/icons/reset.svg', function () {
        runAfterResult(function () { startLevel(levelId); });
      });
      addAction('Kembali ke Peta', 'btn--ghost', 'assets/icons/map.svg', function () {
        runAfterResult(function () { Nav.go('map', { force: true }); });
      });
    } else {
      addAction('Coba Lagi', 'btn--primary', 'assets/icons/reset.svg', function () {
        runAfterResult(function () { startLevel(levelId); });
      }, true);
      addAction('Kembali ke Peta', 'btn--secondary', 'assets/icons/map.svg', function () {
        runAfterResult(function () { Nav.go('map', { force: true }); });
      });
    }

    UI.Modal.open(els.resultModal, { dismissible: false });
  }

  function runAfterResult(callback) {
    UI.Modal.close(els.resultModal, 'action');
    if (state.pendingBadge) {
      var badgeId = state.pendingBadge;
      state.pendingBadge = null;
      showBadgeCelebration(badgeId, callback);
    } else {
      callback();
    }
  }

  function showBadgeCelebration(badgeId, onDone) {
    var badge = Data.BADGES[badgeId];
    if (!badge) { onDone(); return; }
    els.badgeImage.src = badge.image;
    els.badgeImage.alt = 'Badge ' + badge.name;
    els.badgeName.textContent = badge.name;
    els.badgeDesc.textContent = 'Kamu mendapatkan badge ' + badge.name + '! ' + badge.description + '.';
    // Konfeti dekoratif (aman tanpa gambar eksternal)
    els.badgeConfetti.innerHTML = '';
    var colors = ['#63B95D', '#FFC857', '#8ED8EF', '#F29B3E', '#E0584F', '#246B45'];
    for (var i = 0; i < 28; i++) {
      var piece = UI.el('span', { className: 'confetti-piece' });
      piece.style.left = (4 + Math.random() * 92) + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.9) + 's';
      piece.style.animationDuration = (2.2 + Math.random() * 1.8) + 's';
      piece.style.transform = 'rotate(' + Math.floor(Math.random() * 360) + 'deg)';
      els.badgeConfetti.appendChild(piece);
    }
    EQ.Audio.sfx('reward');
    els.badgeContinue.textContent = 'Lanjut';
    els.badgeContinue.onclick = function () {
      UI.Modal.close(els.badgeModal, 'continue');
      els.badgeConfetti.innerHTML = '';
      onDone();
    };
    UI.Modal.open(els.badgeModal, {
      dismissible: false,
      onClose: function () { els.badgeConfetti.innerHTML = ''; }
    });
  }

  /* ------------------------------------------------------------------
     EVENTS & INIT
     ------------------------------------------------------------------ */
  function bindEvents() {
    els.introCancel.addEventListener('click', closeIntro);
    els.pauseBtn.addEventListener('click', function () { openPause(); });
    els.exitBtn.addEventListener('click', function () { requestExit('map'); });

    els.pauseResume.addEventListener('click', function () {
      UI.Modal.close(els.pauseModal, 'resume');
    });
    els.pauseRestart.addEventListener('click', function () {
      UI.confirm({
        title: 'Ulangi misi dari awal?',
        message: 'Skor dan waktu misi ini akan direset. Progres level yang sudah tersimpan tidak terhapus.',
        confirmLabel: 'Ya, ulangi',
        cancelLabel: 'Batal',
        onConfirm: function () {
          var id = state.levelId;
          UI.Modal.close(els.pauseModal, 'restart');
          startLevel(id);
        }
      });
    });
    els.pauseExit.addEventListener('click', function () { requestExit('map'); });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      // Jika Esc baru saja dipakai untuk menutup modal (oleh UI.initModals),
      // jangan langsung membuka modal jeda.
      if (event.defaultPrevented) return;
      if (UI.Modal.top()) return;
      if (Nav.current() !== 'game') return;
      if (state.status === 'playing' || state.status === 'feedback') {
        event.preventDefault();
        openPause();
      }
    });

    window.addEventListener('beforeunload', function (event) {
      if (state.sessionLive) {
        event.preventDefault();
        event.returnValue = '';
        return '';
      }
    });

    document.addEventListener('eq:screen', function (event) {
      var route = event.detail.route;
      if (route !== 'map') closeIntro();
      if (route !== 'game') {
        if (UI.Modal.isOpen(els.resultModal)) UI.Modal.close(els.resultModal, 'leave');
        if (UI.Modal.isOpen(els.badgeModal)) UI.Modal.close(els.badgeModal, 'leave');
        if (state.sessionLive) {
          abortSession();
        } else {
          cleanupSession();
          state.status = 'idle';
          if (els.feedback) els.feedback.hidden = true;
        }
      }
    });

    // Fokus awal untuk hasil/badge jika diperlukan sudah diatur Modal.
  }

  var MapUI = {
    render: renderMap,
    openIntro: openIntro,
    closeIntro: closeIntro
  };

  var Game = {
    init: function () {
      cacheElements();
      bindEvents();
    },
    isActive: function () { return state.sessionLive; },
    state: function () { return state; },
    startLevel: startLevel,
    openIntro: openIntro,
    requestExit: requestExit,
    renderMap: renderMap,
    _debug: {
      submitAnswer: submitAnswer,
      continueAfterFeedback: continueAfterFeedback,
      finishLevel: finishLevel,
      evalAnswer: evaluateAnswer
    }
  };

  EQ.Game = Game;
  EQ.MapUI = MapUI;
})(window.EcoQuest = window.EcoQuest || {});
