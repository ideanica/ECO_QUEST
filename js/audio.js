/* ============================================================
   ECO QUEST – audio.js
   Musik latar & efek suara memakai Web Audio API sehingga aman
   tanpa file audio eksternal. Tidak memutar apa pun sebelum
   interaksi pertama pengguna.
   ============================================================ */
(function (EQ) {
  'use strict';

  var Audio = {
    ctx: null,
    master: null,
    musicGain: null,
    sfxGain: null,
    prefs: { musicOn: true, sfxOn: true },
    onChange: null,
    musicTimer: null,
    musicLoopIndex: 0,
    startedOnce: false,
    available: true
  };

  var MUSIC_PATTERNS = [
    [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.00, 698.46],
    [440.00, 523.25, 659.25, 523.25, 493.88, 587.33, 739.99, 587.33],
    [523.25, 659.25, 783.99, 1046.50, 880.00, 783.99, 659.25, 587.33],
    [659.25, 587.33, 523.25, 493.88, 523.25, 392.00, 440.00, 523.25]
  ];
  var BASS_PATTERN = [130.81, 146.83, 130.81, 174.61];

  var SFX = {
    click: [{ f: 560, at: 0, d: 0.055, type: 'triangle', v: 0.10 }],
    select: [{ f: 700, at: 0, d: 0.055, type: 'sine', v: 0.10 }],
    correct: [
      { f: 523.25, at: 0, d: 0.16, type: 'triangle', v: 0.18 },
      { f: 659.25, at: 0.09, d: 0.16, type: 'triangle', v: 0.18 },
      { f: 783.99, at: 0.18, d: 0.24, type: 'triangle', v: 0.2 }
    ],
    wrong: [
      { f: 246.94, at: 0, d: 0.16, type: 'sine', v: 0.16 },
      { f: 196.00, at: 0.13, d: 0.24, type: 'sine', v: 0.15 }
    ],
    complete: [
      { f: 523.25, at: 0, d: 0.18, type: 'triangle', v: 0.18 },
      { f: 659.25, at: 0.11, d: 0.18, type: 'triangle', v: 0.18 },
      { f: 783.99, at: 0.22, d: 0.2, type: 'triangle', v: 0.2 },
      { f: 1046.50, at: 0.34, d: 0.34, type: 'triangle', v: 0.2 }
    ],
    reward: [
      { f: 659.25, at: 0, d: 0.16, type: 'sine', v: 0.18 },
      { f: 783.99, at: 0.09, d: 0.16, type: 'sine', v: 0.18 },
      { f: 987.77, at: 0.18, d: 0.18, type: 'sine', v: 0.2 },
      { f: 1318.51, at: 0.28, d: 0.24, type: 'triangle', v: 0.18 },
      { f: 1567.98, at: 0.4, d: 0.36, type: 'triangle', v: 0.18 }
    ],
    timeup: [
      { f: 392.00, at: 0, d: 0.2, type: 'sine', v: 0.16 },
      { f: 329.63, at: 0.16, d: 0.2, type: 'sine', v: 0.16 },
      { f: 261.63, at: 0.32, d: 0.32, type: 'sine', v: 0.16 }
    ]
  };

  function safe(fn) {
    try { return fn(); } catch (e) { return undefined; }
  }

  function ensureContext() {
    if (Audio.ctx) return Audio.ctx;
    if (!Audio.available) return null;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { Audio.available = false; return null; }
    safe(function () {
      Audio.ctx = new AC();
      Audio.master = Audio.ctx.createGain();
      Audio.master.gain.value = 0.85;
      Audio.master.connect(Audio.ctx.destination);
      Audio.musicGain = Audio.ctx.createGain();
      Audio.musicGain.gain.value = 0.0001;
      Audio.musicGain.connect(Audio.master);
      Audio.sfxGain = Audio.ctx.createGain();
      Audio.sfxGain.gain.value = 0.9;
      Audio.sfxGain.connect(Audio.master);
    });
    return Audio.ctx;
  }

  function resumeContext() {
    if (Audio.ctx && Audio.ctx.state === 'suspended') {
      safe(function () { Audio.ctx.resume(); });
    }
  }

  function tone(freq, when, duration, type, volume, destination) {
    if (!Audio.ctx) return;
    safe(function () {
      var ctx = Audio.ctx;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, when);
      gain.gain.setValueAtTime(0.0001, when);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume || 0.15), when + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);
      osc.connect(gain);
      gain.connect(destination || Audio.sfxGain || Audio.master);
      osc.start(when);
      osc.stop(when + duration + 0.05);
    });
  }

  function playBar() {
    if (!Audio.ctx || !Audio.musicGain) return;
    var pattern = MUSIC_PATTERNS[Audio.musicLoopIndex % MUSIC_PATTERNS.length];
    var bass = BASS_PATTERN[Audio.musicLoopIndex % BASS_PATTERN.length];
    var base = Audio.ctx.currentTime + 0.05;
    var step = 0.29;
    for (var i = 0; i < pattern.length; i++) {
      tone(pattern[i], base + i * step, 0.42, 'sine', 0.11, Audio.musicGain);
      if (i % 2 === 0) tone(pattern[i] / 2, base + i * step, 0.5, 'triangle', 0.045, Audio.musicGain);
    }
    tone(bass, base, 1.1, 'triangle', 0.075, Audio.musicGain);
    tone(bass * 1.5, base + 1.16, 1.1, 'triangle', 0.055, Audio.musicGain);
    Audio.musicLoopIndex += 1;
  }

  function startMusic() {
    var ctx = ensureContext();
    if (!ctx) return;
    resumeContext();
    if (Audio.musicTimer) return;
    safe(function () {
      var now = ctx.currentTime;
      Audio.musicGain.gain.cancelScheduledValues(now);
      Audio.musicGain.gain.setValueAtTime(Math.max(0.0001, Audio.musicGain.gain.value), now);
      Audio.musicGain.gain.exponentialRampToValueAtTime(0.55, now + 0.8);
    });
    playBar();
    Audio.musicTimer = window.setInterval(function () {
      if (!document.hidden) playBar();
    }, 2320);
  }

  function stopMusic() {
    if (Audio.musicTimer) {
      window.clearInterval(Audio.musicTimer);
      Audio.musicTimer = null;
    }
    if (Audio.ctx && Audio.musicGain) {
      safe(function () {
        var now = Audio.ctx.currentTime;
        Audio.musicGain.gain.cancelScheduledValues(now);
        Audio.musicGain.gain.setValueAtTime(Math.max(0.0001, Audio.musicGain.gain.value), now);
        Audio.musicGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      });
    }
  }

  function syncUI() {
    UItools.qsa('[data-action="toggle-music"]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', Audio.prefs.musicOn ? 'true' : 'false');
      btn.setAttribute('aria-label', Audio.prefs.musicOn ? 'Matikan musik' : 'Nyalakan musik');
      btn.setAttribute('title', Audio.prefs.musicOn ? 'Musik: Nyala (klik untuk mematikan)' : 'Musik: Mati (klik untuk menyalakan)');
      var icon = btn.querySelector('[data-music-icon]');
      if (icon) {
        icon.src = Audio.prefs.musicOn ? 'assets/icons/music-on.svg' : 'assets/icons/music-off.svg';
      }
      var label = btn.querySelector('[data-music-label]');
      if (label) label.textContent = Audio.prefs.musicOn ? 'Musik: Nyala' : 'Musik: Mati';
      btn.classList.toggle('is-off', !Audio.prefs.musicOn);
    });
    UItools.qsa('[data-action="toggle-sfx"]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', Audio.prefs.sfxOn ? 'true' : 'false');
      btn.setAttribute('aria-label', Audio.prefs.sfxOn ? 'Matikan efek suara' : 'Nyalakan efek suara');
      var icon = btn.querySelector('[data-sfx-icon]');
      if (icon) icon.src = Audio.prefs.sfxOn ? 'assets/icons/sound-on.svg' : 'assets/icons/sound-off.svg';
      var label = btn.querySelector('[data-sfx-label]');
      if (label) label.textContent = Audio.prefs.sfxOn ? 'Efek Suara: Nyala' : 'Efek Suara: Mati';
      btn.classList.toggle('is-off', !Audio.prefs.sfxOn);
    });
  }

  var UItools = {
    qsa: function (selector) {
      try { return Array.prototype.slice.call(document.querySelectorAll(selector)); } catch (e) { return []; }
    }
  };

  Audio.init = function (prefs, onChange) {
    if (prefs) {
      Audio.prefs.musicOn = prefs.musicOn !== false;
      Audio.prefs.sfxOn = prefs.sfxOn !== false;
    }
    Audio.onChange = onChange || null;
    Audio.bindUnlock();
    syncUI();
  };

  Audio.bindUnlock = function () {
    if (Audio._bound) return;
    Audio._bound = true;
    function onGesture(event) {
      ensureContext();
      resumeContext();
      if (Audio._firstGestureHandled) return;
      Audio._firstGestureHandled = true;
      Audio.startedOnce = true;
      var target = event.target && event.target.closest ? event.target.closest('[data-action="toggle-music"]') : null;
      if (Audio.prefs.musicOn && !target) startMusic();
    }
    document.addEventListener('pointerdown', onGesture, true);
    document.addEventListener('keydown', onGesture, true);
    document.addEventListener('click', function (event) {
      var btn = event.target && event.target.closest ? event.target.closest('[data-action="toggle-music"]') : null;
      if (!btn) return;
      Audio.toggleMusic();
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        stopMusic();
      } else if (Audio.startedOnce && Audio.prefs.musicOn) {
        startMusic();
      }
    });
  };

  Audio.sfx = function (name) {
    if (!Audio.prefs.sfxOn) return;
    var ctx = ensureContext();
    if (!ctx) return;
    resumeContext();
    var seq = SFX[name];
    if (!seq) return;
    var base = ctx.currentTime + 0.01;
    seq.forEach(function (note) {
      tone(note.f, base + note.at, note.d, note.type, note.v, Audio.sfxGain);
    });
  };

  Audio.toggleMusic = function () {
    Audio.setMusic(!Audio.prefs.musicOn);
  };

  Audio.setMusic = function (on) {
    Audio.prefs.musicOn = !!on;
    if (Audio.prefs.musicOn) {
      ensureContext();
      resumeContext();
      startMusic();
    } else {
      stopMusic();
    }
    syncUI();
    if (typeof Audio.onChange === 'function') Audio.onChange({ musicOn: Audio.prefs.musicOn });
  };

  Audio.setSfx = function (on) {
    Audio.prefs.sfxOn = !!on;
    syncUI();
    if (Audio.prefs.sfxOn) Audio.sfx('select');
    if (typeof Audio.onChange === 'function') Audio.onChange({ sfxOn: Audio.prefs.sfxOn });
  };

  Audio.toggleSfx = function () { Audio.setSfx(!Audio.prefs.sfxOn); };

  Audio.syncUI = syncUI;

  EQ.Audio = Audio;
})(window.EcoQuest = window.EcoQuest || {});
