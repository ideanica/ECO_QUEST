/* ============================================================
   ECO QUEST – leaderboard.js
   Leaderboard lokal (localStorage) yang terpisah agar mudah
   diganti dengan backend seperti Firebase atau Supabase.
   ============================================================ */
(function (EQ) {
  'use strict';

  var KEY = 'ecoQuest.leaderboard.v1';
  var MAX_DISPLAY = 10;

  function isPlainObject(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }

  function sanitizeEntry(raw) {
    if (!isPlainObject(raw)) return null;
    if (typeof raw.playerId !== 'string' || !raw.playerId) return null;
    if (typeof raw.name !== 'string') return null;
    var name = raw.name.replace(/\s+/g, ' ').trim().slice(0, 20);
    if (name.length < 2) return null;
    var score = Number(raw.totalScore);
    if (!isFinite(score) || score < 0) score = 0;
    var levels = Number(raw.levelsCompleted);
    if (!isFinite(levels) || levels < 0) levels = 0;
    var date = typeof raw.date === 'string' && !isNaN(new Date(raw.date).getTime()) ? new Date(raw.date).toISOString() : new Date(0).toISOString();
    return {
      playerId: raw.playerId,
      name: name,
      totalScore: Math.round(score),
      levelsCompleted: Math.round(levels),
      badges: Math.max(0, Math.round(Number(raw.badges) || 0)),
      date: date
    };
  }

  function sortEntries(entries) {
    return entries.slice().sort(function (a, b) {
      if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
      if (b.levelsCompleted !== a.levelsCompleted) return b.levelsCompleted - a.levelsCompleted;
      var da = new Date(a.date).getTime(), db = new Date(b.date).getTime();
      if (da !== db) return da - db;
      return a.name.localeCompare(b.name);
    });
  }

  function readEntries() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      var seen = {};
      var clean = [];
      parsed.forEach(function (item) {
        var entry = sanitizeEntry(item);
        if (entry && !seen[entry.playerId]) { seen[entry.playerId] = true; clean.push(entry); }
      });
      return sortEntries(clean);
    } catch (e) {
      return [];
    }
  }

  function writeEntries(entries) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(entries));
      return true;
    } catch (e) { return false; }
  }

  function upsert(entry) {
    var clean = sanitizeEntry(entry);
    if (!clean) return readEntries();
    var entries = readEntries().filter(function (e) { return e.playerId !== clean.playerId; });
    entries.push(clean);
    entries = sortEntries(entries).slice(0, 100);
    writeEntries(entries);
    return entries;
  }

  function syncFromState(state) {
    if (!state || !state.player) return readEntries();
    var totalScore = EQ.Storage.getTotalPoints(state);
    var levelsCompleted = EQ.Storage.getCompletedCount(state);
    return upsert({
      playerId: state.player.id,
      name: state.player.nickname,
      totalScore: totalScore,
      levelsCompleted: levelsCompleted,
      badges: state.progress.badges.length,
      date: new Date().toISOString()
    });
  }

  function getTop(limit) {
    var n = typeof limit === 'number' && limit > 0 ? limit : MAX_DISPLAY;
    return readEntries().slice(0, n);
  }

  function getRank(playerId) {
    var entries = readEntries();
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].playerId === playerId) return i + 1;
    }
    return null;
  }

  function clearAll() {
    try { window.localStorage.removeItem(KEY); } catch (e) { /* abaikan */ }
  }

  EQ.Leaderboard = {
    KEY: KEY,
    MAX_DISPLAY: MAX_DISPLAY,
    sanitizeEntry: sanitizeEntry,
    sortEntries: sortEntries,
    readEntries: readEntries,
    upsert: upsert,
    syncFromState: syncFromState,
    getTop: getTop,
    getRank: getRank,
    clearAll: clearAll,
    /* Hook masa depan: ganti implementasi ini dengan Firebase/Supabase */
    provider: 'localStorage'
  };
})(window.EcoQuest = window.EcoQuest || {});
