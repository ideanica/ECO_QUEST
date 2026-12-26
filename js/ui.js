/* ============================================================
   ECO QUEST – ui.js
   Helper DOM, modal, konfirmasi, toast, dan utilitas kecil.
   ============================================================ */
(function (EQ) {
  'use strict';

  var UI = {};
  var modalStack = [];
  var toastTimer = null;
  var confirmState = null;

  UI.qs = function (selector, root) { return (root || document).querySelector(selector); };
  UI.qsa = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };

  UI.el = function (tag, options, children) {
    var node = document.createElement(tag);
    options = options || {};
    Object.keys(options).forEach(function (key) {
      var value = options[key];
      if (value === null || value === undefined || value === false) return;
      if (key === 'className') node.className = value;
      else if (key === 'text') node.textContent = value;
      else if (key === 'html') node.innerHTML = value; // hanya untuk string internal/tepercaya
      else if (key === 'dataset') Object.keys(value).forEach(function (d) { node.dataset[d] = value[d]; });
      else if (key === 'attrs') Object.keys(value).forEach(function (a) { node.setAttribute(a, value[a]); });
      else if (key.indexOf('on') === 0 && typeof value === 'function') node.addEventListener(key.slice(2).toLowerCase(), value);
      else if (value === true) node.setAttribute(key, '');
      else node.setAttribute(key, value);
    });
    if (children) {
      (Array.isArray(children) ? children : [children]).forEach(function (child) {
        if (child === null || child === undefined) return;
        node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
      });
    }
    return node;
  };

  UI.icon = function (src, alt, className) {
    return UI.el('img', { src: src, alt: alt || '', className: className || 'icon', attrs: { 'aria-hidden': alt ? 'false' : 'true' } });
  };

  UI.shuffle = function (list) {
    var arr = list.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return arr;
  };

  UI.formatDate = function (iso) {
    try {
      var d = new Date(iso);
      if (isNaN(d.getTime())) return '-';
      return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }).format(d);
    } catch (e) { return '-'; }
  };

  UI.pad2 = function (n) { return n < 10 ? '0' + n : String(n); };

  UI.formatTime = function (totalSeconds) {
    var s = Math.max(0, Math.ceil(totalSeconds));
    return UI.pad2(Math.floor(s / 60)) + ':' + UI.pad2(s % 60);
  };

  UI.prefersReducedMotion = function () {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };

  /* ---------------- Modal manager ---------------- */
  function focusables(root) {
    return UI.qsa('a[href], button:not([disabled]):not([hidden]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', root)
      .filter(function (n) { return n.offsetParent !== null; });
  }

  UI.Modal = {
    open: function (element, options) {
      if (!element) return;
      options = options || {};
      var existing = modalStack.filter(function (m) { return m.el === element; })[0];
      if (existing) return;
      var entry = {
        el: element,
        dismissible: options.dismissible !== false,
        onClose: options.onClose || null,
        prevFocus: document.activeElement
      };
      modalStack.push(entry);
      element.hidden = false;
      element.classList.add('is-open');
      element.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      var target = element.querySelector('[data-autofocus]') || focusables(element)[0] || element;
      window.setTimeout(function () { try { target.focus(); } catch (e) {} }, 20);
    },

    close: function (element, reason) {
      var idx = -1;
      for (var i = 0; i < modalStack.length; i++) { if (modalStack[i].el === element) { idx = i; break; } }
      if (idx === -1) return;
      var entry = modalStack.splice(idx, 1)[0];
      element.classList.remove('is-open');
      element.hidden = true;
      element.setAttribute('aria-hidden', 'true');
      if (!modalStack.length) document.body.classList.remove('modal-open');
      if (entry.prevFocus && typeof entry.prevFocus.focus === 'function') {
        try { entry.prevFocus.focus(); } catch (e) {}
      }
      if (typeof entry.onClose === 'function') entry.onClose(reason || 'close');
    },

    top: function () { return modalStack.length ? modalStack[modalStack.length - 1] : null; },
    isOpen: function (element) { return modalStack.some(function (m) { return m.el === element; }); },
    closeAll: function () {
      while (modalStack.length) UI.Modal.close(modalStack[modalStack.length - 1].el, 'closeAll');
    }
  };

  /* ---------------- Toast ---------------- */
  UI.toast = function (message, tone) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.className = 'toast is-visible' + (tone ? ' toast--' + tone : '');
    el.removeAttribute('hidden');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      el.classList.remove('is-visible');
      window.setTimeout(function () { el.setAttribute('hidden', ''); }, 250);
    }, 2800);
  };

  /* ---------------- Confirm dialog ---------------- */
  UI.confirm = function (options) {
    var modal = document.getElementById('confirm-modal');
    if (!modal) { if (options.onConfirm) options.onConfirm(); return; }
    var titleEl = document.getElementById('confirm-title');
    var messageEl = document.getElementById('confirm-message');
    var okBtn = document.getElementById('confirm-ok');
    var cancelBtn = document.getElementById('confirm-cancel');
    confirmState = { resolved: false, onConfirm: options.onConfirm, onCancel: options.onCancel };
    titleEl.textContent = options.title || 'Konfirmasi';
    messageEl.textContent = options.message || '';
    okBtn.textContent = options.confirmLabel || 'Ya, lanjutkan';
    cancelBtn.textContent = options.cancelLabel || 'Batal';
    okBtn.classList.toggle('btn--danger', !!options.danger);
    UI.Modal.open(modal, {
      dismissible: true,
      onClose: function () {
        if (confirmState && !confirmState.resolved && typeof confirmState.onCancel === 'function') {
          confirmState.resolved = true;
          confirmState.onCancel();
        }
      }
    });
    okBtn.onclick = function () {
      if (!confirmState || confirmState.resolved) return;
      var cb = confirmState.onConfirm;
      confirmState.resolved = true;
      UI.Modal.close(modal, 'confirm');
      if (cb) cb();
    };
    cancelBtn.onclick = function () {
      if (!confirmState || confirmState.resolved) return;
      confirmState.resolved = true;
      UI.Modal.close(modal, 'cancel');
      if (typeof confirmState.onCancel === 'function') confirmState.onCancel();
    };
  };

  UI.initModals = function () {
    document.addEventListener('keydown', function (event) {
      var top = UI.Modal.top();
      if (!top) return;
      if (event.key === 'Escape') {
        if (top.dismissible) {
          event.preventDefault();
          UI.Modal.close(top.el, 'escape');
        }
        return;
      }
      if (event.key === 'Tab') {
        var nodes = focusables(top.el);
        if (!nodes.length) return;
        var first = nodes[0], last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    });
    // Tutup modal saat latar diklik (hanya jika boleh ditutup)
    document.addEventListener('click', function (event) {
      var modal = event.target.closest ? event.target.closest('.modal') : null;
      if (!modal || event.target !== modal) return;
      var top = UI.Modal.top();
      if (top && top.el === modal && top.dismissible) UI.Modal.close(modal, 'backdrop');
    });
  };

  EQ.UI = UI;
})(window.EcoQuest = window.EcoQuest || {});
