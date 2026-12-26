/* ============================================================
   ECO QUEST – main.js
   Inisialisasi aplikasi, modal nickname, render halaman
   (materi, reward, peringkat, profil), dan sinkronisasi UI.
   ============================================================ */
(function (EQ) {
  'use strict';

  var UI = EQ.UI;
  var Data = EQ.Data;
  var Storage = EQ.Storage;
  var Audio = EQ.Audio;
  var Nav = EQ.Navigation;

  var App = {
    selectedMaterialId: null,
    nicknameContext: null
  };

  var els = {};

  function $(id) { return document.getElementById(id); }

  function cacheElements() {
    els.nicknameModal = $('nickname-modal');
    els.nicknameForm = $('nickname-form');
    els.nicknameTitle = $('nickname-title');
    els.nicknameInput = $('nickname-input');
    els.nicknameError = $('nickname-error');
    els.nicknameCancel = $('nickname-cancel');
    els.learnContent = $('learn-content');
    els.rewardContent = $('reward-content');
    els.leaderboardContent = $('leaderboard-content');
    els.profileContent = $('profile-content');
    els.coverStats = $('cover-stats');
    els.coverStartBtn = $('cover-start-btn');
    els.coverStartLabel = $('cover-start-label');
    els.coverMapBtn = $('cover-map-btn');
    els.coverLearnBtn = $('cover-learn-btn');
    els.guideCta = $('guide-cta');
    els.guideCtaLabel = $('guide-cta-label');
    els.guideLearnBtn = $('guide-learn-btn');
    els.headerPlayerName = $('header-player-name');
  }

  /* ------------------------------------------------------------------
     SINKRONISASI CHROME (header, cover, tombol petunjuk)
     ------------------------------------------------------------------ */
  function syncChrome() {
    var st = Storage.getState();
    var player = st.player;
    var totalPoints = Storage.getTotalPoints(st);
    var completed = Storage.getCompletedCount(st);
    var totalStars = Storage.getTotalStars(st);
    var badgeCount = st.progress.badges.length;

    if (els.headerPlayerName) els.headerPlayerName.textContent = player ? player.nickname : 'Tamu';

    if (els.coverStartLabel) els.coverStartLabel.textContent = player ? 'Lanjutkan Petualangan' : 'Mulai Petualangan';

    if (els.coverStats) {
      els.coverStats.innerHTML = '';
      if (player) {
        var greet = UI.el('span', { className: 'cover-hello' }, [
          UI.icon('assets/icons/profile.svg', '', 'inline-icon'),
          document.createTextNode('Halo, ' + player.nickname + '!')
        ]);
        els.coverStats.appendChild(greet);
        [
          ['star', totalPoints + ' Eco Points'],
          ['map', completed + '/5 level'],
          ['medal', badgeCount + '/5 badge'],
          ['star', totalStars + '/15 bintang']
        ].forEach(function (pair) {
          els.coverStats.appendChild(UI.el('span', { className: 'cover-stat' }, [
            UI.icon('assets/icons/' + pair[0] + '.svg', '', 'inline-icon'),
            document.createTextNode(pair[1])
          ]));
        });
      } else {
        els.coverStats.appendChild(UI.el('span', { className: 'cover-hello' }, [
          UI.icon('assets/icons/sparkle.svg', '', 'inline-icon'),
          document.createTextNode('5 misi seru menanti di Green Valley!')
        ]));
        els.coverStats.appendChild(UI.el('span', { className: 'cover-stat' }, [
          UI.icon('assets/icons/clock.svg', '', 'inline-icon'),
          document.createTextNode('Cukup 15–20 menit')
        ]));
        els.coverStats.appendChild(UI.el('span', { className: 'cover-stat' }, [
          UI.icon('assets/icons/tap.svg', '', 'inline-icon'),
          document.createTextNode('Bisa dimainkan di ponsel & komputer')
        ]));
      }
    }

    if (els.guideCtaLabel) {
      if (!player) els.guideCtaLabel.textContent = 'Isi Nickname & Mulai';
      else if (st.progress.materialsRead.length === 0) els.guideCtaLabel.textContent = 'Mulai Belajar';
      else els.guideCtaLabel.textContent = 'Mulai Misi';
    }

    if (Audio.syncUI) Audio.syncUI();
  }

  /* ------------------------------------------------------------------
     MODAL NICKNAME
     ------------------------------------------------------------------ */
  function showNicknameError(message) {
    if (!els.nicknameError) return;
    els.nicknameError.textContent = message || '';
    els.nicknameError.hidden = !message;
    if (els.nicknameInput) {
      els.nicknameInput.setAttribute('aria-invalid', message ? 'true' : 'false');
      els.nicknameInput.classList.toggle('is-invalid', !!message);
    }
  }

  App.openNicknameModal = function (options) {
    options = options || {};
    var st = Storage.getState();
    var existing = st.player;
    App.nicknameContext = { onSaved: options.onSaved || null };
    els.nicknameTitle.textContent = existing ? 'Ubah Nickname' : 'Siapa nama Eco Guardian kita?';
    els.nicknameInput.value = existing ? existing.nickname : '';
    showNicknameError('');
    els.nicknameCancel.hidden = !existing;
    UI.Modal.open(els.nicknameModal, { dismissible: !!existing });
    window.setTimeout(function () {
      try { els.nicknameInput.focus(); els.nicknameInput.select(); } catch (e) {}
    }, 40);
  };

  function handleNicknameSubmit(event) {
    event.preventDefault();
    var raw = els.nicknameInput.value;
    var clean = Storage.sanitizeNickname(raw);
    if (clean.length < 2) {
      showNicknameError('Nickname minimal 2 karakter.');
      els.nicknameInput.focus();
      return;
    }
    if (clean.length > 20) {
      showNicknameError('Nickname maksimal 20 karakter.');
      els.nicknameInput.focus();
      return;
    }
    var valid = Storage.validNickname(clean);
    if (!valid) {
      showNicknameError('Gunakan huruf, angka, spasi, titik, garis bawah, atau tanda hubung saja.');
      els.nicknameInput.focus();
      return;
    }
    var isNew = !Storage.getState().player;
    Storage.setNickname(valid);
    UI.Modal.close(els.nicknameModal, 'saved');
    syncChrome();
    if (isNew) {
      Audio.sfx('reward');
      UI.toast('Selamat datang, ' + valid + '! Petualanganmu dimulai.', 'success');
    } else {
      UI.toast('Nickname diperbarui menjadi ' + valid + '.', 'success');
    }
    var ctx = App.nicknameContext;
    App.nicknameContext = null;
    if (ctx && typeof ctx.onSaved === 'function') ctx.onSaved();
  }

  function bindNickname() {
    els.nicknameForm.addEventListener('submit', handleNicknameSubmit);
    els.nicknameInput.addEventListener('input', function () {
      if (!els.nicknameError.hidden) showNicknameError('');
    });
    els.nicknameCancel.addEventListener('click', function () {
      if (!Storage.getState().player) return;
      UI.Modal.close(els.nicknameModal, 'cancel');
    });
  }

  /* ------------------------------------------------------------------
     HALAMAN MATERI
     ------------------------------------------------------------------ */
  function materialRead(id) {
    return Storage.getState().progress.materialsRead.indexOf(id) !== -1;
  }

  function renderLearn(selectedId) {
    if (!els.learnContent) return;
    var materials = Data.MATERIALS;
    var selected = Data.getMaterial(selectedId || App.selectedMaterialId) || materials[0];
    App.selectedMaterialId = selected.id;
    var readCount = Storage.getState().progress.materialsRead.length;
    var st = Storage.getState();

    els.learnContent.innerHTML = '';
    var wrap = UI.el('div', { className: 'learn' });

    // Header
    var head = UI.el('header', { className: 'page-head' });
    head.appendChild(UI.el('span', { className: 'eyebrow' }, [
      UI.icon('assets/icons/learn.svg', '', 'inline-icon'), document.createTextNode('Materi Belajar')
    ]));
    head.appendChild(UI.el('h1', { className: 'section-title', id: 'learn-title', text: 'Kenali Lingkunganmu' }));
    head.appendChild(UI.el('p', {
      className: 'section-lead',
      text: 'Lima bab singkat berisi konsep penting yang akan kamu pakai di setiap misi dan kuis evaluasi.'
    }));
    var headProgress = UI.el('div', { className: 'learn-progress' }, [
      UI.el('span', { className: 'learn-progress-label' }, [
        UI.icon('assets/icons/check-circle.svg', '', 'inline-icon'),
        document.createTextNode(readCount + ' dari ' + materials.length + ' materi sudah dibaca')
      ]),
      UI.el('div', { className: 'meter-track meter-track--green' }, [
        UI.el('span', { className: 'meter-fill', style: 'width:' + Math.round(readCount / materials.length * 100) + '%' })
      ])
    ]);
    head.appendChild(headProgress);
    wrap.appendChild(head);

    var layout = UI.el('div', { className: 'learn-layout' });

    // Navigasi bab
    var nav = UI.el('aside', { className: 'learn-nav panel', attrs: { 'aria-label': 'Daftar materi' } });
    nav.appendChild(UI.el('h2', { className: 'learn-nav-title', text: 'Daftar Materi' }));
    var navList = UI.el('div', { className: 'learn-nav-list' });
    materials.forEach(function (m) {
      var isActive = m.id === selected.id;
      var isRead = materialRead(m.id);
      var btn = UI.el('button', {
        type: 'button',
        className: 'learn-tab' + (isActive ? ' is-active' : '') + (isRead ? ' is-read' : ''),
        dataset: { materialId: m.id },
        attrs: { 'aria-current': isActive ? 'true' : 'false' }
      }, [
        UI.el('span', { className: 'learn-tab-num', text: String(m.number) }),
        UI.el('span', { className: 'learn-tab-text' }, [
          UI.el('strong', { text: m.title }),
          UI.el('small', { text: m.subtitle })
        ]),
        UI.icon(isRead ? 'assets/icons/check-circle.svg' : 'assets/icons/arrow-right.svg', '', 'learn-tab-status')
      ]);
      btn.addEventListener('click', function () {
        App.selectedMaterialId = m.id;
        renderLearn(m.id);
        var title = els.learnContent.querySelector('.learn-article-title');
        if (title) {
          title.setAttribute('tabindex', '-1');
          try { title.focus({ preventScroll: true }); } catch (e) {}
        }
        window.scrollTo({ top: 0, behavior: UI.prefersReducedMotion() ? 'auto' : 'smooth' });
      });
      navList.appendChild(btn);
    });
    nav.appendChild(navList);
    var navFoot = UI.el('div', { className: 'learn-nav-foot' });
    var navMapBtn = UI.el('button', { type: 'button', className: 'btn btn--primary btn--full' }, [
      UI.icon('assets/icons/map.svg', '', 'btn-icon'), document.createTextNode('Ke Peta Level')
    ]);
    navMapBtn.addEventListener('click', function () { Nav.go('map'); });
    navFoot.appendChild(navMapBtn);
    nav.appendChild(navFoot);
    layout.appendChild(nav);

    // Artikel
    var article = UI.el('article', { className: 'learn-article panel' });
    var figure = UI.el('div', { className: 'learn-figure' });
    figure.appendChild(UI.el('img', { src: selected.image, alt: selected.imageAlt, className: 'learn-figure-img' }));
    figure.appendChild(UI.el('span', { className: 'learn-figure-badge' }, [
      UI.icon(selected.icon, '', 'inline-icon'),
      document.createTextNode('Bab ' + selected.number + ' · ' + selected.readTime)
    ]));
    article.appendChild(figure);

    var body = UI.el('div', { className: 'learn-article-body' });
    var titleRow = UI.el('div', { className: 'learn-title-row' });
    titleRow.appendChild(UI.el('span', { className: 'learn-subtitle', text: selected.subtitle }));
    titleRow.appendChild(UI.el('h2', { className: 'learn-article-title', text: selected.title }));
    body.appendChild(titleRow);
    body.appendChild(UI.el('p', { className: 'learn-intro', text: selected.intro }));

    var points = UI.el('div', { className: 'learn-points' });
    selected.points.forEach(function (point) {
      points.appendChild(UI.el('section', { className: 'learn-point' }, [
        UI.el('h3', { text: point.title }),
        UI.el('p', { text: point.text })
      ]));
    });
    body.appendChild(points);

    var examples = UI.el('div', { className: 'learn-examples' });
    examples.appendChild(UI.el('h3', { text: 'Contoh Penerapan' }));
    var exList = UI.el('ul', { className: 'learn-example-list' });
    selected.examples.forEach(function (ex) {
      exList.appendChild(UI.el('li', {}, [
        UI.icon('assets/icons/check-circle.svg', '', 'inline-icon'),
        document.createTextNode(ex)
      ]));
    });
    examples.appendChild(exList);
    body.appendChild(examples);

    body.appendChild(UI.el('p', { className: 'learn-tip' }, [
      UI.icon('assets/icons/info.svg', '', 'learn-tip-icon'),
      UI.el('span', {}, [UI.el('strong', { text: 'Tips: ' }), document.createTextNode(selected.tip)])
    ]));

    // Aksi bawah
    var idx = materials.indexOf(selected);
    var prev = idx > 0 ? materials[idx - 1] : null;
    var next = idx < materials.length - 1 ? materials[idx + 1] : null;
    var isRead = materialRead(selected.id);
    var actionRow = UI.el('div', { className: 'learn-actions' });

    if (prev) {
      var prevBtn = UI.el('button', { type: 'button', className: 'btn btn--ghost' }, [
        UI.icon('assets/icons/arrow-left.svg', '', 'btn-icon'), document.createTextNode('Sebelumnya')
      ]);
      prevBtn.addEventListener('click', function () { App.selectedMaterialId = prev.id; renderLearn(prev.id); });
      actionRow.appendChild(prevBtn);
    } else {
      actionRow.appendChild(UI.el('span', { className: 'learn-actions-spacer' }));
    }

    var markBtn = UI.el('button', {
      type: 'button',
      className: 'btn ' + (isRead ? 'btn--soft is-marked' : 'btn--secondary'),
      disabled: isRead ? true : null
    }, [
      UI.icon(isRead ? 'assets/icons/check-circle.svg' : 'assets/icons/check.svg', '', 'btn-icon'),
      document.createTextNode(isRead ? 'Sudah Dibaca' : 'Tandai Sudah Dibaca')
    ]);
    if (!isRead) {
      markBtn.addEventListener('click', function () {
        Storage.markMaterialRead(selected.id);
        Audio.sfx('correct');
        UI.toast('Materi "' + selected.title + '" ditandai sudah dibaca.', 'success');
        syncChrome();
        renderLearn(selected.id);
      });
    }
    actionRow.appendChild(markBtn);

    if (next) {
      var nextBtn = UI.el('button', { type: 'button', className: 'btn btn--primary' }, [
        document.createTextNode('Materi Berikutnya'), UI.icon('assets/icons/arrow-right.svg', '', 'btn-icon btn-icon--right')
      ]);
      nextBtn.addEventListener('click', function () {
        Storage.markMaterialRead(selected.id);
        Audio.sfx('select');
        App.selectedMaterialId = next.id;
        syncChrome();
        renderLearn(next.id);
      });
      actionRow.appendChild(nextBtn);
    } else {
      var quizBtn = UI.el('button', { type: 'button', className: 'btn btn--primary' }, [
        UI.icon('assets/icons/quiz.svg', '', 'btn-icon'), document.createTextNode('Lanjut ke Kuis')
      ]);
      quizBtn.addEventListener('click', function () {
        Storage.markMaterialRead(selected.id);
        syncChrome();
        Nav.go('quiz');
      });
      actionRow.appendChild(quizBtn);
    }
    body.appendChild(actionRow);

    if (st.player && readCount === materials.length) {
      body.appendChild(UI.el('p', { className: 'learn-complete-note' }, [
        UI.icon('assets/icons/medal.svg', '', 'inline-icon'),
        document.createTextNode('Semua materi sudah dibaca! Saatnya membuktikan kemampuanmu di peta level dan kuis.')
      ]));
    }

    article.appendChild(body);
    layout.appendChild(article);
    wrap.appendChild(layout);
    els.learnContent.appendChild(wrap);
  }

  /* ------------------------------------------------------------------
     HALAMAN REWARD
     ------------------------------------------------------------------ */
  function renderReward() {
    if (!els.rewardContent) return;
    var st = Storage.getState();
    var levels = Data.LEVELS;
    var completed = Storage.getCompletedCount(st);
    var totalPoints = Storage.getTotalPoints(st);
    var totalStars = Storage.getTotalStars(st);
    var allDone = completed === levels.length;
    var badgeIds = Object.keys(Data.BADGES);
    var earned = st.progress.badges.length;
    var quizBest = st.progress.quiz.bestScore;

    els.rewardContent.innerHTML = '';
    var wrap = UI.el('div', { className: 'reward' });

    // Hero
    var hero = UI.el('section', { className: 'panel reward-hero' + (allDone ? ' is-complete' : '') });
    var heroCopy = UI.el('div', { className: 'reward-hero-copy' });
    heroCopy.appendChild(UI.el('span', { className: 'eyebrow' }, [
      UI.icon('assets/icons/reward.svg', '', 'inline-icon'), document.createTextNode('Reward & Pencapaian')
    ]));
    heroCopy.appendChild(UI.el('h1', { className: 'section-title', id: 'reward-title', text: allDone ? 'Selamat, Kamu Eco Master Sejati!' : 'Koleksi Badge Eco Guardian' }));
    heroCopy.appendChild(UI.el('p', {
      className: 'section-lead',
      text: allDone
        ? 'Kelima misi sudah kamu selesaikan! Kumpulkan bintang sempurna dengan mengulang level, lalu uji pemahamanmu lewat kuis evaluasi.'
        : 'Selesaikan setiap level untuk membuka badge barunya. Badge yang sudah didapat akan tetap tersimpan meski kamu mengulang level.'
    }));
    var stats = UI.el('div', { className: 'hero-stats reward-stats' });
    [
      ['Eco Points', totalPoints + ' / 1000', 'assets/icons/star.svg', 'yellow'],
      ['Level Selesai', completed + '/5', 'assets/icons/check-circle.svg', 'green'],
      ['Bintang', totalStars + '/15', 'assets/icons/star.svg', 'gold'],
      ['Badge', earned + '/' + badgeIds.length, 'assets/icons/medal.svg', 'sky'],
      ['Nilai Kuis', quizBest !== null ? quizBest + '/100' : '—', 'assets/icons/quiz.svg', 'coral']
    ].forEach(function (item) {
      stats.appendChild(UI.el('div', { className: 'hero-stat hero-stat--' + item[3] }, [
        UI.el('img', { src: item[2], alt: '', className: 'hero-stat-icon' }),
        UI.el('span', { className: 'hero-stat-value', text: item[1] }),
        UI.el('span', { className: 'hero-stat-label', text: item[0] })
      ]));
    });
    heroCopy.appendChild(stats);
    hero.appendChild(heroCopy);
    var heroArt = UI.el('div', { className: 'reward-hero-art' });
    heroArt.appendChild(UI.el('img', {
      src: allDone ? 'assets/characters/guardian-cheer.svg' : 'assets/characters/guardian-happy.svg',
      alt: allDone ? 'Eco Guardian merayakan kemenangan' : 'Eco Guardian tersenyum',
      className: 'reward-guardian'
    }));
    if (allDone) {
      heroArt.appendChild(UI.el('img', { src: 'assets/badges/badge-eco-master.svg', alt: 'Badge Eco Master', className: 'reward-hero-badge' }));
    }
    hero.appendChild(heroArt);
    wrap.appendChild(hero);

    // Gird badge
    var badgeSection = UI.el('section', { className: 'reward-badges' });
    badgeSection.appendChild(UI.el('h2', { className: 'subsection-title', text: 'Koleksi Badge' }));
    var grid = UI.el('div', { className: 'badge-grid' });
    badgeIds.forEach(function (id) {
      var badge = Data.BADGES[id];
      var has = st.progress.badges.indexOf(id) !== -1;
      var level = Data.getLevel(badge.levelId);
      var rec = Storage.getLevelRecord(badge.levelId);
      var card = UI.el('article', { className: 'badge-card ' + (has ? 'is-earned' : 'is-locked'), dataset: { badgeId: id } });
      var imgWrap = UI.el('div', { className: 'badge-card-img-wrap' }, [
        UI.el('img', { src: badge.image, alt: has ? 'Badge ' + badge.name : 'Badge ' + badge.name + ' (terkunci)', className: 'badge-card-img' }),
        !has ? UI.el('span', { className: 'badge-lock' }, [UI.icon('assets/icons/lock.svg', '', 'badge-lock-icon')]) : null
      ]);
      card.appendChild(imgWrap);
      var info = UI.el('div', { className: 'badge-card-info' });
      info.appendChild(UI.el('span', { className: 'badge-status ' + (has ? 'badge-status--earned' : 'badge-status--locked') }, [
        UI.icon(has ? 'assets/icons/check-circle.svg' : 'assets/icons/lock.svg', '', 'inline-icon'),
        document.createTextNode(has ? 'Terbuka' : 'Terkunci')
      ]));
      info.appendChild(UI.el('h3', { className: 'badge-card-name', text: badge.name }));
      info.appendChild(UI.el('p', { className: 'badge-card-desc', text: badge.requirement }));
      if (has && rec.completed) {
        info.appendChild(UI.el('div', { className: 'badge-card-score' }, [
          UI.el('span', { className: 'badge-stars', attrs: { 'aria-label': rec.bestStars + ' dari 3 bintang' } }, (function () {
            var arr = [];
            for (var i = 0; i < 3; i++) arr.push(UI.icon(i < rec.bestStars ? 'assets/icons/star.svg' : 'assets/icons/star-empty.svg', '', 'star-icon'));
            return arr;
          })()),
          UI.el('span', { className: 'badge-score-text', text: rec.bestScore + ' poin' })
        ]));
      } else {
        info.appendChild(UI.el('p', { className: 'badge-card-hint', text: level ? ('Level ' + level.order + ' · ' + level.name) : '' }));
      }
      card.appendChild(info);
      grid.appendChild(card);
    });
    badgeSection.appendChild(grid);
    wrap.appendChild(badgeSection);

    // Ajakan
    var cta = UI.el('section', { className: 'panel reward-cta' });
    cta.appendChild(UI.el('div', { className: 'reward-cta-copy' }, [
      UI.el('h2', { className: 'subsection-title', text: allDone ? 'Langkah Selanjutnya' : 'Teruskan Petualanganmu' }),
      UI.el('p', {
        text: allDone
          ? 'Kerjakan kuis evaluasi untuk mengukur pemahamanmu, lalu lihat posisimu di papan peringkat lokal.'
          : 'Buka peta level untuk melanjutkan misi berikutnya, atau baca materi bila ada yang belum dipahami.'
      })
    ]));
    var ctaBtns = UI.el('div', { className: 'button-row' });
    var quizBtn = UI.el('button', { type: 'button', className: 'btn btn--primary' }, [
      UI.icon('assets/icons/quiz.svg', '', 'btn-icon'), document.createTextNode('Kerjakan Kuis')
    ]);
    quizBtn.addEventListener('click', function () { Nav.go('quiz'); });
    var mapBtn = UI.el('button', { type: 'button', className: 'btn btn--secondary' }, [
      UI.icon('assets/icons/map.svg', '', 'btn-icon'), document.createTextNode(allDone ? 'Ulangi Level' : 'Ke Peta Level')
    ]);
    mapBtn.addEventListener('click', function () { Nav.go('map'); });
    var boardBtn = UI.el('button', { type: 'button', className: 'btn btn--ghost' }, [
      UI.icon('assets/icons/leaderboard.svg', '', 'btn-icon'), document.createTextNode('Lihat Peringkat')
    ]);
    boardBtn.addEventListener('click', function () { Nav.go('leaderboard'); });
    ctaBtns.appendChild(quizBtn);
    ctaBtns.appendChild(mapBtn);
    ctaBtns.appendChild(boardBtn);
    cta.appendChild(ctaBtns);
    wrap.appendChild(cta);

    els.rewardContent.appendChild(wrap);
  }

  /* ------------------------------------------------------------------
     HALAMAN PAPAN PERINGKAT
     ------------------------------------------------------------------ */
  function renderLeaderboard() {
    if (!els.leaderboardContent) return;
    var st = Storage.getState();
    var player = st.player;
    var entries = EQ.Leaderboard.readEntries();
    if (player && !entries.some(function (e) { return e.playerId === player.id; })) {
      entries = EQ.Leaderboard.syncFromState(st);
    }
    var top = entries.slice(0, EQ.Leaderboard.MAX_DISPLAY);

    els.leaderboardContent.innerHTML = '';
    var wrap = UI.el('div', { className: 'leaderboard' });

    var head = UI.el('header', { className: 'page-head' });
    head.appendChild(UI.el('span', { className: 'eyebrow' }, [
      UI.icon('assets/icons/leaderboard.svg', '', 'inline-icon'), document.createTextNode('Papan Peringkat')
    ]));
    head.appendChild(UI.el('h1', { className: 'section-title', id: 'leaderboard-title', text: 'Peringkat Eco Guardian' }));
    head.appendChild(UI.el('p', {
      className: 'section-lead',
      text: 'Peringkat diurutkan berdasarkan total Eco Points (jumlah skor terbaik tiap level), lalu jumlah level yang diselesaikan.'
    }));
    wrap.appendChild(head);

    wrap.appendChild(UI.el('div', { className: 'notice notice--info demo-banner' }, [
      UI.el('img', { src: 'assets/icons/info.svg', alt: '', className: 'notice-icon' }),
      UI.el('div', {}, [
        UI.el('strong', { text: 'Leaderboard lokal (versi demo)' }),
        UI.el('p', { text: 'Data peringkat hanya tersimpan di browser dan perangkat ini melalui localStorage. Papan ini bukan peringkat global dan tidak terhubung ke server.' })
      ])
    ]));

    var panel = UI.el('section', { className: 'panel leaderboard-panel' });
    if (!top.length) {
      var empty = UI.el('div', { className: 'empty-state' });
      empty.appendChild(UI.el('img', { src: 'assets/characters/mascot-thinking.svg', alt: 'Rubi si rubah', className: 'empty-mascot' }));
      empty.appendChild(UI.el('h2', { text: 'Belum ada skor tercatat' }));
      empty.appendChild(UI.el('p', { text: 'Selesaikan setidaknya satu level agar namamu muncul di papan peringkat lokal ini.' }));
      var startBtn = UI.el('button', { type: 'button', className: 'btn btn--primary' }, [
        UI.icon('assets/icons/play.svg', '', 'btn-icon'), document.createTextNode('Mulai Bermain')
      ]);
      startBtn.addEventListener('click', function () { Nav.go('map'); });
      empty.appendChild(startBtn);
      panel.appendChild(empty);
    } else {
      var tableWrap = UI.el('div', { className: 'table-wrap' });
      var table = UI.el('table', { className: 'data-table leader-table' });
      table.appendChild(UI.el('caption', { className: 'sr-only', text: 'Sepuluh peringkat teratas berdasarkan Eco Points' }));
      var thead = UI.el('thead');
      var hr = UI.el('tr');
      ['Peringkat', 'Pemain', 'Level Selesai', 'Badge', 'Eco Points', 'Tanggal'].forEach(function (label) {
        hr.appendChild(UI.el('th', { attrs: { scope: 'col' }, text: label }));
      });
      thead.appendChild(hr);
      table.appendChild(thead);
      var tbody = UI.el('tbody');
      top.forEach(function (entry, i) {
        var isMe = !!(player && entry.playerId === player.id);
        var rank = i + 1;
        var tr = UI.el('tr', { className: (isMe ? 'is-me ' : '') + (rank <= 3 ? 'is-podium is-podium--' + rank : ''), dataset: { playerId: entry.playerId } });
        var rankTd = UI.el('td', { dataset: { label: 'Peringkat' } });
        var rankInner = UI.el('span', { className: 'rank-badge rank-badge--' + (rank <= 3 ? rank : 'plain') }, [
          rank <= 3 ? UI.icon('assets/icons/medal.svg', '', 'rank-medal') : null,
          UI.el('span', { text: String(rank) })
        ]);
        rankTd.appendChild(rankInner);
        tr.appendChild(rankTd);

        var nameTd = UI.el('td', { dataset: { label: 'Pemain' } });
        nameTd.appendChild(UI.el('span', { className: 'leader-name' }, [
          UI.el('strong', { text: entry.name }),
          isMe ? UI.el('span', { className: 'you-tag', text: 'Kamu' }) : null
        ]));
        tr.appendChild(nameTd);

        tr.appendChild(UI.el('td', { dataset: { label: 'Level Selesai' }, text: entry.levelsCompleted + '/5' }));
        tr.appendChild(UI.el('td', { dataset: { label: 'Badge' }, text: entry.badges + '/5' }));
        tr.appendChild(UI.el('td', { dataset: { label: 'Eco Points' }, className: 'leader-score' }, [
          UI.icon('assets/icons/star.svg', '', 'inline-icon'), document.createTextNode(String(entry.totalScore))
        ]));
        tr.appendChild(UI.el('td', { dataset: { label: 'Tanggal' }, text: UI.formatDate(entry.date) }));
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      tableWrap.appendChild(table);
      panel.appendChild(tableWrap);

      var foot = UI.el('div', { className: 'leaderboard-foot' });
      if (player) {
        var rank = EQ.Leaderboard.getRank(player.id);
        foot.appendChild(UI.el('p', {
          className: 'leaderboard-myrank',
          text: rank ? 'Posisimu saat ini: peringkat ' + rank + ' dari ' + entries.length + ' pemain lokal.' : 'Mainkan satu level untuk masuk ke papan peringkat.'
        }));
      }
      var footBtns = UI.el('div', { className: 'button-row' });
      var playBtn = UI.el('button', { type: 'button', className: 'btn btn--primary btn--sm' }, [
        UI.icon('assets/icons/play.svg', '', 'btn-icon'), document.createTextNode('Ke Peta Level')
      ]);
      playBtn.addEventListener('click', function () { Nav.go('map'); });
      footBtns.appendChild(playBtn);
      foot.appendChild(footBtns);
      panel.appendChild(foot);
    }
    wrap.appendChild(panel);

    wrap.appendChild(UI.el('p', { className: 'leaderboard-note' }, [
      UI.icon('assets/icons/settings.svg', '', 'inline-icon'),
      document.createTextNode('Ingin mencoba lagi dari awal? Reset progres di halaman Profil akan menghapus entri peringkatmu di perangkat ini. Integrasi backend seperti Firebase atau Supabase dapat ditambahkan kemudian melalui modul js/leaderboard.js.')
    ]));

    els.leaderboardContent.appendChild(wrap);
  }

  /* ------------------------------------------------------------------
     HALAMAN PROFIL
     ------------------------------------------------------------------ */
  function switchButton(action, on, labelOn, labelOff, iconOn, iconOff) {
    var btn = UI.el('button', {
      type: 'button', className: 'switch' + (on ? ' is-on' : ''),
      attrs: { role: 'switch', 'aria-checked': on ? 'true' : 'false', 'aria-label': labelOn + ' / ' + labelOff, 'data-profile-switch': action }
    }, [
      UI.el('img', { src: on ? iconOn : iconOff, alt: '', className: 'switch-icon' }),
      UI.el('span', { className: 'switch-text', text: on ? 'Nyala' : 'Mati' }),
      UI.el('span', { className: 'switch-track', attrs: { 'aria-hidden': 'true' } }, [UI.el('span', { className: 'switch-thumb' })])
    ]);
    return btn;
  }

  function renderProfile() {
    if (!els.profileContent) return;
    var st = Storage.getState();
    var player = st.player;
    var s = st.settings;
    var totalPoints = Storage.getTotalPoints(st);
    var completed = Storage.getCompletedCount(st);
    var totalStars = Storage.getTotalStars(st);
    var quiz = st.progress.quiz;

    els.profileContent.innerHTML = '';
    var wrap = UI.el('div', { className: 'profile' });

    var head = UI.el('header', { className: 'page-head' });
    head.appendChild(UI.el('span', { className: 'eyebrow' }, [
      UI.icon('assets/icons/profile.svg', '', 'inline-icon'), document.createTextNode('Profil & Pengaturan')
    ]));
    head.appendChild(UI.el('h1', { className: 'section-title', id: 'profile-title', text: 'Profil Eco Guardian' }));
    head.appendChild(UI.el('p', {
      className: 'section-lead',
      text: 'Kelola nickname, lihat ringkasan pencapaian, atur suara, atau reset progres belajarmu.'
    }));
    wrap.appendChild(head);

    var columns = UI.el('div', { className: 'profile-layout' });

    // Kartu pemain
    var card = UI.el('section', { className: 'panel profile-card' });
    if (player) {
      var top = UI.el('div', { className: 'profile-card-top' });
      top.appendChild(UI.el('img', { src: 'assets/characters/guardian-happy.svg', alt: 'Avatar Eco Guardian', className: 'profile-avatar' }));
      var idBox = UI.el('div', { className: 'profile-id' });
      idBox.appendChild(UI.el('span', { className: 'eyebrow', text: 'Eco Guardian' }));
      idBox.appendChild(UI.el('h2', { className: 'profile-name', text: player.nickname }));
      idBox.appendChild(UI.el('p', { className: 'profile-since', text: 'Bergabung ' + UI.formatDate(player.createdAt) }));
      top.appendChild(idBox);
      card.appendChild(top);

      var renameBtn = UI.el('button', { type: 'button', className: 'btn btn--secondary btn--sm' }, [
        UI.icon('assets/icons/profile.svg', '', 'btn-icon'), document.createTextNode('Ubah Nickname')
      ]);
      renameBtn.addEventListener('click', function () {
        App.openNicknameModal({ onSaved: function () { syncChrome(); renderProfile(); } });
      });
      card.appendChild(renameBtn);

      card.appendChild(UI.el('div', { className: 'profile-stats' }));
      var pStats = card.querySelector('.profile-stats');
      [
        ['Eco Points', totalPoints + ' / 1000', 'star'],
        ['Level Selesai', completed + '/5', 'check-circle'],
        ['Bintang', totalStars + '/15', 'star'],
        ['Badge', st.progress.badges.length + '/5', 'medal'],
        ['Materi Dibaca', st.progress.materialsRead.length + '/5', 'learn'],
        ['Nilai Kuis Terbaik', quiz.bestScore !== null ? quiz.bestScore + '/100' : '—', 'quiz']
      ].forEach(function (item) {
        pStats.appendChild(UI.el('div', { className: 'profile-stat' }, [
          UI.icon('assets/icons/' + item[2] + '.svg', '', 'profile-stat-icon'),
          UI.el('strong', { text: item[1] }),
          UI.el('span', { text: item[0] })
        ]));
      });
      card.appendChild(UI.el('p', {
        className: 'profile-privacy',
        text: 'Semua data (nickname, progres, nilai kuis, pengaturan) tersimpan di localStorage browser ini. Tidak ada data yang dikirim ke server.'
      }));
    } else {
      card.appendChild(UI.el('img', { src: 'assets/characters/guardian-thinking.svg', alt: 'Eco Guardian', className: 'profile-avatar profile-avatar--empty' }));
      card.appendChild(UI.el('h2', { className: 'profile-name', text: 'Belum ada nickname' }));
      card.appendChild(UI.el('p', { className: 'profile-since', text: 'Isi nickname agar progres dan namamu dapat tersimpan di perangkat ini.' }));
      var setNameBtn = UI.el('button', { type: 'button', className: 'btn btn--primary' }, [
        UI.icon('assets/icons/profile.svg', '', 'btn-icon'), document.createTextNode('Isi Nickname')
      ]);
      setNameBtn.addEventListener('click', function () {
        App.openNicknameModal({ onSaved: function () { syncChrome(); renderProfile(); } });
      });
      card.appendChild(setNameBtn);
    }
    columns.appendChild(card);

    // Pengaturan
    var settingsCol = UI.el('div', { className: 'profile-settings-col' });
    var settingsPanel = UI.el('section', { className: 'panel settings-panel' });
    settingsPanel.appendChild(UI.el('h2', { className: 'subsection-title', text: 'Pengaturan Suara' }));
    settingsPanel.appendChild(UI.el('p', {
      className: 'settings-lead',
      text: 'Musik latar dan efek suara dibuat dengan Web Audio API sehingga tidak memerlukan file audio eksternal. Audio baru aktif setelah interaksi pertamamu.'
    }));
    var rows = UI.el('div', { className: 'settings-rows' });

    var musicRow = UI.el('div', { className: 'settings-row' });
    musicRow.appendChild(UI.el('div', { className: 'settings-row-text' }, [
      UI.el('strong', { text: 'Musik Latar' }),
      UI.el('span', { text: 'Alunan musik lembut saat bermain dan menjelajah.' })
    ]));
    var musicSwitch = switchButton('music', s.musicOn, 'Musik latar', 'Matikan musik', 'assets/icons/music-on.svg', 'assets/icons/music-off.svg');
    musicSwitch.addEventListener('click', function () { Audio.toggleMusic(); });
    musicRow.appendChild(musicSwitch);
    rows.appendChild(musicRow);

    var sfxRow = UI.el('div', { className: 'settings-row' });
    sfxRow.appendChild(UI.el('div', { className: 'settings-row-text' }, [
      UI.el('strong', { text: 'Efek Suara' }),
      UI.el('span', { text: 'Bunyi klik, jawaban benar/salah, level selesai, dan reward.' })
    ]));
    var sfxSwitch = switchButton('sfx', s.sfxOn, 'Efek suara', 'Matikan efek suara', 'assets/icons/sound-on.svg', 'assets/icons/sound-off.svg');
    sfxSwitch.addEventListener('click', function () { Audio.toggleSfx(); });
    sfxRow.appendChild(sfxSwitch);
    rows.appendChild(sfxRow);

    settingsPanel.appendChild(rows);
    settingsCol.appendChild(settingsPanel);

    // Zona reset
    var dangerPanel = UI.el('section', { className: 'panel danger-panel' });
    dangerPanel.appendChild(UI.el('h2', { className: 'subsection-title', text: 'Reset Progres' }));
    dangerPanel.appendChild(UI.el('p', {
      className: 'settings-lead',
      text: 'Menghapus semua progres level, badge, materi dibaca, nilai kuis, dan entri papan peringkatmu di perangkat ini. Nickname dan pengaturan suara tetap disimpan.'
    }));
    var resetBtn = UI.el('button', { type: 'button', className: 'btn btn--danger', disabled: (completed === 0 && st.progress.badges.length === 0 && quiz.attempts === 0 && st.progress.materialsRead.length === 0) ? true : null }, [
      UI.icon('assets/icons/reset.svg', '', 'btn-icon'), document.createTextNode('Reset Progres')
    ]);
    resetBtn.addEventListener('click', function () {
      UI.confirm({
        title: 'Reset seluruh progres?',
        message: 'Semua skor level, bintang, badge, catatan materi dibaca, nilai kuis, dan entri peringkat lokalmu akan dihapus. Tindakan ini tidak dapat dibatalkan.',
        confirmLabel: 'Ya, reset progres',
        cancelLabel: 'Batal',
        danger: true,
        onConfirm: function () {
          Storage.resetProgress();
          App.selectedMaterialId = null;
          syncChrome();
          Audio.sfx('wrong');
          UI.toast('Progres berhasil direset. Mulai petualangan baru, yuk!', 'info');
          renderProfile();
        }
      });
    });
    dangerPanel.appendChild(resetBtn);
    if (player) settingsCol.appendChild(dangerPanel);

    columns.appendChild(settingsCol);
    wrap.appendChild(columns);

    els.profileContent.appendChild(wrap);
  }

  /* ------------------------------------------------------------------
     AUDIO CALLBACK & BINDINGS
     ------------------------------------------------------------------ */
  function handleAudioChange(patch) {
    Storage.updateSettings(patch);
    syncChrome();
    if (Nav.current() === 'profile') renderProfile();
  }

  function bindGlobal() {
    // Toggle efek suara dari tombol header (musik ditangani audio.js)
    document.addEventListener('click', function (event) {
      var btn = event.target && event.target.closest ? event.target.closest('[data-action="toggle-sfx"]') : null;
      if (!btn) return;
      Audio.toggleSfx();
    });

    // Cover
    els.coverStartBtn.addEventListener('click', function () {
      var st = Storage.getState();
      if (!st.player) {
        App.openNicknameModal({ onSaved: function () { Nav.go('guide'); } });
      } else if (Storage.getCompletedCount(st) === 0) {
        Nav.go('map');
      } else {
        Nav.go('map');
      }
    });
    els.coverMapBtn.addEventListener('click', function () { Nav.go('map'); });
    els.coverLearnBtn.addEventListener('click', function () { Nav.go('learn'); });

    // Petunjuk
    els.guideCta.addEventListener('click', function () {
      var st = Storage.getState();
      if (!st.player) {
        App.openNicknameModal({ onSaved: function () { App.selectedMaterialId = null; Nav.go('learn'); } });
      } else if (st.progress.materialsRead.length === 0) {
        App.selectedMaterialId = null;
        Nav.go('learn');
      } else {
        Nav.go('map');
      }
    });
    els.guideLearnBtn.addEventListener('click', function () {
      App.selectedMaterialId = null;
      Nav.go('learn');
    });

    // Pintasan papan ketik: Esc pada modal ditangani UI.initModals
    document.addEventListener('eq:screen', function (event) {
      var route = event.detail.route;
      if (route === 'home' || route === 'guide') syncChrome();
    });
  }

  function registerRoutes() {
    Nav.register('home', function () { syncChrome(); });
    Nav.register('guide', function () { syncChrome(); });
    Nav.register('learn', function () { renderLearn(App.selectedMaterialId); });
    Nav.register('map', function () { EQ.Game.renderMap(); });
    Nav.register('reward', function () { renderReward(); });
    Nav.register('leaderboard', function () { renderLeaderboard(); });
    Nav.register('quiz', function () { EQ.Quiz.render(); });
    Nav.register('profile', function () { renderProfile(); });
  }

  App.renderLearn = renderLearn;
  App.renderReward = renderReward;
  App.renderLeaderboard = renderLeaderboard;
  App.renderProfile = renderProfile;
  App.syncChrome = syncChrome;

  function init() {
    cacheElements();
    Storage.init();
    UI.initModals();
    Audio.init(Storage.getState().settings, handleAudioChange);
    EQ.Quiz.init();
    EQ.Game.init();
    bindNickname();
    bindGlobal();
    registerRoutes();
    syncChrome();
    Nav.init();
  }

  EQ.App = App;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window.EcoQuest = window.EcoQuest || {});
