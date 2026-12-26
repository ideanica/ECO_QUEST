/* ============================================================
   ECO QUEST – storage.js
   Penyimpanan lokal (localStorage) untuk profil, progres, dan
   pengaturan. Semua data divalidasi ulang saat dimuat.
   ============================================================ */
(function (EQ) {
  'use strict';

  var KEY = 'ecoQuest.state.v1';
  var state = null;
  var memoryFallback = false;

  function nowIso() { return new Date().toISOString(); }

  function createEmptyState() {
    return {
      version: 1,
      player: null,
      progress: {
        levels: {},
        materialsRead: [],
        badges: [],
        quiz: { attempts: 0, bestScore: null, lastScore: null, lastDate: null }
      },
      settings: { musicOn: true, sfxOn: true }
    };
  }

  function isPlainObject(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function isFiniteNumber(v) { return typeof v === 'number' && isFinite(v); }
  function clampInt(v, min, max, fallback) {
    if (!isFiniteNumber(v)) return fallback;
    return Math.max(min, Math.min(max, Math.round(v)));
  }
  function sanitizeNickname(value) {
    if (typeof value !== 'string') return '';
    return value.replace(/\s+/g, ' ').trim().slice(0, 20);
  }
  function validNickname(value) {
    var name = sanitizeNickname(value);
    if (name.length < 2 || name.length > 20) return '';
    if (!/^[A-Za-z0-9À-ÿ ._-]+$/.test(name)) return '';
    return name;
  }
  function makePlayerId() {
    return 'p-' + Date.now().toString(36) + '-' + Math.floor(Math.random() * 1e6).toString(36);
  }
  function validIso(value) {
    if (typeof value !== 'string') return null;
    var d = new Date(value);
    return isNaN(d.getTime()) ? null : d.toISOString();
  }

  function sanitizeState(raw) {
    var base = createEmptyState();
    if (!isPlainObject(raw)) return base;

    // Player
    if (isPlainObject(raw.player)) {
      var nick = validNickname(raw.player.nickname);
      var pid = typeof raw.player.id === 'string' && /^[A-Za-z0-9_-]{3,40}$/.test(raw.player.id) ? raw.player.id : makePlayerId();
      if (nick) {
        base.player = { id: pid, nickname: nick, createdAt: validIso(raw.player.createdAt) || nowIso() };
      }
    }

    var data = EQ.Data;
    var progress = isPlainObject(raw.progress) ? raw.progress : {};

    // Levels
    var levelsRaw = isPlainObject(progress.levels) ? progress.levels : {};
    data.LEVELS.forEach(function (level) {
      var rec = levelsRaw[level.id];
      if (!isPlainObject(rec)) return;
      var maxScore = EQ.Scoring.getMaxScore(level);
      var completed = rec.completed === true;
      var bestScore = completed ? clampInt(rec.bestScore, 0, maxScore, 0) : 0;
      var bestStars = completed ? EQ.Scoring.calculateStars(bestScore, maxScore) : 0;
      base.progress.levels[level.id] = {
        completed: completed,
        bestScore: bestScore,
        bestStars: bestStars,
        lastScore: clampInt(rec.lastScore, 0, maxScore, 0),
        attempts: clampInt(rec.attempts, 0, 9999, 0),
        lastPlayedAt: validIso(rec.lastPlayedAt)
      };
    });

    // Materials read
    var validMaterials = data.MATERIALS.map(function (m) { return m.id; });
    if (Array.isArray(progress.materialsRead)) {
      base.progress.materialsRead = progress.materialsRead.filter(function (id, i, arr) {
        return typeof id === 'string' && validMaterials.indexOf(id) !== -1 && arr.indexOf(id) === i;
      });
    }

    // Badges
    if (Array.isArray(progress.badges)) {
      base.progress.badges = progress.badges.filter(function (id, i, arr) {
        return typeof id === 'string' && data.BADGES[id] && arr.indexOf(id) === i;
      });
    }

    // Quiz
    if (isPlainObject(progress.quiz)) {
      var q = progress.quiz;
      var best = (isFiniteNumber(q.bestScore)) ? clampInt(q.bestScore, 0, 100, null) : null;
      var last = (isFiniteNumber(q.lastScore)) ? clampInt(q.lastScore, 0, 100, null) : null;
      base.progress.quiz = {
        attempts: clampInt(q.attempts, 0, 9999, 0),
        bestScore: best,
        lastScore: last,
        lastDate: validIso(q.lastDate)
      };
    }

    // Settings
    var settings = isPlainObject(raw.settings) ? raw.settings : {};
    base.settings = {
      musicOn: settings.musicOn !== false,
      sfxOn: settings.sfxOn !== false
    };
    return base;
  }

  function readStorage() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function writeStorage(value) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(value));
      memoryFallback = false;
      return true;
    } catch (e) {
      memoryFallback = true;
      return false;
    }
  }

  function init() {
    var raw = readStorage();
    state = sanitizeState(raw);
    if (!raw) writeStorage(state);
    return state;
  }

  function getState() {
    if (!state) init();
    return state;
  }

  function save() {
    if (!state) state = createEmptyState();
    return writeStorage(state);
  }

  function getLevelRecord(levelId) {
    var rec = getState().progress.levels[levelId];
    return rec ? Object.assign({}, rec) : { completed: false, bestScore: 0, bestStars: 0, lastScore: 0, attempts: 0, lastPlayedAt: null };
  }

  function getTotalPoints(targetState) {
    var s = targetState || getState();
    var total = 0;
    EQ.Data.LEVELS.forEach(function (level) {
      var rec = s.progress.levels[level.id];
      if (rec && rec.completed) total += rec.bestScore;
    });
    return total;
  }

  function getCompletedCount(targetState) {
    var s = targetState || getState();
    var count = 0;
    EQ.Data.LEVELS.forEach(function (level) {
      var rec = s.progress.levels[level.id];
      if (rec && rec.completed) count += 1;
    });
    return count;
  }

  function getTotalStars(targetState) {
    var s = targetState || getState();
    var stars = 0;
    EQ.Data.LEVELS.forEach(function (level) {
      var rec = s.progress.levels[level.id];
      if (rec && rec.completed) stars += rec.bestStars;
    });
    return stars;
  }

  function isLevelUnlocked(levelId) {
    var levels = EQ.Data.LEVELS;
    var idx = -1;
    for (var i = 0; i < levels.length; i++) { if (levels[i].id === levelId) { idx = i; break; } }
    if (idx === -1) return false;
    if (idx === 0) return true;
    var prev = getState().progress.levels[levels[idx - 1].id];
    return !!(prev && prev.completed);
  }

  function getNextLevelId(levelId) {
    var levels = EQ.Data.LEVELS;
    for (var i = 0; i < levels.length; i++) {
      if (levels[i].id === levelId) return levels[i + 1] ? levels[i + 1].id : null;
    }
    return null;
  }

  function syncLeaderboard() {
    if (EQ.Leaderboard && typeof EQ.Leaderboard.syncFromState === 'function') {
      EQ.Leaderboard.syncFromState(getState());
    }
  }

  function setNickname(value) {
    var name = validNickname(value);
    if (!name) return null;
    var s = getState();
    if (!s.player) {
      s.player = { id: makePlayerId(), nickname: name, createdAt: nowIso() };
    } else {
      s.player.nickname = name;
    }
    save();
    syncLeaderboard();
    return Object.assign({}, s.player);
  }

  /**
   * Simpan hasil satu percobaan level.
   * Skor terbaik hanya diperbarui jika hasil lebih tinggi, sehingga
   * mengulang level tidak pernah menggandakan poin.
   */
  function recordLevelResult(levelId, result) {
    var level = EQ.Data.getLevel(levelId);
    if (!level) return null;
    var s = getState();
    var maxScore = EQ.Scoring.getMaxScore(level);
    var prev = s.progress.levels[levelId] || { completed: false, bestScore: 0, bestStars: 0, lastScore: 0, attempts: 0, lastPlayedAt: null };
    var completed = !!result.completed;
    var score = clampInt(result.score, 0, maxScore, 0);
    var newBadgeId = null;
    var isNewBest = false;

    prev.attempts += 1;
    prev.lastScore = score;
    prev.lastPlayedAt = nowIso();

    if (completed) {
      prev.completed = true;
      if (score > prev.bestScore || prev.bestScore === 0) {
        if (score > prev.bestScore) isNewBest = true;
        if (prev.bestScore === 0 && score > 0) isNewBest = true;
        prev.bestScore = score;
        prev.bestStars = EQ.Scoring.calculateStars(score, maxScore);
      }
      if (level.badgeId && s.progress.badges.indexOf(level.badgeId) === -1) {
        s.progress.badges.push(level.badgeId);
        newBadgeId = level.badgeId;
      }
    }

    s.progress.levels[levelId] = prev;
    save();
    syncLeaderboard();

    return {
      record: Object.assign({}, prev),
      newBadgeId: newBadgeId,
      isNewBest: isNewBest,
      totalPoints: getTotalPoints(s),
      unlockedNextId: completed ? getNextLevelId(levelId) : null
    };
  }

  function markMaterialRead(materialId) {
    var valid = EQ.Data.MATERIALS.some(function (m) { return m.id === materialId; });
    if (!valid) return false;
    var s = getState();
    if (s.progress.materialsRead.indexOf(materialId) === -1) {
      s.progress.materialsRead.push(materialId);
      save();
      return true;
    }
    return false;
  }

  function recordQuizResult(score) {
    var s = getState();
    var q = s.progress.quiz;
    var value = clampInt(score, 0, 100, 0);
    q.attempts += 1;
    q.lastScore = value;
    if (q.bestScore === null || value > q.bestScore) q.bestScore = value;
    q.lastDate = nowIso();
    save();
    return Object.assign({}, q);
  }

  function updateSettings(patch) {
    var s = getState();
    if (!patch) return s.settings;
    if (typeof patch.musicOn === 'boolean') s.settings.musicOn = patch.musicOn;
    if (typeof patch.sfxOn === 'boolean') s.settings.sfxOn = patch.sfxOn;
    save();
    return Object.assign({}, s.settings);
  }

  function resetProgress() {
    var s = getState();
    var player = s.player;
    var settings = s.settings;
    state = createEmptyState();
    state.player = player;
    state.settings = settings;
    save();
    if (EQ.Leaderboard && typeof EQ.Leaderboard.clearAll === 'function') EQ.Leaderboard.clearAll();
    syncLeaderboard();
    return state;
  }

  EQ.Storage = {
    KEY: KEY,
    init: init,
    createEmptyState: createEmptyState,
    sanitizeState: sanitizeState,
    sanitizeNickname: sanitizeNickname,
    validNickname: validNickname,
    getState: getState,
    save: save,
    getLevelRecord: getLevelRecord,
    getTotalPoints: getTotalPoints,
    getCompletedCount: getCompletedCount,
    getTotalStars: getTotalStars,
    isLevelUnlocked: isLevelUnlocked,
    getNextLevelId: getNextLevelId,
    setNickname: setNickname,
    recordLevelResult: recordLevelResult,
    markMaterialRead: markMaterialRead,
    recordQuizResult: recordQuizResult,
    updateSettings: updateSettings,
    resetProgress: resetProgress,
    isMemoryFallback: function () { return memoryFallback; }
  };
})(window.EcoQuest = window.EcoQuest || {});
