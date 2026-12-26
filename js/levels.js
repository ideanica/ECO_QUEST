/* ============================================================
   ECO QUEST – levels.js
   Visual scene per level dan mesin interaksi challenge:
   - classify : drag & drop / tap objek lalu tap tempat sampah
   - choice   : pilih kartu jawaban
   - spot     : pilih lokasi tanam pada papan hutan
   ============================================================ */
(function (EQ) {
  'use strict';

  var UI = EQ.UI;
  var Data = EQ.Data;

  /* ------------------------------------------------------------------
     SCENE VISUALS
     ------------------------------------------------------------------ */
  var SceneRenderer = {
    render: function (container, level) {
      container.innerHTML = '';
      container.className = 'game-scene game-scene--' + level.scene;
      var fragment;

      if (level.scene === 'town') {
        fragment = document.createDocumentFragment();
        fragment.appendChild(UI.el('img', { className: 'scene-bg', src: 'assets/backgrounds/bg-town.svg', alt: '' }));
        fragment.appendChild(UI.el('div', { className: 'scene-overlay scene-overlay--top' }, [
          UI.el('span', { className: 'scene-chip' }, [UI.icon('assets/icons/leaf.svg', '', 'chip-icon'), document.createTextNode('Misi Kebersihan')])
        ]));
        fragment.appendChild(UI.el('div', { className: 'scene-mascot' }, [
          UI.el('img', { src: 'assets/characters/mascot-happy.svg', alt: 'Rubi si rubah pemandu', className: 'scene-mascot-img' }),
          UI.el('p', { className: 'scene-bubble', text: level.mascotLine })
        ]));
        fragment.appendChild(UI.el('div', { className: 'scene-meter scene-meter--town' }, [
          UI.el('div', { className: 'scene-meter-head' }, [
            UI.el('strong', { text: 'Sampah terpilah' }),
            UI.el('span', { className: 'scene-meter-value', dataset: { meter: 'value' }, text: '0/12' })
          ]),
          UI.el('div', { className: 'meter-track' }, [
            UI.el('span', { className: 'meter-fill', dataset: { meter: 'fill' }, style: 'width:0%' })
          ])
        ]));
        container.appendChild(fragment);
      } else if (level.scene === 'river') {
        fragment = document.createDocumentFragment();
        fragment.appendChild(UI.el('img', { className: 'scene-bg', src: 'assets/backgrounds/bg-river.svg', alt: '' }));
        var float = UI.el('div', { className: 'river-floats', attrs: { 'aria-hidden': 'true' } });
        var floatAssets = [
          ['assets/objects/obj-bottle.svg', 'float-1'],
          ['assets/objects/obj-bag.svg', 'float-2'],
          ['assets/objects/obj-can.svg', 'float-3'],
          ['assets/objects/obj-tire.svg', 'float-4'],
          ['assets/objects/obj-drum.svg', 'float-5'],
          ['assets/objects/obj-bottle.svg', 'float-6']
        ];
        floatAssets.forEach(function (pair) {
          float.appendChild(UI.el('img', { src: pair[0], alt: '', className: 'floating-trash ' + pair[1] }));
        });
        fragment.appendChild(float);
        fragment.appendChild(UI.el('img', { className: 'scene-fish', src: 'assets/objects/obj-fish.svg', alt: '' }));
        fragment.appendChild(UI.el('div', { className: 'scene-meter scene-meter--river' }, [
          UI.el('div', { className: 'scene-meter-head' }, [
            UI.el('strong', { text: 'Kebersihan sungai' }),
            UI.el('span', { className: 'scene-meter-value', dataset: { meter: 'value' }, text: '0%' })
          ]),
          UI.el('div', { className: 'meter-track meter-track--blue' }, [
            UI.el('span', { className: 'meter-fill', dataset: { meter: 'fill' }, style: 'width:0%' })
          ])
        ]));
        container.appendChild(fragment);
      } else if (level.scene === 'forest') {
        fragment = document.createDocumentFragment();
        fragment.appendChild(UI.el('img', { className: 'scene-bg', src: 'assets/backgrounds/bg-forest.svg', alt: '' }));
        fragment.appendChild(UI.el('div', { className: 'forest-glow', attrs: { 'aria-hidden': 'true' } }));
        var grove = UI.el('div', { className: 'forest-grove', attrs: { 'aria-hidden': 'true' } });
        for (var i = 0; i < 4; i++) {
          grove.appendChild(UI.el('div', { className: 'tree-slot tree-slot--' + (i + 1) }, [
            UI.el('img', { src: 'assets/objects/obj-tree.svg', alt: '' })
          ]));
        }
        fragment.appendChild(grove);
        fragment.appendChild(UI.el('div', { className: 'scene-meter scene-meter--forest' }, [
          UI.el('div', { className: 'scene-meter-head' }, [
            UI.el('strong', { text: 'Pohon tertanam' }),
            UI.el('span', { className: 'scene-meter-value', dataset: { meter: 'value' }, text: '0/4' })
          ]),
          UI.el('div', { className: 'meter-track meter-track--green' }, [
            UI.el('span', { className: 'meter-fill', dataset: { meter: 'fill' }, style: 'width:0%' })
          ])
        ]));
        container.appendChild(fragment);
      } else if (level.scene === 'house') {
        fragment = document.createDocumentFragment();
        fragment.appendChild(UI.el('img', { className: 'scene-bg', src: 'assets/backgrounds/bg-house.svg', alt: '' }));
        fragment.appendChild(UI.el('div', { className: 'energy-badge' }, [
          UI.icon('assets/icons/energy.svg', '', 'energy-badge-icon'),
          UI.el('div', {}, [
            UI.el('strong', { text: 'Rumah Hemat Energi' }),
            UI.el('span', { text: 'Setiap tindakan bijak mengurangi pemborosan.' })
          ])
        ]));
        fragment.appendChild(UI.el('div', { className: 'scene-meter scene-meter--house' }, [
          UI.el('div', { className: 'scene-meter-head' }, [
            UI.el('strong', { text: 'Tindakan hemat' }),
            UI.el('span', { className: 'scene-meter-value', dataset: { meter: 'value' }, text: '0%' })
          ]),
          UI.el('div', { className: 'meter-track meter-track--yellow' }, [
            UI.el('span', { className: 'meter-fill', dataset: { meter: 'fill' }, style: 'width:0%' })
          ])
        ]));
        container.appendChild(fragment);
      } else {
        // master
        fragment = document.createDocumentFragment();
        fragment.appendChild(UI.el('img', { className: 'scene-bg', src: 'assets/backgrounds/bg-hills.svg', alt: '' }));
        fragment.appendChild(UI.el('div', { className: 'master-crest' }, [
          UI.el('img', { src: 'assets/characters/mascot-cheer.svg', alt: 'Rubi si rubah memberi semangat', className: 'master-mascot' }),
          UI.el('img', { src: 'assets/badges/badge-eco-master.svg', alt: '', className: 'master-badge' })
        ]));
        fragment.appendChild(UI.el('div', { className: 'scene-meter scene-meter--master' }, [
          UI.el('div', { className: 'scene-meter-head' }, [
            UI.el('strong', { text: 'Tantangan akhir' }),
            UI.el('span', { className: 'scene-meter-value', dataset: { meter: 'value' }, text: '0%' })
          ]),
          UI.el('div', { className: 'meter-track meter-track--gold' }, [
            UI.el('span', { className: 'meter-fill', dataset: { meter: 'fill' }, style: 'width:0%' })
          ])
        ]));
        container.appendChild(fragment);
      }
    },

    update: function (container, level, info) {
      var correct = info.correctCount || 0;
      var total = info.total || 1;
      var pct = Math.max(0, Math.min(100, Math.round(correct / total * 100)));
      var valueEl = container.querySelector('[data-meter="value"]');
      var fillEl = container.querySelector('[data-meter="fill"]');

      if (level.scene === 'town') {
        if (valueEl) valueEl.textContent = correct + '/' + total;
        if (fillEl) fillEl.style.width = pct + '%';
        var bubble = container.querySelector('.scene-bubble');
        var mascot = container.querySelector('.scene-mascot-img');
        if (bubble && info.completed) {
          bubble.textContent = 'Luar biasa! Green Valley kembali bersih berkat ketelitianmu!';
          if (mascot) mascot.src = 'assets/characters/mascot-cheer.svg';
        } else if (bubble && info.lastCorrect === false) {
          bubble.textContent = 'Tidak apa-apa, pelajari jenisnya lalu lanjutkan misi!';
          if (mascot) mascot.src = 'assets/characters/mascot-thinking.svg';
        } else if (bubble && info.lastCorrect === true) {
          bubble.textContent = level.mascotLine;
          if (mascot) mascot.src = 'assets/characters/mascot-happy.svg';
        }
      } else if (level.scene === 'river') {
        var floats = UI.qsa('.floating-trash', container);
        var removed = Math.floor(pct / 100 * floats.length + 1e-6);
        floats.forEach(function (node, idx) {
          node.classList.toggle('is-removed', idx < removed);
        });
        if (valueEl) valueEl.textContent = pct + '% bersih';
        if (fillEl) fillEl.style.width = pct + '%';
        container.classList.toggle('is-clean', !!info.completed);
      } else if (level.scene === 'forest') {
        var planted = typeof info.planted === 'number' ? info.planted : 0;
        var slots = UI.qsa('.tree-slot', container);
        slots.forEach(function (slot, idx) { slot.classList.toggle('is-grown', idx < planted); });
        if (valueEl) valueEl.textContent = planted + '/4';
        if (fillEl) fillEl.style.width = Math.round(planted / 4 * 100) + '%';
        container.classList.toggle('is-lush', !!info.completed);
      } else if (level.scene === 'house') {
        if (valueEl) valueEl.textContent = pct + '% hemat';
        if (fillEl) fillEl.style.width = pct + '%';
        container.classList.toggle('is-clean', !!info.completed);
      } else {
        if (valueEl) valueEl.textContent = pct + '%';
        if (fillEl) fillEl.style.width = pct + '%';
        container.classList.toggle('is-mastered', !!info.completed);
      }
    }
  };

  /* ------------------------------------------------------------------
     CHALLENGE RUNTIME
     ------------------------------------------------------------------ */
  var LevelRuntime = {
    mount: function (container, level, step, context) {
      container.innerHTML = '';
      if (step.type === 'classify') return mountClassify(container, level, step, context);
      if (step.type === 'spot') return mountSpot(container, level, step, context);
      return mountChoice(container, level, step, context);
    }
  };

  function tagFor(level, step) {
    if (step.type === 'classify') return 'Pilah Sampah';
    if (step.type === 'spot') return 'Lokasi Tanam';
    if (level.id === 'level-3') return 'Perawatan Tanaman';
    if (level.id === 'level-5') return 'Tantangan Akhir';
    if (level.id === 'level-4') return 'Hemat Energi & Air';
    return 'Keputusan';
  }

  function buildHead(level, step) {
    return UI.el('div', { className: 'challenge-head' }, [
      UI.el('span', { className: 'challenge-tag' }, [
        UI.icon('assets/icons/target.svg', '', 'challenge-tag-icon'),
        document.createTextNode(tagFor(level, step))
      ]),
      UI.el('h2', { className: 'challenge-prompt', id: 'challenge-prompt', text: step.prompt || 'Ke mana sampah ini harus dibuang?' })
    ]);
  }

  function mountClassify(container, level, step, context) {
    var item = Data.getTrashItem(step.itemId);
    var locked = false;
    var submitting = false;
    var selected = false;

    var root = UI.el('div', { className: 'challenge challenge--classify', attrs: { role: 'group', 'aria-labelledby': 'challenge-prompt' } });
    root.appendChild(buildHead(level, step));

    var itemBtn = UI.el('button', {
      type: 'button', className: 'trash-item', draggable: 'true',
      attrs: { 'aria-pressed': 'false', 'aria-describedby': 'classify-hint' }
    }, [
      UI.el('span', { className: 'trash-item-glow', attrs: { 'aria-hidden': 'true' } }),
      UI.el('img', { className: 'trash-item-img', src: item.image, alt: '' }),
      UI.el('span', { className: 'trash-item-name', text: item.name }),
      UI.el('span', { className: 'trash-item-hint' }, [
        UI.icon('assets/icons/tap.svg', '', 'inline-icon'),
        document.createTextNode('Seret atau ketuk untuk memilih')
      ])
    ]);

    var hint = UI.el('p', { className: 'classify-hint', id: 'classify-hint', text: 'Seret objek ke tempat sampah, atau ketuk objek lalu ketuk tempat sampah yang sesuai.' });

    var area = UI.el('div', { className: 'classify-area' }, [itemBtn, hint]);
    root.appendChild(area);

    var binsWrap = UI.el('div', { className: 'bins', attrs: { role: 'group', 'aria-label': 'Pilih tempat sampah' } });
    var binButtons = {};
    ['organik', 'anorganik', 'b3'].forEach(function (catId) {
      var cat = Data.CATEGORIES[catId];
      var btn = UI.el('button', {
        type: 'button', className: 'bin bin--' + catId, dataset: { category: catId },
        attrs: { 'aria-label': 'Buang ke tempat sampah ' + cat.label + ' – ' + cat.short }
      }, [
        UI.el('img', { className: 'bin-img', src: cat.binIcon, alt: '' }),
        UI.el('span', { className: 'bin-label', text: cat.label }),
        UI.el('span', { className: 'bin-sub', text: cat.short })
      ]);
      binButtons[catId] = btn;
      binsWrap.appendChild(btn);
    });
    root.appendChild(binsWrap);
    container.appendChild(root);

    function selectItem(force) {
      if (locked) return;
      selected = typeof force === 'boolean' ? force : !selected;
      itemBtn.classList.toggle('is-selected', selected);
      itemBtn.setAttribute('aria-pressed', selected ? 'true' : 'false');
    }

    function answer(categoryId) {
      if (locked || submitting) return;
      submitting = true;
      selectItem(true);
      context.onAnswer(categoryId);
      submitting = false;
    }

    itemBtn.addEventListener('click', function () {
      if (locked) return;
      selectItem();
      hint.textContent = 'Seret objek ke tempat sampah, atau ketuk objek lalu ketuk tempat sampah yang sesuai.';
      EQ.Audio.sfx('select');
    });
    itemBtn.addEventListener('dragstart', function (event) {
      if (locked) { event.preventDefault(); return; }
      selectItem(true);
      try {
        event.dataTransfer.setData('text/plain', item.id);
        event.dataTransfer.effectAllowed = 'move';
      } catch (e) { /* abaikan */ }
      itemBtn.classList.add('is-dragging');
      EQ.Audio.sfx('select');
    });
    itemBtn.addEventListener('dragend', function () {
      itemBtn.classList.remove('is-dragging');
      Object.keys(binButtons).forEach(function (k) { binButtons[k].classList.remove('is-dragover'); });
    });

    Object.keys(binButtons).forEach(function (catId) {
      var bin = binButtons[catId];
      bin.addEventListener('click', function () {
        if (locked) return;
        if (!selected) {
          // Alternatif ketuk: objek harus dipilih dulu agar tidak salah buang.
          hint.textContent = 'Ketuk dulu objek sampah di atas, lalu ketuk tempat sampah tujuan.';
          itemBtn.classList.remove('is-nudge');
          void itemBtn.offsetWidth;
          itemBtn.classList.add('is-nudge');
          itemBtn.focus();
          EQ.Audio.sfx('select');
          return;
        }
        answer(catId);
      });
      bin.addEventListener('dragenter', function (event) {
        if (locked) return;
        event.preventDefault();
        bin.classList.add('is-dragover');
      });
      bin.addEventListener('dragover', function (event) {
        if (locked) return;
        event.preventDefault();
        try { event.dataTransfer.dropEffect = 'move'; } catch (e) { /* abaikan */ }
        bin.classList.add('is-dragover');
      });
      bin.addEventListener('dragleave', function () { bin.classList.remove('is-dragover'); });
      bin.addEventListener('drop', function (event) {
        event.preventDefault();
        bin.classList.remove('is-dragover');
        answer(catId);
      });
    });

    return {
      lock: function (selectedId, isCorrect) {
        if (locked) return;
        locked = true;
        submitting = true;
        itemBtn.setAttribute('draggable', 'false');
        itemBtn.disabled = true;
        itemBtn.classList.remove('is-selected', 'is-dragging', 'is-nudge');
        itemBtn.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
        itemBtn.setAttribute('aria-pressed', 'false');
        Object.keys(binButtons).forEach(function (catId) {
          var bin = binButtons[catId];
          bin.disabled = true;
          bin.setAttribute('aria-disabled', 'true');
          bin.classList.remove('is-dragover');
          if (catId === selectedId) {
            bin.classList.add('is-chosen');
            bin.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
          }
          if (catId === item.category && !isCorrect) bin.classList.add('is-correct');
        });
        hint.textContent = isCorrect
          ? 'Tepat! ' + item.name + ' masuk kategori ' + Data.CATEGORIES[item.category].label + '.'
          : 'Belum tepat. ' + item.name + ' seharusnya masuk kategori ' + Data.CATEGORIES[item.category].label + '.';
      },
      destroy: function () { container.innerHTML = ''; }
    };
  }

  function mountChoice(container, level, step, context) {
    var locked = false;
    var submitting = false;
    var root = UI.el('div', { className: 'challenge challenge--choice', attrs: { role: 'group', 'aria-labelledby': 'challenge-prompt' } });
    root.appendChild(buildHead(level, step));

    if (step.visual) {
      root.appendChild(UI.el('div', { className: 'challenge-visual' }, [
        UI.el('img', { src: step.visual, alt: step.visualAlt || '', className: 'challenge-visual-img' })
      ]));
    }

    var grid = UI.el('div', { className: 'option-grid option-grid--' + step.options.length });
    var buttons = {};
    step.options.forEach(function (opt) {
      var btn = UI.el('button', {
        type: 'button', className: 'option-card', dataset: { optionId: opt.id },
        attrs: { 'aria-label': opt.label }
      }, [
        opt.icon ? UI.el('span', { className: 'option-icon-wrap' }, [UI.el('img', { src: opt.icon, alt: '', className: 'option-icon' })]) : null,
        UI.el('span', { className: 'option-label', text: opt.label })
      ]);
      buttons[opt.id] = btn;
      grid.appendChild(btn);
    });
    root.appendChild(grid);
    container.appendChild(root);

    Object.keys(buttons).forEach(function (id) {
      buttons[id].addEventListener('click', function () {
        if (locked || submitting) return;
        submitting = true;
        context.onAnswer(id);
        submitting = false;
      });
    });

    var correctId = step.options.filter(function (o) { return o.correct; })[0].id;

    return {
      lock: function (selectedId, isCorrect) {
        if (locked) return;
        locked = true;
        submitting = true;
        Object.keys(buttons).forEach(function (id) {
          var btn = buttons[id];
          btn.disabled = true;
          btn.setAttribute('aria-disabled', 'true');
          if (id === selectedId) btn.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
          if (id === correctId && !isCorrect) btn.classList.add('is-correct');
          if (id !== selectedId && id !== correctId) btn.classList.add('is-dimmed');
        });
      },
      destroy: function () { container.innerHTML = ''; }
    };
  }

  function mountSpot(container, level, step, context) {
    var locked = false;
    var submitting = false;
    var root = UI.el('div', { className: 'challenge challenge--spot', attrs: { role: 'group', 'aria-labelledby': 'challenge-prompt' } });
    root.appendChild(buildHead(level, step));

    var board = UI.el('div', { className: 'spot-board' });
    board.appendChild(UI.el('img', { className: 'spot-bg', src: 'assets/backgrounds/bg-forest-plant.svg', alt: '' }));
    var spotWrap = UI.el('div', { className: 'spot-options' });
    var buttons = {};
    step.options.forEach(function (opt) {
      var btn = UI.el('button', {
        type: 'button', className: 'spot-card spot-card--' + (opt.position || 'center'),
        dataset: { optionId: opt.id }, attrs: { 'aria-label': opt.label }
      }, [
        UI.el('span', { className: 'spot-pin' }, [
          opt.icon ? UI.el('img', { src: opt.icon, alt: '', className: 'spot-icon' }) : null
        ]),
        UI.el('span', { className: 'spot-label', text: opt.label })
      ]);
      buttons[opt.id] = btn;
      spotWrap.appendChild(btn);
    });
    board.appendChild(spotWrap);
    root.appendChild(board);
    container.appendChild(root);

    Object.keys(buttons).forEach(function (id) {
      buttons[id].addEventListener('click', function () {
        if (locked || submitting) return;
        submitting = true;
        context.onAnswer(id);
        submitting = false;
      });
    });

    var correctId = step.options.filter(function (o) { return o.correct; })[0].id;

    return {
      lock: function (selectedId, isCorrect) {
        if (locked) return;
        locked = true;
        submitting = true;
        Object.keys(buttons).forEach(function (id) {
          var btn = buttons[id];
          btn.disabled = true;
          btn.setAttribute('aria-disabled', 'true');
          if (id === selectedId) btn.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
          if (id === correctId && !isCorrect) btn.classList.add('is-correct');
          if (id !== selectedId && id !== correctId) btn.classList.add('is-dimmed');
        });
      },
      destroy: function () { container.innerHTML = ''; }
    };
  }

  EQ.SceneRenderer = SceneRenderer;
  EQ.LevelRuntime = LevelRuntime;
})(window.EcoQuest = window.EcoQuest || {});
