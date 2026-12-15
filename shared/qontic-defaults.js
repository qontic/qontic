// "Restore default settings" for a Q-Ontic app: one small button at the foot of the control
// panel. Optional; apps that do not mount it are unchanged.
//
// mountQonticDefaults({
//   host,                 // element the button is appended to (usually the control panel)
//   restore,              // optional: put every setting back without reloading
//   clear,                // optional: remove settings the app keeps between visits (localStorage)
//   label: 'Restore default settings',
//   title,                // optional tooltip
// }) -> the button
//
// Without `restore` the page is reloaded at its plain address (no query, no hash), which is
// the state a first-time visitor gets. An app with levels should pass
// `clear: () => levels.forget()` so that Restore also returns to the first level: on a shared
// computer the next student must not inherit Expert (decided 2026-11-30). The theme is kept in
// apps that store it.
let styled = false;
export function mountQonticDefaults({ host, restore = null, clear = null, label = 'Restore default settings', title = 'Put every setting of this simulation back to its starting value. This reloads the page and clears the counts and results so far; the light or dark theme is kept.' } = {}) {
  if (!host) return null;
  if (!styled) {
    styled = true;
    const style = document.createElement('style');
    style.textContent = `.qontic-defaults{display:block;width:100%;margin-top:10px;padding:7px 10px;border:1px solid color-mix(in srgb,currentColor 28%,transparent);border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:.82rem;opacity:.85;cursor:pointer}
.qontic-defaults:hover,.qontic-defaults:focus-visible{opacity:1;border-color:currentColor}
.qontic-defaults:focus-visible{outline:2px solid currentColor;outline-offset:2px}
@media (pointer:coarse){.qontic-defaults{min-height:40px}}`;
    document.head.append(style);
  }
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'qontic-defaults';
  button.textContent = label;
  button.title = title;
  button.addEventListener('click', () => {
    if (clear) clear();
    if (restore) { restore(); return; }
    const url = new URL(location.href);
    url.search = ''; url.hash = '';
    if (url.href === location.href) location.reload(); else location.assign(url.href);
  });
  host.append(button);
  return button;
}
