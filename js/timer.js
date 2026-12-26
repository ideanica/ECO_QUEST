/* ============================================================
   ECO QUEST – timer.js
   Satu sumber waktu (performance.now) untuk hitung mundur.
   Mendukung pause dengan banyak alasan dan expire sekali saja.
   ============================================================ */
(function (EQ) {
  'use strict';

  function CountdownTimer(durationSeconds, handlers) {
    this.durationMs = Math.max(0, durationSeconds * 1000);
    this.handlers = handlers || {};
    this.remainingMs = this.durationMs;
    this.running = false;
    this.expired = false;
    this.pausedReasons = {};
    this.endTime = 0;
    this.intervalId = null;
    this._tick = this._tick.bind(this);
  }

  CountdownTimer.prototype.start = function () {
    if (this.running) return;
    this.running = true;
    this.expired = false;
    this.remainingMs = this.durationMs;
    this.pausedReasons = {};
    this.endTime = performance.now() + this.remainingMs;
    this._notify();
    this.intervalId = window.setInterval(this._tick, 100);
  };

  CountdownTimer.prototype.pause = function (reason) {
    if (!this.running || this.expired) return;
    reason = reason || 'pause';
    if (this.pausedReasons[reason]) return;
    if (!this.isPaused()) {
      this.remainingMs = Math.max(0, this.endTime - performance.now());
    }
    this.pausedReasons[reason] = true;
    this._notify();
  };

  CountdownTimer.prototype.resume = function (reason) {
    if (!this.running || this.expired) return;
    reason = reason || 'pause';
    if (!this.pausedReasons[reason]) return;
    delete this.pausedReasons[reason];
    if (!this.isPaused()) {
      this.endTime = performance.now() + this.remainingMs;
    }
    this._notify();
  };

  CountdownTimer.prototype.isPaused = function () {
    return Object.keys(this.pausedReasons).length > 0;
  };

  CountdownTimer.prototype.getRemainingMs = function () {
    if (!this.running) return this.remainingMs;
    if (this.expired) return 0;
    if (this.isPaused()) return this.remainingMs;
    return Math.max(0, this.endTime - performance.now());
  };

  CountdownTimer.prototype._tick = function () {
    if (!this.running || this.expired) return;
    if (this.isPaused()) return;
    var remaining = this.endTime - performance.now();
    if (remaining <= 0) {
      this.remainingMs = 0;
      this.expired = true;
      this.running = false;
      this._clearInterval();
      this._notify();
      if (typeof this.handlers.onExpire === 'function') this.handlers.onExpire();
      return;
    }
    this.remainingMs = remaining;
    this._notify();
  };

  CountdownTimer.prototype._notify = function () {
    if (typeof this.handlers.onTick === 'function') {
      this.handlers.onTick(this.getRemainingMs(), this.isPaused());
    }
  };

  CountdownTimer.prototype._clearInterval = function () {
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  };

  CountdownTimer.prototype.stop = function () {
    this.running = false;
    this._clearInterval();
  };

  EQ.Timer = CountdownTimer;
})(window.EcoQuest = window.EcoQuest || {});
