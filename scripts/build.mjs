// Builds the generated art for the profile README.
//   node scripts/build.mjs          -> everything (tabs, catalog cards, tool shelf, reading log, footer)
//   node scripts/build.mjs log      -> only the reading log (what the daily GitHub Action runs)
// No dependencies: needs Node 18+ for fetch.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LILY_DEFS, lily, bud, leaf } from './lily.mjs';

const USER = process.env.GH_USER || 'daydreamarchive';
const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');
mkdirSync(join(OUT, 'catalog'), { recursive: true });

// the night garden: plum dusk, lily pinks, leaf greens and pollen gold
const C = {
  night: '#1b1520', panel: '#271e2d', line: '#3e3045', paper: '#f8eee6', paper2: '#f1e2d8',
  peach: '#f4a9b8', rose: '#e4718d', roseInk: '#b23a59', lav: '#d4b5e2', sky: '#a9cba1',
  gold: '#eaa75b', sage: '#8fbf8a', muted: '#a892ad', soft: '#e6d6e2', ink: '#2c2231',
  plank: '#4a3646', plankDark: '#120d15', stem: '#5f8a5c',
};
const FONTS = `
  .serif{font-family:Georgia,'Palatino Linotype','Book Antiqua',Palatino,'Times New Roman',serif}
  .mono{font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace}
  .hand{font-family:'Segoe Print','Bradley Hand','Comic Sans MS','Chalkboard SE',cursive}`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const svg = (w, h, title, body, css = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>
<defs>${LILY_DEFS}<style>${FONTS}${css}</style></defs>
${body}
</svg>
`;
const save = (name, content) => { writeFileSync(join(OUT, name), content); console.log('wrote assets/' + name); };
const frame = (w, h) => `<rect width="${w}" height="${h}" rx="18" fill="${C.night}"/><rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="17" fill="none" stroke="${C.line}"/>`;

/* ---------------- index tabs (nav buttons) ---------------- */
function tabs() {
  const items = [
    ['portfolio', 'PORTFOLIO', 'the full story', C.peach],
    ['resume', 'RÉSUMÉ', 'one page, pdf', C.lav],
    ['repos', 'MY REPOS', 'browse the code', C.sky],
    ['hello', 'SAY HELLO', 'leave a note', C.rose],
  ];
  for (const [file, label, sub, col] of items) {
    const body = `
<path d="M2 18 Q2 6 14 6 L50 6 Q58 6 62 0 L130 0 Q136 6 144 6 L186 6 Q198 6 198 18 L198 58 Q198 66 190 66 L10 66 Q2 66 2 58Z" fill="${C.night}" stroke="${col}" stroke-width="1.5"/>
<rect x="66" y="3" width="62" height="3" rx="1.5" fill="${col}"/>
${lily(24, 38, 0.09, 15, col === C.lav || col === C.sky)}
<text x="100" y="35" text-anchor="middle" class="mono" font-size="13" font-weight="700" letter-spacing="2.5" fill="${col}">${esc(label)}</text>
<text x="100" y="54" text-anchor="middle" class="serif" font-size="12" font-style="italic" fill="${C.muted}">${esc(sub)} ↗</text>`;
    save(`tab-${file}.svg`, svg(200, 68, label, body));
  }
}

/* ---------------- catalog cards (projects) ---------------- */
const PROJECTS = [
  { file: '1-ka', call: ['616.953', 'DOL'], drawer: 'CAPSTONE · 2025–NOW', title: ['K&A Anti-Rabies', 'Vaccine System'],
    sub: 'web + mobile · animal-bite clinic', note: ['Tracks vaccine records and dose schedules,', 'and reminds patients so no dose is missed.'],
    tags: ['React Native', 'Firebase', 'Web'], stamp: ['LIVE', C.sage] },
  { file: '2-veil', call: ['005.8', 'VEI'], drawer: 'PERSONAL · 2024', title: ['Veil'],
    sub: 'a quiet personal-safety app', note: ['Built for privacy, threat detection and', 'fast emergency help, with discreet alerts.'],
    tags: ['Figma', 'UI/UX', 'Design system'], stamp: ['LEAD DESIGNER', C.lav] },
  { file: '3-health', call: ['371.71', 'SHR'], drawer: 'SYS. ANALYSIS · 2025', title: ['Student Health', 'Record System'],
    sub: 'for the BU Polangui clinic', note: ['Designed the records flow, the sign-in, and', 'how private health data stays private.'],
    tags: ['Systems design', 'Auth', 'Privacy'], stamp: ['DESIGNED', C.peach] },
  { file: '4-sms', call: ['371.2', 'SMS'], drawer: 'WEB · BICOL UNIVERSITY', title: ['Student Management', 'System'],
    sub: 'admin & user dashboards', note: ['Register, search, edit and approve student', 'records, with each role seeing its own view.'],
    tags: ['PHP', 'MySQL', 'JavaScript'], stamp: ['ON THE SHELF', C.sky] },
  { file: '5-abiso', call: ['352.14', 'ABI'], drawer: 'DESKTOP · JAVA', title: ['ABISO'],
    sub: 'barangay info & complaints', note: ['Residents file a complaint, staff follow it', 'from “received” all the way to “resolved”.'],
    tags: ['Java Swing', 'MySQL'], stamp: ['ON THE SHELF', C.sky] },
  { file: '6-inventory', call: ['658.787', 'INV'], drawer: 'CONSOLE · C#', title: ['InventoryApp'],
    sub: 'products, suppliers, stock', note: ['Stock in and out with a full history,', 'low-stock alerts and role-based access.'],
    tags: ['C#', '.NET'], stamp: ['ON THE SHELF', C.sky] },
];

function card(p, i) {
  const W = 410, H = 250;
  const tilt = [-0.8, 0.6, -0.5, 0.7, -0.6, 0.5][i % 6];
  let y = 92;
  const title = p.title.map((t, k) => `<text x="34" y="${y + k * 26}" class="serif" font-size="23" fill="${C.ink}">${esc(t)}</text>`).join('');
  y += (p.title.length - 1) * 26 + 22;
  const sub = `<text x="34" y="${y}" class="serif" font-size="13" font-style="italic" fill="#7a5a8c">${esc(p.sub)}</text>`;
  y += 26;
  const note = p.note.map((t, k) => `<text x="34" y="${y + k * 17}" class="hand" font-size="12" fill="#3a2f63">${esc(t)}</text>`).join('');
  let tx = 34;
  const tags = p.tags.map((t) => {
    const w = t.length * 6.6 + 16;
    const s = `<rect x="${tx}" y="196" width="${w}" height="20" rx="10" fill="none" stroke="#7a5a8c" stroke-width="1"/><text x="${tx + w / 2}" y="210" text-anchor="middle" class="mono" font-size="10" fill="#3a2f63">${esc(t)}</text>`;
    tx += w + 6; return s;
  }).join('');
  const [st, sc] = p.stamp;
  const sw = st.length * 7.4 + 20;
  const stamp = `<g class="stamp"><g transform="rotate(-7 ${W - 34 - sw / 2} 205)"><rect x="${W - 34 - sw}" y="192" width="${sw}" height="26" rx="3" fill="none" stroke="${sc}" stroke-width="2"/><text x="${W - 34 - sw / 2}" y="210" text-anchor="middle" class="mono" font-size="11" font-weight="700" letter-spacing="1" fill="${sc}">${esc(st)}</text></g></g>`;
  const body = `
<g transform="rotate(${tilt} ${W / 2} ${H / 2})">
  <rect x="14" y="14" width="${W - 28}" height="${H - 24}" rx="5" fill="#0d090f" opacity=".35" transform="translate(4 5)"/>
  <rect x="14" y="14" width="${W - 28}" height="${H - 24}" rx="5" fill="${C.paper}"/>
  <line x1="14" y1="58" x2="${W - 14}" y2="58" stroke="${C.rose}" stroke-width="1.2"/>
  <g stroke="${C.sky}" stroke-width=".8" opacity=".45">${[84, 110, 136, 162, 188].map((l) => `<line x1="14" y1="${l}" x2="${W - 14}" y2="${l}"/>`).join('')}</g>
  <text x="34" y="36" class="mono" font-size="12" font-weight="700" fill="${C.roseInk}">${esc(p.call[0])}</text>
  <text x="34" y="51" class="mono" font-size="11" fill="${C.roseInk}">${esc(p.call[1])}</text>
  <text x="${W - 34}" y="40" text-anchor="end" class="mono" font-size="9.5" letter-spacing="1.5" fill="#7a5a8c">${esc(p.drawer)}</text>
  <g opacity=".95"><path d="M${W - 62} 168 C${W - 60} 140 ${W - 66} 118 ${W - 58} 96" fill="none" stroke="${C.stem}" stroke-width="2.2" stroke-linecap="round"/>${leaf(W - 61, 158, 0.45, -38)}${lily(W - 58, 92, 0.15, [-18, 22, -8, 14, -24, 10][i % 6], i % 2 === 1)}</g>
  ${title}${sub}${note}${tags}${stamp}
  <circle cx="${W / 2}" cy="${H - 20}" r="4.5" fill="${C.night}"/>
</g>`;
  const css = `.stamp{animation:wob 6s ease-in-out infinite;animation-delay:${(i * 0.5).toFixed(1)}s;transform-box:fill-box;transform-origin:center;opacity:.92}@keyframes wob{0%,100%{transform:rotate(0)}50%{transform:rotate(2deg)}}`;
  save(`catalog/${p.file}.svg`, svg(W, H, `${p.title.join(' ')}: ${p.sub}`, body, css));
}

function catalogHeader() {
  const W = 840, H = 120;
  const drawers = [0, 1, 2, 3, 4].map((k) => {
    const x = 470 + k * 58;
    return `<rect x="${x}" y="30" width="50" height="34" rx="3" fill="${C.panel}" stroke="${C.line}"/><rect x="${x + 15}" y="40" width="20" height="8" rx="1" fill="${C.paper}" opacity=".85"/><circle cx="${x + 25}" cy="56" r="2.6" fill="${C.gold}"/>`;
  }).join('');
  const body = `${frame(W, H)}
<text x="40" y="48" class="mono" font-size="12" letter-spacing="3" fill="${C.peach}">02 · THE CARD CATALOG</text>
<text x="40" y="82" class="serif" font-size="22" fill="${C.paper}">Things I’ve made, <tspan font-style="italic" fill="${C.peach}">filed by subject.</tspan></text>
<text x="40" y="104" class="mono" font-size="11" fill="${C.muted}">call numbers are real Dewey classes, because of course they are</text>
${drawers}
<path d="M772 64 h30 l-4 -26 h-22z" fill="${C.roseInk}"/>
<path d="M787 40 C786 28 782 20 778 12 M787 40 C790 30 796 24 802 20" fill="none" stroke="${C.stem}" stroke-width="1.8" stroke-linecap="round"/>
${lily(778, 14, 0.085, -14)}${lily(803, 19, 0.065, 20, true)}${bud(787, 40, 0.22, 4)}
<text x="616" y="88" text-anchor="middle" class="mono" font-size="10" letter-spacing="2" fill="${C.muted}">A–F · 000–999</text>`;
  save('catalog-header.svg', svg(W, H, 'The card catalog: things I have made, filed by subject', body));
}

/* ---------------- tool shelf (skills) ---------------- */
const SHELVES = [
  [['WEB', C.peach, ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap', 'PHP']],
   ['LANGUAGES', C.lav, ['Java', 'C#', 'C++', 'Python']]],
  [['BACK END & DATA', C.sky, ['Node.js', 'ASP.NET Core', 'MySQL', 'MongoDB', 'Firebase']],
   ['SECURITY & NETWORKS', C.rose, ['Packet Tracer', 'Cybersecurity', 'Data privacy']]],
  [['MOBILE & DESIGN', C.gold, ['React Native', 'Figma', 'UI/UX']],
   ['DESK DRAWER', C.sage, ['VS Code', 'GitHub', 'NetBeans', 'XAMPP', 'Antigravity']]],
];
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const ch = (v) => Math.max(0, Math.min(255, Math.round(v * f)));
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map((v) => ch(v).toString(16).padStart(2, '0')).join('');
}
function toolShelf() {
  const W = 840, rowH = 158, top = 92, H = top + SHELVES.length * rowH + 22;
  let body = `${frame(W, H)}
<text x="40" y="48" class="mono" font-size="12" letter-spacing="3" fill="${C.peach}">03 · THE TOOL SHELF</text>
<text x="40" y="76" class="serif" font-size="20" fill="${C.paper}">What I reach for, <tspan font-style="italic" fill="${C.peach}">spine out.</tspan></text>`;
  SHELVES.forEach((row, r) => {
    const base = top + r * rowH + 130;
    // measure
    const groups = row.map(([label, col, books]) => ({ label, col, books: books.map((b, k) => ({ b, w: 30 + (k % 3 === 1 ? 4 : 0), h: Math.max(78, b.length * 7.2 + 26), f: [1, 0.86, 1.08, 0.94][k % 4] })) }));
    const gap = 3, groupGap = 70;
    const total = groups.reduce((s, g) => s + g.books.reduce((a, x) => a + x.w + gap, 0), 0) + groupGap * (groups.length - 1);
    let x = (W - total) / 2;
    body += `<rect x="34" y="${base}" width="${W - 68}" height="9" rx="2" fill="${C.plank}"/><rect x="34" y="${base + 9}" width="${W - 68}" height="4" fill="${C.plankDark}"/>`;
    groups.forEach((g, gi) => {
      const gx = x;
      g.books.forEach((bk, k) => {
        const lean = gi === 1 && k === g.books.length - 1 ? `transform="rotate(8 ${x + bk.w} ${base})"` : '';
        const col = shade(g.col, bk.f);
        body += `<g ${lean}><rect x="${x}" y="${base - bk.h}" width="${bk.w}" height="${bk.h}" rx="2.5" fill="${col}"/>
<rect x="${x}" y="${base - bk.h + 8}" width="${bk.w}" height="3" fill="${C.night}" opacity=".18"/><rect x="${x}" y="${base - 14}" width="${bk.w}" height="3" fill="${C.night}" opacity=".18"/>
<text transform="translate(${x + bk.w / 2 + 4} ${base - 20}) rotate(-90)" class="mono" font-size="11" font-weight="700" fill="${C.ink}">${esc(bk.b)}</text></g>`;
        x += bk.w + gap;
      });
      // hanging label tag under the group
      const gw = x - gx - gap, lx = gx + gw / 2, tw = g.label.length * 6.4 + 18;
      body += `<line x1="${lx}" y1="${base + 13}" x2="${lx}" y2="${base + 19}" stroke="${C.muted}" stroke-width="1"/>
<rect x="${lx - tw / 2}" y="${base + 18}" width="${tw}" height="15" rx="2" fill="${C.panel}" stroke="${g.col}" stroke-width=".8"/>
<text x="${lx}" y="${base + 29}" text-anchor="middle" class="mono" font-size="9" letter-spacing="1.2" fill="${g.col}">${esc(g.label)}</text>`;
      x += groupGap - gap;
    });
    // little decorations between groups
    const midX = (W - total) / 2 + groups[0].books.reduce((a, b) => a + b.w + gap, 0) + groupGap / 2 - 2;
    if (r === 0) body += `<g><path d="M${midX} ${base - 30} C${midX - 2} ${base - 60} ${midX - 8} ${base - 80} ${midX - 10} ${base - 96} M${midX} ${base - 30} C${midX + 4} ${base - 52} ${midX + 12} ${base - 64} ${midX + 18} ${base - 72}" fill="none" stroke="${C.stem}" stroke-width="2" stroke-linecap="round"/>${leaf(midX - 1, base - 34, 0.42, -30)}${leaf(midX + 1, base - 40, 0.36, 34)}${lily(midX - 10, base - 98, 0.12, -12)}${lily(midX + 19, base - 74, 0.085, 24, true)}<path d="M${midX - 13} ${base} l3 -32 h20 l3 32z" fill="${C.paper}" opacity=".92"/><path d="M${midX - 10} ${base - 32} h20" stroke="${C.night}" stroke-opacity=".15"/></g>`;
    if (r === 1) body += `<g><rect x="${midX - 12}" y="${base - 26}" width="24" height="26" rx="4" fill="${C.paper}"/><path d="M${midX + 12} ${base - 20} q10 0 10 8 q0 8 -10 8" fill="none" stroke="${C.paper}" stroke-width="3"/><path class="steam" d="M${midX - 4} ${base - 32} q-4 -6 0 -12 q4 -6 0 -12 M${midX + 4} ${base - 34} q-4 -6 0 -12" stroke="${C.muted}" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>`;
    if (r === 2) body += `<g><circle cx="${midX}" cy="${base - 16}" r="16" fill="${C.ink}"/><circle cx="${midX}" cy="${base - 16}" r="12" fill="${C.paper}"/><line x1="${midX}" y1="${base - 16}" x2="${midX}" y2="${base - 25}" stroke="${C.ink}" stroke-width="1.6"/><line x1="${midX}" y1="${base - 16}" x2="${midX + 6}" y2="${base - 14}" stroke="${C.ink}" stroke-width="1.6"/></g>`;
  });
  const css = `.steam{animation:steam 3s ease-in-out infinite}@keyframes steam{0%,100%{opacity:.2;transform:translateY(2px)}50%{opacity:.9;transform:translateY(-2px)}}`;
  save('tool-shelf.svg', svg(W, H, 'Tool shelf: HTML, CSS, JavaScript, React, Bootstrap, PHP, Java, C#, C++, Python, Node.js, ASP.NET Core, MySQL, MongoDB, Firebase, Packet Tracer, cybersecurity, data privacy, React Native, Figma, UI/UX, VS Code, GitHub, NetBeans, XAMPP, Antigravity', body, css));
}

/* ---------------- reading log (contributions) ---------------- */
async function fetchDays() {
  const res = await fetch(`https://github.com/users/${USER}/contributions`, { headers: { 'User-Agent': 'profile-readme-builder' } });
  if (!res.ok) throw new Error('contributions page: HTTP ' + res.status);
  const html = await res.text();
  const byId = {};
  for (const m of html.matchAll(/<td[^>]*?data-date="(\d{4}-\d{2}-\d{2})"[^>]*?id="(contribution-day-component-(\d+)-(\d+))"/g))
    byId[m[2]] = { date: m[1], row: +m[3], col: +m[4], count: 0 };
  for (const m of html.matchAll(/<tool-tip[^>]*?for="(contribution-day-component-\d+-\d+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = m[2].match(/^(\d[\d,]*) contribution/);
    if (byId[m[1]]) byId[m[1]].count = n ? +n[1].replace(/,/g, '') : 0;
  }
  const days = Object.values(byId).sort((a, b) => a.date.localeCompare(b.date));
  if (!days.length) throw new Error('no contribution days parsed; GitHub markup may have changed');
  return days;
}
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const fmt = (d) => { const [y, m, day] = d.split('-'); return `${+day} ${MONTHS[+m - 1]} ${y}`; };

async function readingLog() {
  const days = await fetchDays();
  const weeks = [];
  for (const d of days) (weeks[d.col] ||= { days: [], count: 0 }).days.push(d), (weeks[d.col].count += d.count);
  const W = 840, H = 330, shelfY = 236, x0 = 36;
  const n = weeks.length, slot = (W - 2 * x0) / n, bw = Math.max(6, slot - 2.2);
  const max = Math.max(1, ...weeks.map((w) => w.count));
  const total = days.reduce((s, d) => s + d.count, 0);
  const active = days.filter((d) => d.count > 0).length;
  let streak = 0, best = 0;
  for (const d of days) { streak = d.count ? streak + 1 : 0; best = Math.max(best, streak); }
  const bi = weeks.reduce((b, w, i) => (w.count > weeks[b].count ? i : b), 0);
  const pal = [C.lav, C.sky, C.peach, C.rose, C.gold];

  let books = '', months = '', lastMonth = -1, lastX = -99;
  weeks.forEach((w, i) => {
    const x = x0 + i * slot + (slot - bw) / 2;
    const m = +w.days[0].date.slice(5, 7) - 1;
    if (m !== lastMonth && i < n - 1 && x - lastX > 34) { lastX = x; months += `<text x="${x}" y="${shelfY + 30}" class="mono" font-size="9.5" letter-spacing="1" fill="${C.muted}">${MONTHS[m]}</text>`; lastMonth = m; }
    if (!w.count) { books += `<rect x="${x}" y="${shelfY - 22}" width="${bw}" height="22" rx="1.5" fill="none" stroke="${C.line}" stroke-width="1" stroke-dasharray="2 2"/>`; return; }
    const t = Math.pow(w.count / max, 0.55);
    const h = 34 + t * 116;
    const col = pal[Math.min(4, Math.floor(t * 5))];
    books += `<g class="b" style="animation-delay:${(i * 0.025).toFixed(2)}s"><rect x="${x}" y="${shelfY - h}" width="${bw}" height="${h}" rx="1.5" fill="${col}"><title>${fmt(w.days[0].date)}: ${w.count} contributions</title></rect><rect x="${x}" y="${shelfY - h + 6}" width="${bw}" height="2" fill="${C.night}" opacity=".2"/><rect x="${x}" y="${shelfY - 10}" width="${bw}" height="2" fill="${C.night}" opacity=".2"/></g>`;
    if (i === bi) {
      const bx = x + bw / 2;
      books += `<path d="M${bx} ${shelfY - h} v-12" stroke="${C.stem}" stroke-width="1.6"/>${lily(bx, shelfY - h - 16, 0.06, 10)}`;
    }
  });
  const bx = x0 + bi * slot + slot / 2;
  const labelRight = bx > W / 2;
  const callout = `<text x="${labelRight ? bx - 12 : bx + 12}" y="${Math.max(94, shelfY - 34 - Math.pow(weeks[bi].count / max, 0.55) * 116 - 10)}" text-anchor="${labelRight ? 'end' : 'start'}" class="hand" font-size="12" fill="${C.peach}">busiest week · ${weeks[bi].count} ✦</text>`;
  const updated = new Date().toISOString().slice(0, 10);
  const stats = [
    [total.toLocaleString('en-US'), 'contributions'], [active, 'active days'], [best, 'longest streak, days'], [fmt(weeks[bi].days[0].date).slice(0, -5), 'busiest week'],
  ];
  const statSvg = stats.map(([v, l], k) => `<text x="${40 + k * 196}" y="${H - 32}" class="serif" font-size="20" fill="${C.paper}">${esc(v)}</text><text x="${40 + k * 196}" y="${H - 14}" class="mono" font-size="9.5" letter-spacing="1.5" fill="${C.muted}">${esc(l.toUpperCase())}</text>`).join('');
  const body = `${frame(W, H)}
<text x="40" y="44" class="mono" font-size="12" letter-spacing="3" fill="${C.peach}">04 · THE READING LOG</text>
<text x="${W - 40}" y="44" text-anchor="end" class="mono" font-size="10" letter-spacing="1.5" fill="${C.muted}">● RESHELVED ${fmt(updated)}</text>
<text x="40" y="66" class="serif" font-size="13" font-style="italic" fill="${C.soft}">one book per week of the past year · the busier the week, the thicker the chapter</text>
${books}${callout}
<rect x="28" y="${shelfY}" width="${W - 56}" height="8" rx="2" fill="${C.plank}"/><rect x="28" y="${shelfY + 8}" width="${W - 56}" height="3" fill="${C.plankDark}"/>
${months}
<line x1="40" y1="${H - 62}" x2="${W - 40}" y2="${H - 62}" stroke="${C.line}" stroke-dasharray="3 5"/>
${statSvg}`;
  const css = ``;
  save('reading-log.svg', svg(W, H, `Reading log: ${total} contributions in the last year, ${active} active days, longest streak ${best} days`, body, css));
}

/* ---------------- footer ---------------- */
function footer() {
  const W = 840, H = 190;
  const body = `${frame(W, H)}
<path d="M700 96 C700 80 694 66 690 52 M702 96 C706 82 716 72 726 66" fill="none" stroke="${C.stem}" stroke-width="2" stroke-linecap="round"/>
${leaf(701, 94, 0.38, -34)}${bud(704, 96, 0.3, 28)}
<g class="float">${lily(690, 48, 0.13, -10)}${lily(727, 64, 0.09, 22, true)}</g>
<path class="tw" d="M760 70 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="${C.gold}"/>
<path class="tw2" d="M650 40 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z" fill="${C.lav}"/>
<rect x="640" y="140" width="130" height="16" rx="2" fill="${C.lav}"/>
<rect x="650" y="124" width="110" height="16" rx="2" fill="${C.peach}"/>
<rect x="660" y="108" width="96" height="16" rx="2" fill="${C.sky}"/>
<rect x="666" y="96" width="80" height="12" rx="2" fill="${C.rose}"/>
<path d="M730 108 v26 l5 -5 5 5 v-26z" fill="${C.roseInk}"/>
<rect x="600" y="156" width="210" height="6" rx="2" fill="${C.plank}"/>
<text x="40" y="52" class="mono" font-size="12" letter-spacing="3" fill="${C.peach}">05 · RETURN SLIP</text>
<text x="40" y="92" class="serif" font-size="24" fill="${C.paper}">That’s it for this chapter, <tspan font-style="italic" fill="${C.peach}">for now.</tspan></text>
<text x="40" y="122" class="serif" font-size="14.5" fill="${C.soft}">Thanks for browsing the archive. If something here sparked an idea,</text>
<text x="40" y="142" class="serif" font-size="14.5" fill="${C.soft}">I’d love to hear it. Notes are always welcome at the front desk.</text>
<text x="40" y="170" class="mono" font-size="10" letter-spacing="2" fill="${C.muted}">TO BE CONTINUED…</text>`;
  const css = `.float{animation:fl 6s ease-in-out infinite}@keyframes fl{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
  .tw{animation:tw 3s ease-in-out infinite}.tw2{animation:tw 4s ease-in-out infinite 1s}@keyframes tw{0%,100%{opacity:.3}50%{opacity:1}}`;
  save('return-slip.svg', svg(W, H, 'Return slip: that is it for this chapter, for now', body, css));
}

const only = process.argv[2];
if (!only || only === 'static') { tabs(); catalogHeader(); PROJECTS.forEach(card); toolShelf(); footer(); }
if (!only || only === 'log') await readingLog();
