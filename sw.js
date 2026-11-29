// cargaran-daily-five-v6 — minimal app-shell service worker (cache-first).
// v2: mobile keyboard layout fix (daily-five-mobile-keyboard-fix-v1) — cache bump so phones drop the old shell.
// v3: input fixes (daily-five-input-fix-v2) — buffered keys during tile flip + tappable active-row tiles.
// v4: first-time teaching (daily-five-teaching-v3) — auto-shown How to play, one-time coach note —
//     plus the given starting letter (daily-five-given-letter-v3) and plain definition clues
//     with a labelled clue bar (daily-five-clues-v3).
// v4 also: unlimited practice chain (daily-five-practice-chain-v4) — first practice entry free,
//     each new practice word deals only after the rewarded video; CITY answer replaced by COMET.
// v5: crossword-style cursor input (daily-five-cursor-v5) — tap any box in the active row to
//     type into it. Updates take over immediately: skipWaiting on install + clients.claim on
//     activate (below), and the page reloads itself once when the new worker takes control.
// v6: resume fix (daily-five-resume-fix-v6) — pre-cursor saves convert faithfully: legacy
//     rows had no locks, so their letters come back as editable boxes instead of a dead row.
// v6 also: per-row helper letters (daily-five-helper-rows-v6) — every row shows a helper
//     letter in its own spot, rotating from the given letter's position.
const CACHE = 'cargaran-daily-five-v6';
const SHELL = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-512-maskable.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((hit) => hit || fetch(event.request))
  );
});
