// Class lock (shared). A class link, ?class=<any name>, opens the app locked: students see
// "Wait for your instructor" until they type the code the instructor shows. An app lists its
// stages in class order; each code opens its stage and every earlier one. Without ?class the
// module does nothing, so ordinary links are unaffected.
//
// Not a security feature: the codes are stored as SHA-256 hashes, but the app itself is public
// and the same page without ?class is open. It only keeps a room in step.
//
//   mountClassLock({ title, stages: [{ id, label, hash }], apply(open) })
//     hash  = sha256('qontic:' + id + ':' + CODE), CODE in capitals
//     apply = called with a Set of open stage ids whenever it changes (also once at start)

const STYLE = `
.qcl-veil{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;padding:24px;background:#0b1a26;color:#f2f5f7;font:17px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
.qcl-card{max-width:520px;width:100%;text-align:center}
.qcl-card h1{font-size:30px;line-height:1.15;margin:0 0 6px}
.qcl-card p{margin:0 0 22px;color:#b8c6d1}
.qcl-form{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}
.qcl-form input{font:600 20px/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.12em;text-transform:uppercase;width:11em;padding:12px 14px;border-radius:8px;border:2px solid #5d7387;background:#fff;color:#111}
.qcl-form button{font:600 16px/1 inherit;padding:0 18px;min-height:48px;border-radius:8px;border:0;background:#e8a33d;color:#1b1305;cursor:pointer}
.qcl-msg{min-height:1.5em;margin-top:10px;color:#ffb4a8;font-size:15px}
.qcl-chip{position:fixed;right:12px;bottom:12px;z-index:99999;display:flex;gap:6px;align-items:center;padding:6px 8px 6px 12px;border-radius:10px;background:#0b1a26;color:#f2f5f7;font:14px/1.3 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.35)}
.qcl-chip input{font:600 14px/1 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.08em;text-transform:uppercase;width:8em;padding:7px 8px;border-radius:6px;border:1px solid #5d7387;background:#fff;color:#111}
.qcl-chip button{font:600 13px/1 inherit;padding:0 10px;min-height:32px;border-radius:6px;border:0;background:#e8a33d;color:#1b1305;cursor:pointer}
.qcl-chip.bad input{border-color:#ff6b57;outline:2px solid #ff6b57}
`;

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export function mountClassLock({ title = document.title, stages = [], apply = () => {} } = {}) {
  const name = new URLSearchParams(location.search).get('class');
  if (name === null || !stages.length) return { active: false, isOpen: () => true };

  const key = 'qontic-class-lock:' + location.pathname + ':' + name;
  let level = 0; // number of stages open
  try { level = Math.max(0, Math.min(stages.length, parseInt(sessionStorage.getItem(key), 10) || 0)); } catch (_) {}

  const style = document.createElement('style'); style.textContent = STYLE; document.head.append(style);
  const veil = document.createElement('div'); veil.className = 'qcl-veil'; veil.setAttribute('role', 'dialog'); veil.setAttribute('aria-modal', 'true');
  veil.innerHTML = '<div class="qcl-card"><h1></h1><p>Wait for your instructor. The code will be on the screen when it is time to start.</p>'
    + '<form class="qcl-form"><input aria-label="Class code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24"><button type="submit">Start</button></form><div class="qcl-msg" aria-live="polite"></div></div>';
  veil.querySelector('h1').textContent = title;
  const chip = document.createElement('form'); chip.className = 'qcl-chip';
  chip.innerHTML = '<span aria-live="polite"></span><input aria-label="Code for the next part" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" placeholder="code"><button type="submit">Open</button>';

  const open = () => new Set(stages.slice(0, level).map(s => s.id));
  // While locked, the page behind the wait screen takes no focus or clicks (keyboard users
  // could otherwise Tab into it and work it unseen).
  const setInert = (on) => { for (const el of document.body.children) if (el !== veil && el !== chip) { if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert'); } };
  function render() {
    if (level === 0) { if (!veil.isConnected) document.body.append(veil); chip.remove(); setInert(true); }
    else {
      veil.remove(); setInert(false);
      if (level < stages.length) { chip.querySelector('span').textContent = 'Code for the next part'; if (!chip.isConnected) document.body.append(chip); }
      else chip.remove();
    }
    try { apply(open()); } catch (e) { console.warn('class lock apply', e); }
  }
  async function tryCode(raw) {
    const code = String(raw || '').trim().toUpperCase(); if (!code) return false;
    if (!globalThis.crypto?.subtle) return false;
    // A code opens its own stage and all earlier ones; codes of stages already open are ignored.
    for (let i = stages.length - 1; i >= level; i--) {
      if (await sha256('qontic:' + stages[i].id + ':' + code) === stages[i].hash) {
        level = i + 1; try { sessionStorage.setItem(key, String(level)); } catch (_) {}
        render(); return true;
      }
    }
    return false;
  }
  veil.querySelector('form').addEventListener('submit', async e => {
    e.preventDefault(); const input = veil.querySelector('input');
    if (!(await tryCode(input.value))) { veil.querySelector('.qcl-msg').textContent = 'That is not the code. Check the screen and try again.'; input.select(); }
  });
  chip.addEventListener('submit', async e => {
    e.preventDefault(); const input = chip.querySelector('input');
    const ok = await tryCode(input.value); input.value = ok ? '' : input.value;
    chip.classList.toggle('bad', !ok); input.setAttribute('aria-invalid', String(!ok));
    if (!ok) {
      // say so in words, not only with the red border
      const label = chip.querySelector('span'), was = label.textContent;
      label.textContent = 'Not the code: try again'; input.select();
      setTimeout(() => { if (label.textContent === 'Not the code: try again') label.textContent = was; }, 2500);
    }
  });
  // Keys typed into the code boxes must not reach the app's shortcuts.
  for (const el of [veil, chip]) for (const t of ['keydown', 'keyup', 'keypress']) el.addEventListener(t, e => e.stopPropagation());
  render();
  if (level === 0) setTimeout(() => veil.querySelector('input')?.focus(), 0);
  return { active: true, isOpen: id => open().has(id), get level() { return level; }, tryCode };
}
