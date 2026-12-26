// Minimal CDP client using Node's built-in WebSocket (Node 22+)
const DEBUG_PORT = process.env.CDP_PORT || 9222;

export async function connect(port = DEBUG_PORT) {
  const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const page = list.find(t => t.type === 'page');
  if (!page) throw new Error('No page target');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let seq = 0;
  const pending = new Map();
  const listeners = new Map();
  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(msg.error.message + ' ' + JSON.stringify(msg.error.data || '')));
      else resolve(msg.result);
    } else if (msg.method) {
      const arr = listeners.get(msg.method) || [];
      for (const fn of arr) fn(msg.params);
    }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
  const on = (method, fn) => {
    if (!listeners.has(method)) listeners.set(method, []);
    listeners.get(method).push(fn);
  };
  return { send, on, ws, page };
}

export function makeHelpers(cdp) {
  const { send } = cdp;
  const errors = [];
  const consoleMsgs = [];
  cdp.on('Runtime.exceptionThrown', (p) => {
    errors.push(p.exceptionDetails.exception?.description || p.exceptionDetails.text);
  });
  cdp.on('Runtime.consoleAPICalled', (p) => {
    if (p.type === 'error' || p.type === 'warning') {
      consoleMsgs.push(p.type + ': ' + p.args.map(a => a.value ?? a.description ?? '').join(' '));
    }
  });
  cdp.on('Log.entryAdded', (p) => {
    if (p.entry.level === 'error') errors.push('LOG: ' + p.entry.text + ' ' + (p.entry.url || ''));
  });

  async function evaluate(expression, awaitPromise = true) {
    const res = await send('Runtime.evaluate', {
      expression, awaitPromise, returnByValue: true, userGesture: true,
    });
    if (res.exceptionDetails) {
      throw new Error('Eval error: ' + (res.exceptionDetails.exception?.description || res.exceptionDetails.text) + '\nExpr: ' + expression);
    }
    return res.result.value;
  }
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  async function waitFor(expression, timeout = 5000, label = '') {
    const start = Date.now();
    while (Date.now() - start < timeout) {
      try {
        const v = await evaluate(expression);
        if (v) return v;
      } catch (e) { /* ignore during wait */ }
      await sleep(50);
    }
    throw new Error('waitFor timeout: ' + (label || expression));
  }
  // --- Robust load tracking ---------------------------------------------
  const seenLoads = new Set();
  const loadWaiters = new Map(); // loaderId -> [resolve]
  let loadSeq = 0;
  const anyLoadWaiters = [];
  cdp.on('Page.lifecycleEvent', (p) => {
    if (p.name !== 'load') return;
    seenLoads.add(p.loaderId);
    loadSeq++;
    const w = loadWaiters.get(p.loaderId);
    if (w) { w.forEach(r => r()); loadWaiters.delete(p.loaderId); }
    while (anyLoadWaiters.length) anyLoadWaiters.shift()();
  });
  function waitLoader(loaderId, timeout = 30000) {
    if (seenLoads.has(loaderId)) return Promise.resolve(true);
    return new Promise(resolve => {
      const arr = loadWaiters.get(loaderId) || [];
      const done = () => { clearTimeout(t); resolve(true); };
      const t = setTimeout(() => resolve(false), timeout);
      arr.push(done);
      loadWaiters.set(loaderId, arr);
    });
  }
  function waitAnyLoad(afterSeq, timeout = 30000) {
    if (loadSeq > afterSeq) return Promise.resolve(true);
    return new Promise(resolve => {
      const t = setTimeout(() => resolve(false), timeout);
      anyLoadWaiters.push(() => { clearTimeout(t); resolve(true); });
    });
  }
  async function settle() {
    // wait for readyState complete + active screen (app boot) for up to 15s
    const start = Date.now();
    while (Date.now() - start < 15000) {
      try {
        const r = await send('Runtime.evaluate', { expression: `({rs: document.readyState, active: !!(document.querySelector('.screen.is-active')), eq: !!(window.EcoQuest && window.EcoQuest.Storage)})`, returnByValue: true });
        const v = r.result && r.result.value;
        if (v && v.rs === 'complete' && v.active && v.eq) break;
      } catch (e) { /* context may be swapping */ }
      await sleep(70);
    }
    await sleep(120);
  }
  const stripHash = (u) => String(u).split('#')[0];
  async function navigate(url) {
    let cur = '';
    try { cur = await evaluate('location.href'); } catch (e) {}
    await send('Page.enable');
    await send('Page.setLifecycleEventsEnabled', { enabled: true }).catch(() => {});
    const hashOnly = cur && stripHash(cur) === stripHash(url) && cur !== url;
    if (hashOnly) {
      await send('Page.navigate', { url });
      await sleep(350);
      await settle();
      return;
    }
    const seqBefore = loadSeq;
    const res = await send('Page.navigate', { url });
    seenLoads.delete(res.loaderId); // make sure we wait for THIS load, not a cached duplicate
    if (res.loaderId) {
      const ok = await waitLoader(res.loaderId);
      if (!ok) await waitAnyLoad(seqBefore, 5000);
    } else {
      await waitAnyLoad(seqBefore);
    }
    await settle();
  }
  async function reload() {
    await send('Page.enable');
    await send('Page.setLifecycleEventsEnabled', { enabled: true }).catch(() => {});
    const seqBefore = loadSeq;
    const res = await send('Page.reload', { ignoreCache: true });
    if (res && res.loaderId) {
      seenLoads.delete(res.loaderId);
      const ok = await waitLoader(res.loaderId);
      if (!ok) await waitAnyLoad(seqBefore, 5000);
    } else {
      await waitAnyLoad(seqBefore);
    }
    await settle();
  }
  async function screenshot(path, clip) {
    const params = { format: 'png', captureBeyondViewport: false };
    if (clip) params.clip = { ...clip, scale: 1 };
    const { data } = await send('Page.captureScreenshot', params);
    const fs = await import('node:fs');
    fs.writeFileSync(path, Buffer.from(data, 'base64'));
    return path;
  }
  async function setViewport(width, height, isMobile = false, scale = 1) {
    await send('Emulation.setDeviceMetricsOverride', {
      width, height, deviceScaleFactor: scale, mobile: isMobile,
    });
    await sleep(120);
  }
  async function fullShot(path, width, height) {
    // resize viewport to full document height then screenshot
    await setViewport(width, height, width < 700);
    await sleep(250);
    return screenshot(path);
  }
  return { evaluate, waitFor, navigate, reload, screenshot, setViewport, fullShot, sleep, errors, consoleMsgs };
}
