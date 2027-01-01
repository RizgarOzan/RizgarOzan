import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';
import * as simpleIcons from 'simple-icons';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CONFIG_PATH = path.join(__dirname, 'config.json');
const DATA_PATH = path.join(__dirname, 'data', 'github.json');
const CARDS_DIR = path.join(__dirname, 'cards');
const README_PATH = path.join(ROOT, 'README.md');
const PREVIEW_PATH = path.join(ROOT, 'preview.html');

const FONT_DIR = path.join(ROOT, 'node_modules', '@fontsource', 'jetbrains-mono', 'files');

const CUSTOM_ICONS = {
  'custom:csharp': {
    viewBox: '0 0 24 24',
    svg: `<path fill="currentColor" d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2zm-1.1 14.3c-2.6 0-4.5-1.8-4.5-4.3s1.9-4.3 4.5-4.3c1.6 0 2.9.7 3.6 1.9l-1.7 1c-.4-.7-1.1-1.1-1.9-1.1-1.4 0-2.4 1-2.4 2.5s1 2.5 2.4 2.5c.8 0 1.5-.4 1.9-1.1l1.7 1c-.7 1.2-2 1.9-3.6 1.9zm5.1-4.8h1.1v-1.1h1v1.1h1.1v1h-1.1v1.2h1.1v1h-1.1v1.1h-1v-1.1H16v1.1h-1v-1.1h-1.1v-1H15v-1.2h-1.1v-1H15v-1.1h1v1.1zm0 1v1.2h1.1v-1.2H16z"/>`
  },
  'custom:java': {
    viewBox: '0 0 24 24',
    svg: `<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M7 17h9a3 3 0 0 0 0-6h-1M6 17c0 2.2 2.2 3.5 5.5 3.5S17 19.2 17 17M5 21h13M10 4c0 1.8 2 1.8 2 3.6M13.5 3.5c0 1.8 2 1.8 2 3.6M7 11h9v4a4 4 0 0 1-4 4h-1a4 4 0 0 1-4-4v-4z"/>`
  },
  'custom:azure': {
    viewBox: '0 0 24 24',
    svg: `<path fill="currentColor" d="M13.05 3.24L6.56 18.05a.5.5 0 0 1-.46.3H2.45a.45.45 0 0 1-.41-.63L8.7 3.53a.55.55 0 0 1 .5-.32h3.44c.33 0 .54.34.41.63zm1.16 2.1l7.72 13.78a.45.45 0 0 1-.39.67H9.67a.42.42 0 0 1-.3-.72l4.57-4.53a.5.5 0 0 0 .06-.62l-2.16-3.44 1.98-5.14a.24.24 0 0 1 .39 0z"/>`
  },
  'custom:globe': {
    viewBox: '0 0 24 24',
    svg: `<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.9"/><path fill="none" stroke="currentColor" stroke-width="1.7" d="M3.5 12h17M12 3c2.7 2.6 4.2 5.6 4.2 9s-1.5 6.4-4.2 9c-2.7-2.6-4.2-5.6-4.2-9S9.3 5.6 12 3z"/>`
  },
  'custom:file': {
    viewBox: '0 0 24 24',
    svg: `<path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"/><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M14 3v5h5M9 13h6M9 17h4"/>`
  },
  'custom:linkedin': {
    viewBox: '0 0 24 24',
    svg: `<path fill="currentColor" d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/>`
  },
  'custom:mail': {
    viewBox: '0 0 24 24',
    svg: `<rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" d="M4 7l8 6 8-6"/>`
  }
};

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function shortHash(text) {
  return crypto.createHash('sha1').update(text).digest('hex').slice(0, 7);
}

function fmtNum(n) {
  return Number(n || 0).toLocaleString('en-US');
}

function fmtShortDate(iso) {
  if (!iso) return '—';
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${months[(m || 1) - 1]} ${d}, ${y}`;
}

function fmtRange(start, end) {
  if (!start || !end) return 'no active streak';
  const [sy, sm, sd] = start.split('-').map(Number);
  const [ey, em, ed] = end.split('-').map(Number);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  if (sy === ey) {
    return `${months[sm - 1]} ${sd} - ${months[em - 1]} ${ed}, ${ey}`;
  }
  return `${months[sm - 1]} ${sd}, ${sy} - ${months[em - 1]} ${ed}, ${ey}`;
}

function buildSampleData(username) {
  const weeks = [];
  const base = new Date('2026-01-04T00:00:00Z');
  for (let w = 0; w < 52; w++) {
    const contributionDays = [];
    for (let d = 0; d < 7; d++) {
      const dt = new Date(base.getTime() + (w * 7 + d) * 86400000);
      const iso = dt.toISOString().slice(0, 10);
      const inStreak = w >= 28 && w <= 35;
      const count = inStreak ? ((w + d) % 4) + 2 : (w * 7 + d) % 3 === 0 ? (w + d) % 5 : 0;
      contributionDays.push({ contributionCount: count, date: iso, weekday: d });
    }
    weeks.push({ contributionDays });
  }
  return {
    sample: true,
    username,
    stats: {
      commits: 640,
      prs: 85,
      externalMergedPrs: 60,
      externalRepos: 20,
      issues: 32,
      stars: 18,
      repos: 24,
      followers: 15
    },
    languages: [
      { name: 'Python', size: 52 },
      { name: 'C#', size: 18 },
      { name: 'TypeScript', size: 14 },
      { name: 'C++', size: 9 },
      { name: 'Go', size: 4 },
      { name: 'Java', size: 3 }
    ],
    calendar: {
      totalContributions: 920,
      weeks,
      longestStreak: { count: 56, start: '2026-07-19', end: '2026-09-12' },
      currentStreak: { count: 4, start: '2026-12-13', end: '2026-12-16' }
    }
  };
}

let fontBuffers = null;
async function loadFontBuffers() {
  if (fontBuffers) return fontBuffers;
  const [latin400, latinExt400, latin700, latinExt700] = await Promise.all([
    fs.readFile(path.join(FONT_DIR, 'jetbrains-mono-latin-400-normal.woff2')),
    fs.readFile(path.join(FONT_DIR, 'jetbrains-mono-latin-ext-400-normal.woff2')),
    fs.readFile(path.join(FONT_DIR, 'jetbrains-mono-latin-700-normal.woff2')),
    fs.readFile(path.join(FONT_DIR, 'jetbrains-mono-latin-ext-700-normal.woff2'))
  ]);
  fontBuffers = { latin400, latinExt400, latin700, latinExt700 };
  return fontBuffers;
}

async function buildFontFaceCss(svgBodyText) {
  const bufs = await loadFontBuffers();
  const uniqueChars = [...new Set(svgBodyText.replace(/<[^>]+>/g, ' '))].join('') + ' 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz.-_:/()[]%#';
  const hasExtended = /[^\u0000-\u00ff]/.test(uniqueChars);

  const [sub400, sub700] = await Promise.all([
    subsetFont(bufs.latin400, uniqueChars, { targetFormat: 'woff2' }),
    subsetFont(bufs.latin700, uniqueChars, { targetFormat: 'woff2' })
  ]);

  let rules = `
@font-face {
  font-family: 'JBMono';
  font-style: normal;
  font-weight: 400;
  src: url(data:font/woff2;base64,${Buffer.from(sub400).toString('base64')}) format('woff2');
}
@font-face {
  font-family: 'JBMono';
  font-style: normal;
  font-weight: 700;
  src: url(data:font/woff2;base64,${Buffer.from(sub700).toString('base64')}) format('woff2');
}`;

  if (hasExtended) {
    const [ext400, ext700] = await Promise.all([
      subsetFont(bufs.latinExt400, uniqueChars, { targetFormat: 'woff2' }),
      subsetFont(bufs.latinExt700, uniqueChars, { targetFormat: 'woff2' })
    ]);
    rules += `
@font-face {
  font-family: 'JBMonoExt';
  font-style: normal;
  font-weight: 400;
  src: url(data:font/woff2;base64,${Buffer.from(ext400).toString('base64')}) format('woff2');
}
@font-face {
  font-family: 'JBMonoExt';
  font-style: normal;
  font-weight: 700;
  src: url(data:font/woff2;base64,${Buffer.from(ext700).toString('base64')}) format('woff2');
}`;
  }

  return rules;
}

function getIconMarkup(item, color, x, y, size = 26) {
  if (item.icon && CUSTOM_ICONS[item.icon]) {
    const ic = CUSTOM_ICONS[item.icon];
    const scale = (size / 24).toFixed(4);
    return `<g transform="translate(${x}, ${y}) scale(${scale})" style="color:${color}">${ic.svg}</g>`;
  }
  if (item.slug) {
    const key = 'si' + item.slug.charAt(0).toUpperCase() + item.slug.slice(1);
    const found = simpleIcons[key] || Object.values(simpleIcons).find((v) => v?.slug === item.slug);
    if (found?.path) {
      const scale = (size / 24).toFixed(4);
      return `<g transform="translate(${x}, ${y}) scale(${scale})"><path fill="${color}" d="${found.path}"/></g>`;
    }
  }
  const scale = (size / 24).toFixed(4);
  return `<g transform="translate(${x}, ${y}) scale(${scale})"><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="${color}" stroke-width="2"/><rect x="8" y="8" width="8" height="8" rx="1.5" fill="${color}"/></g>`;
}

function renderCardHeader({ width, title, command, palette, isSample = false, rightNote = '' }) {
  const sq = palette.squares;
  let rightX = width - 36;
  let sampleMarkup = '';
  if (isSample) {
    const pillW = 104;
    rightX -= pillW + 14;
    sampleMarkup = `
      <rect x="${width - 36 - pillW}" y="22" width="${pillW}" height="22" rx="6" fill="${palette.bgElevated}" stroke="${palette.cassetteGold}" stroke-width="1"/>
      <text x="${width - 36 - pillW / 2}" y="37" text-anchor="middle" class="mono" font-size="11" font-weight="700" fill="${palette.cassetteGold}">Sample data</text>
    `;
  }
  const noteMarkup = rightNote
    ? `<text x="${rightX - 56}" y="38" text-anchor="end" class="mono" font-size="12.5" fill="${palette.textSecondary}">${esc(rightNote)}</text>`
    : '';

  const titleWidth = title.length * 11.2;
  const cmdX = 56 + titleWidth + 12;

  return `
    <g class="hdr">
      <rect x="36" y="27" width="11" height="11" rx="2.5" fill="${palette.visorRed}"/>
      <text x="56" y="38" class="mono" font-size="17" font-weight="700" fill="${palette.text}">${esc(title)}</text>
      <text x="${cmdX.toFixed(1)}" y="38" class="mono" font-size="13.5" fill="${palette.textMuted}">${esc(command)}</text>
      ${noteMarkup}
      <rect class="hb hb1" x="${rightX - 42}" y="28" width="10" height="10" rx="2" fill="${sq[2]}"/>
      <rect class="hb hb2" x="${rightX - 28}" y="28" width="10" height="10" rx="2" fill="${sq[3]}"/>
      <rect class="hb hb3" x="${rightX - 14}" y="28" width="10" height="10" rx="2" fill="${sq[4]}"/>
      ${sampleMarkup}
      <line x1="36" y1="56" x2="${width - 36}" y2="56" stroke="${palette.borderSubtle}" stroke-width="1"/>
    </g>
  `;
}

/**
 * Generates staggered CSS keyframe rules where:
 * - Default element state = finished (100% visible, transform: none)
 * - Cycle (12s-14s): quick clear at 0-3%, staggered entrance at (3+d)%..(10+d)%, solid hold until 95%, soft clear at 98-100%.
 * - prefers-reduced-motion disables all animations cleanly, leaving resting finished state.
 */
/**
 * Generates one-shot staggered CSS entrance rules:
 * - Plays once smoothly on load (never erases text while someone is reading)
 * - Resting state = finished (100% visible, transform: none)
 * - prefers-reduced-motion disables all animations cleanly
 */
function staggeredPopKeyframes(count, maxSpreadPct = 24, extraTransform = 'scale(0.88)') {
  const maxDelaySec = (maxSpreadPct / 22).toFixed(3);
  let css = `
@keyframes popIn {
  from { opacity: 0; transform: ${extraTransform}; }
  to { opacity: 1; transform: none; }
}`;
  for (let i = 0; i < count; i++) {
    const delay = (0.06 + (count > 1 ? (i / (count - 1)) * Number(maxDelaySec) : 0)).toFixed(3);
    css += `\n.e${i} { animation: popIn 0.5s cubic-bezier(0.23, 1, 0.32, 1) ${delay}s 1 both; }`;
  }
  return css;
}

async function wrapSvg({ width, height, title, palette, css, body }) {
  const fontFaces = await buildFontFaceCss(body + ' ' + title);
  const baseCss = `
${fontFaces}
.mono { font-family: 'JBMono', 'JBMonoExt', ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace; }
.pop { transform-box: fill-box; transform-origin: center; }
.line-grow { transform-box: fill-box; transform-origin: top center; }
@keyframes pulseSq {
  0%, 100% { opacity: 0.45; }
  50% { opacity: 1; }
}
.hb1 { animation: pulseSq 2.4s ease-in-out infinite; }
.hb2 { animation: pulseSq 2.4s ease-in-out 0.4s infinite; }
.hb3 { animation: pulseSq 2.4s ease-in-out 0.8s infinite; }
${css}
@media (prefers-reduced-motion: reduce) {
  .pop, .line-grow, .hb1, .hb2, .hb3,
  [class^="e"], [class*=" e"],
  [class^="st"], [class*=" st"],
  [class^="fb"], [class*=" fb"],
  [class^="seg"], [class*=" seg"] {
    animation: none !important;
    transition: none !important;
    opacity: 1 !important;
  }
}
`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}">
  <title>${esc(title)}</title>
  <style>${baseCss}</style>
  <rect x="1" y="1" width="${width - 2}" height="${height - 2}" rx="16" fill="${palette.bg}" stroke="${palette.border}" stroke-width="1.5"/>
  ${body}
</svg>
`;
}

// 1. ABOUT CARD (git log --graph)
async function renderAboutCard(config, data, mode) {
  const palette = config.theme[mode];
  const width = 1280;
  const rows = config.about.map((item) => ({
    ...item,
    resolvedMessage: item.message
      .replace('{{EXT_PRS}}', String(data.stats.externalMergedPrs ?? 0))
      .replace('{{EXT_REPOS}}', String(data.stats.externalRepos ?? 0))
  }));
  const rowH = 44;
  const startY = 86;
  const height = startY + rows.length * rowH + 22;

  let css = staggeredPopKeyframes(rows.length, 24, 'translateX(-6px)');
  css += `
@keyframes segGrow {
  from { opacity: 0; transform: scaleY(0.15); }
  to { opacity: 1; transform: scaleY(1); }
}`;
  for (let i = 0; i < rows.length - 1; i++) {
    const d = (0.14 + (i / Math.max(1, rows.length - 1)) * 1.05).toFixed(3);
    css += `\n.seg${i} { animation: segGrow 0.45s cubic-bezier(0.23, 1, 0.32, 1) ${d}s 1 both; }`;
  }

  let graphLines = '';
  for (let i = 0; i < rows.length - 1; i++) {
    const y1 = startY + i * rowH + 6;
    const y2 = startY + (i + 1) * rowH - 6;
    graphLines += `<rect class="line-grow seg${i}" x="46.75" y="${y1}" width="2.5" height="${y2 - y1}" rx="1" fill="${palette.accent}"/>`;
  }

  let rowMarkup = '';
  rows.forEach((row, i) => {
    const cy = startY + i * rowH;
    const hash = shortHash(row.resolvedMessage);
    const nodeMarkup = row.head
      ? `<rect x="41.5" y="${cy - 6.5}" width="13" height="13" rx="3.5" fill="${palette.bg}" stroke="${palette.visorRed}" stroke-width="2.4"/>
         <rect class="hb1" x="45.5" y="${cy - 2.5}" width="5" height="5" rx="1" fill="${palette.visorRed}"/>`
      : `<rect x="42.5" y="${cy - 5.5}" width="11" height="11" rx="2.5" fill="${palette.squares[Math.max(2, 4 - (i % 3))]}"/>`;

    const headLabel = row.head ? `(HEAD -> main) ` : '';
    const msgX = row.head ? 148 + headLabel.length * 8.7 : 148;

    rowMarkup += `
      <g class="e${i}">
        ${nodeMarkup}
        <text x="72" y="${cy + 5}" class="mono" font-size="14" fill="${palette.textMuted}">${hash}</text>
        ${row.head ? `<text x="148" y="${cy + 5}" class="mono" font-size="14" font-weight="700" fill="${palette.cassetteGold}">${esc(headLabel)}</text>` : ''}
        <text x="${msgX.toFixed(1)}" y="${cy + 5}" class="mono" font-size="14.5" font-weight="${row.head ? '700' : '400'}" fill="${palette.text}">${esc(row.resolvedMessage)}</text>
        <text x="${width - 36}" y="${cy + 5}" text-anchor="end" class="mono" font-size="13.5" fill="${palette.textSecondary}">${esc(row.date)}</text>
      </g>
    `;
  });

  const body = `
    ${renderCardHeader({ width, title: 'about', command: 'git log --graph --oneline', palette })}
    ${graphLines}
    ${rowMarkup}
  `;

  return wrapSvg({
    width,
    height,
    title: 'About Rızgar Ozan — git log history',
    palette,
    css,
    body
  });
}

// 2. STACK CARD (8 square tiles per row)
async function renderStackCard(config, mode) {
  const palette = config.theme[mode];
  const width = 1280;
  const cols = 8;
  const items = config.stack;
  const rows = Math.ceil(items.length / cols);
  const padX = 36;
  const gap = 16;
  const tileW = (width - padX * 2 - gap * (cols - 1)) / cols; // 137px
  const tileH = 112;
  const startY = 76;
  const height = startY + rows * tileH + (rows - 1) * gap + 28;

  const waveCount = cols + rows;
  const css = staggeredPopKeyframes(items.length, 28, 'scale(0.88) translateY(5px)');

  const orderIndices = items
    .map((_, idx) => ({ idx, score: (idx % cols) + Math.floor(idx / cols) * 1.5 }))
    .sort((a, b) => a.score - b.score);
  const animMap = new Map();
  orderIndices.forEach((entry, rank) => animMap.set(entry.idx, rank));

  let tiles = '';
  items.forEach((item, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = padX + col * (tileW + gap);
    const y = startY + row * (tileH + gap);
    const animIdx = animMap.get(idx) ?? idx;
    const iconColor = idx % 4 === 0 ? palette.accentBright : idx % 4 === 1 ? palette.accent : idx % 4 === 2 ? palette.cassetteGold : palette.text;
    const cornerSq = palette.squares[2 + (idx % 3)];

    tiles += `
      <g class="pop e${animIdx}">
        <rect x="${x.toFixed(1)}" y="${y}" width="${tileW.toFixed(1)}" height="${tileH}" rx="12" fill="${palette.bgElevated}" stroke="${palette.borderSubtle}" stroke-width="1.2"/>
        <rect x="${(x + tileW - 17).toFixed(1)}" y="${y + 9}" width="8" height="8" rx="2" fill="${cornerSq}"/>
        ${getIconMarkup(item, iconColor, (x + tileW / 2 - 15).toFixed(1), y + 24, 30)}
        <text x="${(x + tileW / 2).toFixed(1)}" y="${y + 88}" text-anchor="middle" class="mono" font-size="12.5" font-weight="700" fill="${palette.text}">${esc(item.name)}</text>
      </g>
    `;
  });

  const body = `
    ${renderCardHeader({
      width,
      title: 'stack',
      command: `ls ~/stack | wc -l  ${items.length}`,
      palette
    })}
    ${tiles}
  `;

  return wrapSvg({
    width,
    height,
    title: `Tech Stack: ${items.map((i) => i.name).join(', ')}`,
    palette,
    css,
    body
  });
}

// 3. STATS CARD (half-width 630x360, towers of stacked blocks on log scale)
async function renderStatsCard(config, data, mode) {
  const palette = config.theme[mode];
  const width = 630;
  const height = 360;

  const metrics = [
    { label: 'commits', value: data.stats.commits ?? 0 },
    { label: 'merged PRs', value: data.stats.prs ?? 0 },
    { label: 'OSS PRs', value: data.stats.externalMergedPrs ?? 0, goldTop: true },
    { label: 'OSS repos', value: data.stats.externalRepos ?? 0 },
    { label: 'own repos', value: data.stats.repos ?? 0 }
  ];

  const maxBlocks = 10;
  const maxLog = Math.max(...metrics.map((m) => Math.log10((m.value || 0) + 1)), 1);

  const colAreaX = 44;
  const colAreaW = width - 88;
  const colStep = colAreaW / metrics.length;
  const blockW = 62;
  const blockH = 15;
  const blockGap = 5;
  const baseBottomY = 294;

  // Build animation steps across all filled blocks + labels
  let animCounter = 0;
  const animItems = [];
  metrics.forEach((m, cIdx) => {
    const ratio = m.value > 0 ? Math.log10(m.value + 1) / maxLog : 0;
    const filled = m.value > 0 ? Math.max(2, Math.round(ratio * maxBlocks)) : 0;
    m.filled = Math.min(maxBlocks, filled);
    m.blockAnims = [];
    for (let b = 0; b < m.filled; b++) {
      m.blockAnims.push(animCounter++);
    }
    m.labelAnim = animCounter++;
    animItems.push(m);
  });

  const css = staggeredPopKeyframes(Math.max(1, animCounter), 26, 'translateY(-12px)');

  let towersMarkup = '';
  metrics.forEach((m, cIdx) => {
    const cx = colAreaX + cIdx * colStep + colStep / 2;
    const bx = cx - blockW / 2;

    for (let b = 0; b < maxBlocks; b++) {
      const by = baseBottomY - (b + 1) * (blockH + blockGap) + blockGap;
      if (b >= m.filled) {
        towersMarkup += `<rect x="${bx.toFixed(1)}" y="${by}" width="${blockW}" height="${blockH}" rx="3.5" fill="${palette.squares[0]}" opacity="0.55"/>`;
      } else {
        const level = Math.min(4, 1 + Math.floor(((b + 1) / Math.max(1, m.filled)) * 3.4));
        const fill = m.goldTop && b === m.filled - 1 ? palette.cassetteGold : palette.squares[level];
        const aIdx = m.blockAnims[b];
        towersMarkup += `<rect class="e${aIdx}" x="${bx.toFixed(1)}" y="${by}" width="${blockW}" height="${blockH}" rx="3.5" fill="${fill}"/>`;
      }
    }

    const topBlockY = baseBottomY - m.filled * (blockH + blockGap) + blockGap;
    const numY = Math.max(82, topBlockY - 10);
    towersMarkup += `
      <text class="mono e${m.labelAnim}" x="${cx.toFixed(1)}" y="${numY}" text-anchor="middle" font-size="16" font-weight="700" fill="${palette.text}">${esc(fmtNum(m.value))}</text>
      <text x="${cx.toFixed(1)}" y="324" text-anchor="middle" class="mono" font-size="13.5" fill="${palette.textSecondary}">${esc(m.label)}</text>
    `;
  });

  const rightNote = data.stats.issues
    ? `${fmtNum(data.stats.issues)} issues`
    : '';

  const body = `
    ${renderCardHeader({
      width,
      title: 'stats',
      command: 'log10 towers',
      palette,
      isSample: data.sample,
      rightNote
    })}
    ${towersMarkup}
  `;

  return wrapSvg({
    width,
    height,
    title: `GitHub Stats: ${metrics.map((m) => `${fmtNum(m.value)} ${m.label}`).join(', ')}`,
    palette,
    css,
    body
  });
}

// 4. LANGUAGES CARD (half-width 630x360, 10x10 = 100 squares where 1 square = 1%)
function computeLanguageShares(rawLangsInput, mode) {
  const ignored = new Set(['HTML', 'CSS', 'ShaderLab', 'HLSL', 'GLSL', 'Batchfile', 'PowerShell', 'Shell', 'Makefile', 'Dockerfile', 'Bicep']);
  const rawLangs = rawLangsInput.filter((l) => !ignored.has(l.name));
  const paletteColorsDark = ['#3F72E9', '#78B3FF', '#EEA838', '#DD343B', '#2DD4BF', '#818CF8', '#F97316'];
  const paletteColorsLight = ['#2557D6', '#4E86F7', '#D9820B', '#C9262E', '#0D9488', '#4F46E5', '#EA580C'];
  const colors = mode === 'dark' ? paletteColorsDark : paletteColorsLight;

  const top = rawLangs.slice(0, 7);
  const restSize = rawLangs.slice(7).reduce((s, l) => s + l.size, 0);
  const totalAll = rawLangs.reduce((s, l) => s + l.size, 0) || 1;
  const entries = [...top.map((l) => ({ name: l.name, size: l.size }))];
  if (restSize / totalAll >= 0.01) {
    entries.push({ name: 'Other', size: restSize });
  }

  const total = entries.reduce((s, e) => s + e.size, 0) || 1;
  const exact = entries.map((e, i) => {
    const rawPct = (e.size / total) * 100;
    const floor = Math.max(e.size > 0 ? 1 : 0, Math.floor(rawPct));
    return {
      name: e.name,
      exact: rawPct,
      pct: floor,
      rem: rawPct - Math.floor(rawPct),
      color: colors[i % colors.length]
    };
  });

  let sum = exact.reduce((s, e) => s + e.pct, 0);
  if (sum < 100) {
    const byRem = [...exact].sort((a, b) => b.rem - a.rem);
    let idx = 0;
    while (sum < 100) {
      byRem[idx % byRem.length].pct += 1;
      sum += 1;
      idx += 1;
    }
  } else if (sum > 100) {
    const byLargest = [...exact].sort((a, b) => b.pct - a.pct);
    let idx = 0;
    while (sum > 100) {
      if (byLargest[idx % byLargest.length].pct > 1) {
        byLargest[idx % byLargest.length].pct -= 1;
        sum -= 1;
      }
      idx += 1;
    }
  }

  return exact.filter((e) => e.pct > 0);
}

async function renderLanguagesCard(config, data, mode) {
  const palette = config.theme[mode];
  const width = 630;
  const height = 360;

  const shares = computeLanguageShares(data.languages, mode);
  const cellColors = [];
  for (const s of shares) {
    for (let k = 0; k < s.pct; k++) cellColors.push(s.color);
  }
  while (cellColors.length < 100) cellColors.push(palette.squares[0]);

  // Group into 25 diagonal animation buckets so SVG CSS stays tiny & ultra-smooth
  const bucketCount = 25;
  const css = staggeredPopKeyframes(bucketCount, 28, 'scale(0.82)');

  const gridX = 38;
  const gridY = 82;
  const sqSize = 20;
  const sqGap = 5;

  let gridMarkup = '';
  for (let idx = 0; idx < 100; idx++) {
    const r = Math.floor(idx / 10);
    const c = idx % 10;
    const x = gridX + c * (sqSize + sqGap);
    const y = gridY + r * (sqSize + sqGap);
    const bucket = Math.min(bucketCount - 1, Math.floor(((r * 10 + c) / 100) * bucketCount));
    gridMarkup += `<rect class="pop e${bucket}" x="${x}" y="${y}" width="${sqSize}" height="${sqSize}" rx="4" fill="${cellColors[idx]}"/>`;
  }

  const legX = 318;
  const legStartY = 95;
  const legStep = Math.min(36, Math.floor(236 / Math.max(1, shares.length)));
  let legendMarkup = '';
  shares.forEach((s, i) => {
    const ly = legStartY + i * legStep;
    const b = Math.min(bucketCount - 1, i * 3);
    legendMarkup += `
      <g class="e${b}">
        <rect x="${legX}" y="${ly - 11}" width="13" height="13" rx="3" fill="${s.color}"/>
        <text x="${legX + 22}" y="${ly}" class="mono" font-size="14" font-weight="700" fill="${palette.text}">${esc(s.name)}</text>
        <text x="${width - 36}" y="${ly}" text-anchor="end" class="mono" font-size="14" fill="${palette.textSecondary}">${s.pct}%</text>
      </g>
    `;
  });

  const body = `
    ${renderCardHeader({
      width,
      title: 'languages',
      command: '100 squares · 1% each',
      palette,
      isSample: data.sample
    })}
    ${gridMarkup}
    ${legendMarkup}
  `;

  return wrapSvg({
    width,
    height,
    title: `Languages: ${shares.map((s) => `${s.name} ${s.pct}%`).join(', ')}`,
    palette,
    css,
    body
  });
}

// 5. STREAK CARD (full-year graph + longest streak lighting up day by day + totals)
async function renderStreakCard(config, data, mode) {
  const palette = config.theme[mode];
  const width = 1280;
  const height = 274;

  const weeks = data.calendar.weeks.slice(-53);
  const longest = data.calendar.longestStreak || { count: 0, start: null, end: null };
  const current = data.calendar.currentStreak || { count: 0, start: null, end: null };

  const sq = 11.5;
  const gap = 3.6;
  const step = sq + gap; // 15.1 -> 53 * 15.1 = 800px
  const gridX = 38;
  const gridY = 104;

  const nonZeroCounts = weeks
    .flatMap((w) => w.contributionDays.map((d) => d.contributionCount))
    .filter((c) => c > 0)
    .sort((a, b) => a - b);

  const q1 = nonZeroCounts[Math.floor(nonZeroCounts.length * 0.25)] || 1;
  const q2 = nonZeroCounts[Math.floor(nonZeroCounts.length * 0.55)] || 3;
  const q3 = nonZeroCounts[Math.floor(nonZeroCounts.length * 0.82)] || 7;

  function levelFor(count) {
    if (count <= 0) return 0;
    if (count <= q1) return 1;
    if (count <= q2) return 2;
    if (count <= q3) return 3;
    return 4;
  }

  // Month labels above contribution columns
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  let monthLabels = '';
  let lastMonth = -1;
  let lastLabelX = -100;
  weeks.forEach((w, wIdx) => {
    const firstDay = w.contributionDays[0];
    if (!firstDay) return;
    const m = Number(firstDay.date.split('-')[1]) - 1;
    const x = gridX + wIdx * step;
    if (m !== lastMonth && x - lastLabelX >= 34) {
      monthLabels += `<text x="${x.toFixed(1)}" y="${gridY - 12}" class="mono" font-size="11.5" fill="${palette.textMuted}">${monthNames[m]}</text>`;
      lastMonth = m;
      lastLabelX = x;
    } else if (m !== lastMonth) {
      lastMonth = m;
    }
  });

  // Collect longest streak days in chronological order so they light up day by day!
  const streakDays = [];
  weeks.forEach((w, wIdx) => {
    w.contributionDays.forEach((d) => {
      if (longest.start && longest.end && d.date >= longest.start && d.date <= longest.end) {
        streakDays.push({ wIdx, weekday: d.weekday, date: d.date });
      }
    });
  });
  streakDays.sort((a, b) => a.date.localeCompare(b.date));
  const streakIndexMap = new Map();
  streakDays.forEach((sd, idx) => streakIndexMap.set(sd.date, idx));

  const streakAnimSteps = Math.min(40, Math.max(1, streakDays.length));
  let css = `
@keyframes streakIn {
  from { opacity: 0; transform: scale(0.76); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes streakBreathe {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.82; }
}
@keyframes calBase {
  from { opacity: 0; }
  to { opacity: 1; }
}`;
  for (let s = 0; s < streakAnimSteps; s++) {
    const d = (0.25 + (s / Math.max(1, streakAnimSteps - 1)) * 1.45).toFixed(3);
    const glowDelay = (Number(d) + 0.5).toFixed(3);
    css += `\n.st${s} { animation: streakIn 0.42s cubic-bezier(0.23, 1, 0.32, 1) ${d}s 1 both, streakBreathe 3.4s ease-in-out ${glowDelay}s infinite; }`;
  }

  let cellsMarkup = `<g style="animation: calBase 0.55s ease-out 1 both">`;
  let highlightMarkup = '';
  weeks.forEach((w, wIdx) => {
    const x = (gridX + wIdx * step).toFixed(1);
    w.contributionDays.forEach((d) => {
      const y = (gridY + d.weekday * step).toFixed(1);
      const lvl = levelFor(d.contributionCount);
      cellsMarkup += `<rect x="${x}" y="${y}" width="${sq}" height="${sq}" rx="2.4" fill="${palette.squares[lvl]}"/>`;

      if (streakIndexMap.has(d.date)) {
        const ord = streakIndexMap.get(d.date);
        const stepIdx = Math.min(
          streakAnimSteps - 1,
          Math.floor((ord / Math.max(1, streakDays.length)) * streakAnimSteps)
        );
        highlightMarkup += `<rect class="pop st${stepIdx}" x="${x}" y="${y}" width="${sq}" height="${sq}" rx="2.4" fill="${palette.streakHighlight}"/>`;
      }
    });
  });
  cellsMarkup += `</g>`;

  // Legend below calendar
  const legY = 236;
  let legendSq = `<text x="${gridX}" y="${legY}" class="mono" font-size="11.5" fill="${palette.textMuted}">less</text>`;
  for (let l = 0; l < 5; l++) {
    legendSq += `<rect x="${gridX + 38 + l * 15}" y="${legY - 10}" width="11" height="11" rx="2.2" fill="${palette.squares[l]}"/>`;
  }
  legendSq += `<text x="${gridX + 118}" y="${legY}" class="mono" font-size="11.5" fill="${palette.textMuted}">more</text>`;
  legendSq += `<rect x="${gridX + 174}" y="${legY - 10}" width="11" height="11" rx="2.2" fill="${palette.streakHighlight}"/>`;
  legendSq += `<text x="${gridX + 191}" y="${legY}" class="mono" font-size="11.5" fill="${palette.streakHighlight}">longest streak (${longest.count}d)</text>`;

  // Right stats HUD panel
  const hudX = 870;
  const hudW = width - 36 - hudX; // 374px
  const hudMarkup = `
    <rect x="${hudX}" y="76" width="${hudW}" height="172" rx="12" fill="${palette.bgElevated}" stroke="${palette.borderSubtle}" stroke-width="1.2"/>
    <text x="${hudX + 20}" y="103" class="mono" font-size="11.5" fill="${palette.textMuted}">TOTAL CONTRIBUTIONS (YEAR)</text>
    <text x="${hudX + 20}" y="127" class="mono" font-size="22" font-weight="700" fill="${palette.text}">${esc(fmtNum(data.calendar.totalContributions))}</text>

    <line x1="${hudX + 20}" y1="141" x2="${hudX + hudW - 20}" y2="141" stroke="${palette.borderSubtle}" stroke-width="1"/>

    <rect x="${hudX + 20}" y="156" width="9" height="9" rx="2" fill="${palette.streakHighlight}"/>
    <text x="${hudX + 35}" y="165" class="mono" font-size="11.5" fill="${palette.textMuted}">LONGEST STREAK</text>
    <text x="${hudX + 20}" y="187" class="mono" font-size="17" font-weight="700" fill="${palette.streakHighlight}">${longest.count} days</text>
    <text x="${hudX + 20}" y="204" class="mono" font-size="11" fill="${palette.textSecondary}">${esc(fmtRange(longest.start, longest.end))}</text>

    <rect x="${hudX + 212}" y="156" width="9" height="9" rx="2" fill="${palette.accent}"/>
    <text x="${hudX + 227}" y="165" class="mono" font-size="11.5" fill="${palette.textMuted}">CURRENT</text>
    <text x="${hudX + 212}" y="187" class="mono" font-size="17" font-weight="700" fill="${palette.text}">${current.count} days</text>
    <text x="${hudX + 212}" y="204" class="mono" font-size="11" fill="${palette.textSecondary}">${esc(current.count > 0 ? fmtShortDate(current.end) : 'today')}</text>
  `;

  const body = `
    ${renderCardHeader({
      width,
      title: 'streak',
      command: 'contribution graph · 52w',
      palette,
      isSample: data.sample
    })}
    ${monthLabels}
    ${cellsMarkup}
    ${highlightMarkup}
    ${legendSq}
    ${hudMarkup}
  `;

  return wrapSvg({
    width,
    height,
    title: `Contribution Streak: ${fmtNum(data.calendar.totalContributions)} contributions, longest streak ${longest.count} days`,
    palette,
    css,
    body
  });
}

// 6A. PROJECTS HEADING CARD (1280x68)
async function renderProjectsHeadingCard(config, mode) {
  const palette = config.theme[mode];
  const width = 1280;
  const height = 68;
  const sq = palette.squares;
  const css = staggeredPopKeyframes(6, 20, 'scale(0.85)');

  let deco = '';
  for (let i = 0; i < 6; i++) {
    deco += `<rect class="pop hb${(i % 3) + 1}" x="${width - 36 - (6 - i) * 15}" y="29" width="10" height="10" rx="2" fill="${sq[1 + (i % 4)]}"/>`;
  }

  const body = `
    <rect x="36" y="28" width="11" height="11" rx="2.5" fill="${palette.visorRed}"/>
    <text x="56" y="39" class="mono" font-size="17" font-weight="700" fill="${palette.text}">projects</text>
    <text x="152" y="39" class="mono" font-size="13.5" fill="${palette.textMuted}">ls ~/projects --featured (${config.projects.length}) · click any card to open</text>
    ${deco}
  `;

  return wrapSvg({
    width,
    height,
    title: 'Featured Projects',
    palette,
    css,
    body
  });
}

function wrapTextLines(text, maxCharsPerLine = 54) {
  const words = text.split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (!cur) {
      cur = w;
    } else if (cur.length + 1 + w.length <= maxCharsPerLine) {
      cur += ' ' + w;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 2);
}

// 6B. INDIVIDUAL PROJECT CARD (630x208, clickable)
async function renderProjectCard(config, project, index, mode) {
  const palette = config.theme[mode];
  const width = 630;
  const height = 208;
  const css = staggeredPopKeyframes(5, 22, 'translateY(4px)');

  const lines = wrapTextLines(project.description, 56);
  const sq = palette.squares;

  // Mini 2x2 pixel glyph on left of title
  const glyphX = 32;
  const glyphY = 28;
  const glyph = `
    <rect x="${glyphX}" y="${glyphY}" width="8" height="8" rx="1.8" fill="${sq[4]}"/>
    <rect x="${glyphX + 10}" y="${glyphY}" width="8" height="8" rx="1.8" fill="${sq[2]}"/>
    <rect x="${glyphX}" y="${glyphY + 10}" width="8" height="8" rx="1.8" fill="${sq[3]}"/>
    <rect x="${glyphX + 10}" y="${glyphY + 10}" width="8" height="8" rx="1.8" fill="${palette.cassetteGold}"/>
  `;

  // Top-right external arrow tile
  const arrowBoxX = width - 64;
  const arrowBox = `
    <rect x="${arrowBoxX}" y="24" width="32" height="32" rx="8" fill="${palette.bgElevated}" stroke="${palette.borderSubtle}" stroke-width="1"/>
    <path d="M${arrowBoxX + 11} 45 L${arrowBoxX + 21} 35 M${arrowBoxX + 14} 35 H${arrowBoxX + 21} V42" fill="none" stroke="${palette.accentBright}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
  `;

  // Tags row at bottom
  let tagX = 148;
  let tagsMarkup = '';
  for (const tag of project.tags.slice(0, 3)) {
    const tw = tag.length * 8.4 + 20;
    tagsMarkup += `
      <rect x="${tagX.toFixed(1)}" y="153" width="${tw.toFixed(1)}" height="26" rx="6" fill="${palette.bgElevated}" stroke="${palette.borderSubtle}" stroke-width="1"/>
      <text x="${(tagX + tw / 2).toFixed(1)}" y="170" text-anchor="middle" class="mono" font-size="12" fill="${palette.textSecondary}">${esc(tag)}</text>
    `;
    tagX += tw + 8;
  }

  const body = `
    <g class="e0">
      ${glyph}
      <text x="62" y="44" class="mono" font-size="18" font-weight="700" fill="${palette.text}">${esc(project.title)}</text>
      ${arrowBox}
    </g>
    <line x1="32" y1="68" x2="${width - 32}" y2="68" stroke="${palette.borderSubtle}" stroke-width="1"/>
    <g class="e2">
      <text x="32" y="98" class="mono" font-size="13.8" fill="${palette.textSecondary}">${esc(lines[0] || '')}</text>
      ${lines[1] ? `<text x="32" y="122" class="mono" font-size="13.8" fill="${palette.textSecondary}">${esc(lines[1])}</text>` : ''}
    </g>
    <g class="e4">
      <rect x="32" y="160" width="11" height="11" rx="2.5" fill="${project.languageColor || palette.accent}"/>
      <text x="50" y="170" class="mono" font-size="13" font-weight="700" fill="${palette.text}">${esc(project.language)}</text>
      ${tagsMarkup}
    </g>
  `;

  return wrapSvg({
    width,
    height,
    title: `${project.title} (${project.language}) — ${project.description}`,
    palette,
    css,
    body
  });
}

// 7. LINK BUTTON CARDS (244x74 each, 5 across row at 19% width)
async function renderLinkCard(config, link, index, mode) {
  const palette = config.theme[mode];
  const width = 244;
  const height = 74;
  const css = staggeredPopKeyframes(2, 14, 'scale(0.94)');
  const iconColor = index === 0 ? palette.cassetteGold : index === 1 ? palette.visorRed : palette.accentBright;

  const body = `
    <g class="pop e0">
      <rect x="16" y="16" width="42" height="42" rx="10" fill="${palette.bgElevated}" stroke="${palette.borderSubtle}" stroke-width="1"/>
      ${getIconMarkup(link, iconColor, 26, 26, 22)}
      <text x="72" y="42" class="mono" font-size="15" font-weight="700" fill="${palette.text}">${esc(link.label)}</text>
      <rect class="hb${(index % 3) + 1}" x="${width - 24}" y="33" width="8" height="8" rx="2" fill="${palette.squares[3]}"/>
    </g>
  `;

  return wrapSvg({
    width,
    height,
    title: link.label,
    palette,
    css,
    body
  });
}

// 8. FOOTER CARD ("git push origin main", bar of squares filling up, "Everything up-to-date")
async function renderFooterCard(config, mode) {
  const palette = config.theme[mode];
  const width = 1280;
  const height = 112;
  const barCount = 26;

  let css = `
@keyframes barFill {
  from { opacity: 0.16; transform: scale(0.84); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes doneMsg {
  from { opacity: 0; transform: translateX(-6px); }
  to { opacity: 1; transform: none; }
}`;
  for (let i = 0; i < barCount; i++) {
    const d = (0.08 + (i / (barCount - 1)) * 1.15).toFixed(3);
    const pulse = i >= barCount - 2 ? `, pulseSq 2.8s ease-in-out ${(Number(d) + 0.45).toFixed(3)}s infinite` : '';
    css += `\n.fb${i} { animation: barFill 0.38s cubic-bezier(0.23, 1, 0.32, 1) ${d}s 1 both${pulse}; }`;
  }

  const barStartX = 336;
  const sqSize = 15;
  const sqGap = 5.5;
  let squaresMarkup = '';
  for (let i = 0; i < barCount; i++) {
    const x = (barStartX + i * (sqSize + sqGap)).toFixed(1);
    const level = i === barCount - 1 ? 4 : 2 + Math.floor((i / barCount) * 3);
    const fill = i >= barCount - 2 ? palette.cassetteGold : palette.squares[Math.min(4, level)];
    squaresMarkup += `<rect class="pop fb${i}" x="${x}" y="48.5" width="${sqSize}" height="${sqSize}" rx="3.2" fill="${fill}"/>`;
  }

  const body = `
    <rect x="36" y="50.5" width="11" height="11" rx="2.5" fill="${palette.visorRed}"/>
    <text x="58" y="61" class="mono" font-size="15.5" font-weight="700" fill="${palette.accentBright}">$</text>
    <text x="76" y="61" class="mono" font-size="15.5" font-weight="700" fill="${palette.text}">git push origin main</text>
    ${squaresMarkup}
    <g style="animation: doneMsg 0.45s cubic-bezier(0.23, 1, 0.32, 1) 1.3s 1 both">
      <rect x="910" y="49" width="14" height="14" rx="3.5" fill="${palette.accent}"/>
      <path d="M913.5 56 L916 58.5 L920.8 53.2" fill="none" stroke="${palette.bg}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="934" y="61" class="mono" font-size="15" font-weight="700" fill="${palette.text}">Everything up-to-date</text>
    </g>
  `;

  return wrapSvg({
    width,
    height,
    title: 'git push origin main — Everything up-to-date',
    palette,
    css,
    body
  });
}

function pictureBlock(baseName, widthAttr, altText) {
  return `<picture>
  <source media="(prefers-color-scheme: dark)" srcset="profile/cards/${baseName}-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="profile/cards/${baseName}-light.svg">
  <img alt="${esc(altText)}" src="profile/cards/${baseName}-dark.svg" width="${widthAttr}">
</picture>`;
}

function linkedPictureBlock(href, baseName, widthAttr, altText) {
  return `<a href="${esc(href)}"><picture>
  <source media="(prefers-color-scheme: dark)" srcset="profile/cards/${baseName}-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="profile/cards/${baseName}-light.svg">
  <img alt="${esc(altText)}" src="profile/cards/${baseName}-dark.svg" width="${widthAttr}">
</picture></a>`;
}

function generateReadme(config, data) {
  const chunks = [];

  // 0. Preserved G1 Soundwave animated ASCII header
  chunks.push(
    `<p align="center">\n  <img src="${esc(config.headerImage.src)}" width="100%" alt="${esc(config.headerImage.alt)}">\n</p>`
  );

  // Plain text: cards are unreadable on phones and invisible to search
  chunks.push(
    'I build backend services, search evaluation tools and small games. Final-year student at Hacettepe University, graduating in July 2027.\n\nStart with [turkish-rag-eval](https://github.com/RizgarOzan/turkish-rag-eval), play [Lockstep Tactics](https://rizgarozan.github.io/lockstep-tactics/) in the browser, or read my [merged pull requests](https://github.com/search?q=is%3Apr+is%3Amerged+author%3ARizgarOzan+-user%3ARizgarOzan&type=pullrequests).\n\nExplore the [Engineering Evidence Lab](https://rizgarozan.github.io/engineering-evidence-lab/): nine AI-assisted engineering case studies with runnable checks, real report screenshots and documented limitations. [Source and contribution guide](https://github.com/RizgarOzan/engineering-evidence-lab).'
  );

  // 1. About
  const aboutAlt = `About Rızgar Ozan — Software Engineer (backend systems, AI search evaluation, game tooling). ${data.stats.externalMergedPrs || 155} PRs merged across ${data.stats.externalRepos || 42} external OSS repos. Software Intern at Barko Elektronik. B.Sc. CEIT at Hacettepe University (July 2027).`;
  chunks.push(
    `<p align="center">\n  ${pictureBlock('about', '100%', aboutAlt)}\n</p>`
  );

  // 3. Stats + Languages (48.8% + 48.8% so pairs never wrap on 360px mobile)
  chunks.push(
    `<p align="center">\n  ${pictureBlock('stats', '48.8%', `GitHub Stats: ${fmtNum(data.stats.commits)} commits, ${fmtNum(data.stats.prs)} merged PRs, ${fmtNum(data.stats.externalMergedPrs)} external OSS PRs across ${fmtNum(data.stats.externalRepos)} repos, ${fmtNum(data.stats.repos)} public repos`)}\n  ${pictureBlock('languages', '48.8%', 'Top programming languages across public repositories')}\n</p>`
  );

  // 4. Streak
  chunks.push(
    `<p align="center">\n  ${pictureBlock('streak', '100%', `Contribution Streak: ${fmtNum(data.calendar.totalContributions)} yearly contributions, longest streak ${data.calendar.longestStreak.count} days`)}\n</p>`
  );

  // 5. Projects heading + pairs of 49% clickable project cards
  chunks.push(
    `<p align="center">\n  ${pictureBlock('projects-heading', '100%', 'Featured Projects')}\n</p>`
  );

  for (let i = 0; i < config.projects.length; i += 2) {
    const p1 = config.projects[i];
    const p2 = config.projects[i + 1];
    const row = [
      linkedPictureBlock(p1.url, `project-${i + 1}`, '48.8%', `${p1.title} — ${p1.description}`)
    ];
    if (p2) {
      row.push(linkedPictureBlock(p2.url, `project-${i + 2}`, '48.8%', `${p2.title} — ${p2.description}`));
    }
    chunks.push(`<p align="center">\n  ${row.join('\n  ')}\n</p>`);
  }

  // 2. Stack
  chunks.push(
    `<p align="center">\n  ${pictureBlock('stack', '100%', `Stack: ${config.stack.map((s) => s.name).join(', ')}`)}\n</p>`
  );

  chunks.push(
    '<p align="center"><a href="https://github.com/RizgarOzan/copilot-studio-helpdesk-eval">Microsoft Copilot Studio</a>: Cedar IT Desk agent built in Copilot Studio, 20/20 on a 20-question evaluation.</p>'
  );

  // 6. Links row (5 buttons at 18.5% width so all 5 stay on one row even on 360px mobile)
  const linkWidth = config.links.length === 4 ? '23.5%' : '18.5%';
  const linkItems = config.links.map((l, idx) =>
    linkedPictureBlock(l.url, `link-${idx + 1}`, linkWidth, `${l.label}: ${l.url}`)
  );
  chunks.push(`<p align="center">\n  ${linkItems.join('\n  ')}\n</p>`);

  // 7. Footer
  chunks.push(
    `<p align="center">\n  ${pictureBlock('footer', '100%', 'git push origin main — Everything up-to-date')}\n</p>`
  );

  return chunks.join('\n\n') + '\n';
}

function generatePreviewHtml(config) {
  const bust = Date.now();
  function renderColumn(mode) {
    const isDark = mode === 'dark';
    const ghBg = isDark ? '#0d1117' : '#ffffff';
    const ghBorder = isDark ? '#30363d' : '#d0d7de';
    const ghText = isDark ? '#e6edf3' : '#1f2328';

    let projectRows = '';
    for (let i = 0; i < config.projects.length; i += 2) {
      const p1 = config.projects[i];
      const p2 = config.projects[i + 1];
      projectRows += `<p align="center">
        <a href="${esc(p1.url)}" target="_blank"><img src="profile/cards/project-${i + 1}-${mode}.svg?v=${bust}" width="48.8%" alt="${esc(p1.title)}"></a>
        ${p2 ? `<a href="${esc(p2.url)}" target="_blank"><img src="profile/cards/project-${i + 2}-${mode}.svg?v=${bust}" width="48.8%" alt="${esc(p2.title)}"></a>` : ''}
      </p>`;
    }

    const linkWidth = config.links.length === 4 ? '23.5%' : '18.8%';
    const linkBtns = config.links
      .map(
        (l, idx) =>
          `<a href="${esc(l.url)}" target="_blank"><img src="profile/cards/link-${idx + 1}-${mode}.svg?v=${bust}" width="${linkWidth}" alt="${esc(l.label)}"></a>`
      )
      .join('\n        ');

    return `
      <section class="gh-frame" style="background:${ghBg};border-color:${ghBorder};color:${ghText}">
        <div class="gh-titlebar" style="border-color:${ghBorder}">
          <span>RizgarOzan / README.md</span>
          <span class="badge">${mode.toUpperCase()} MODE (GitHub .markdown-body exact inline layout)</span>
        </div>
        <article class="markdown-body">
          <p align="center"><img src="${esc(config.headerImage.src)}?v=${bust}" width="100%" alt="${esc(config.headerImage.alt)}"></p>
          <p align="center"><img src="profile/cards/about-${mode}.svg?v=${bust}" width="100%" alt="About"></p>
          <p align="center"><img src="profile/cards/stack-${mode}.svg?v=${bust}" width="100%" alt="Stack"></p>
          <p align="center">
            <img src="profile/cards/stats-${mode}.svg?v=${bust}" width="48.8%" alt="Stats">
            <img src="profile/cards/languages-${mode}.svg?v=${bust}" width="48.8%" alt="Languages">
          </p>
          <p align="center"><img src="profile/cards/streak-${mode}.svg?v=${bust}" width="100%" alt="Streak"></p>
          <p align="center"><img src="profile/cards/projects-heading-${mode}.svg?v=${bust}" width="100%" alt="Projects"></p>
          ${projectRows}
          <p align="center">
            ${linkBtns}
          </p>
          <p align="center"><img src="profile/cards/footer-${mode}.svg?v=${bust}" width="100%" alt="Footer"></p>
        </article>
      </section>
    `;
  }

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>RizgarOzan — GitHub Profile README Preview (Dark & Light)</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 28px 20px 60px;
      background: #06080f;
      color: #e6edf3;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
    }
    .toolbar {
      max-width: 894px;
      margin: 0 auto 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .toolbar h1 {
      font-size: 16px;
      margin: 0;
      font-weight: 600;
      color: #94C6F4;
    }
    .tabs {
      display: flex;
      gap: 8px;
    }
    .tabs button {
      background: #121a30;
      color: #e6edf3;
      border: 1px solid #23335c;
      border-radius: 8px;
      padding: 7px 14px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 600;
    }
    .tabs button.active {
      background: #3F72E9;
      border-color: #78B3FF;
    }
    .wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 36px;
    }
    .gh-frame {
      width: 100%;
      max-width: 894px;
      border: 1px solid;
      border-radius: 12px;
      overflow: hidden;
    }
    .gh-titlebar {
      padding: 12px 20px;
      border-bottom: 1px solid;
      font-size: 13px;
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .badge {
      opacity: 0.72;
      font-size: 11.5px;
    }
    .markdown-body {
      padding: 24px 32px;
      font-size: 16px;
      line-height: 1.5;
    }
    @media (max-width: 600px) {
      .markdown-body { padding: 16px; }
    }
    .markdown-body p {
      margin-top: 0;
      margin-bottom: 12px;
    }
    .markdown-body img {
      max-width: 100%;
      vertical-align: middle;
    }
    .markdown-body a {
      text-decoration: none;
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <h1>RizgarOzan · Soundwave Animated Square Cards Preview</h1>
    <div class="tabs">
      <button onclick="replay()">↻ Replay Entrance</button>
      <button id="btn-dark" class="active" onclick="setMode('dark')">Dark Mode</button>
      <button id="btn-light" onclick="setMode('light')">Light Mode</button>
      <button id="btn-both" onclick="setMode('both')">Dark + Light</button>
    </div>
  </div>
  <div class="wrap">
    <div id="pane-dark" style="width:100%;display:flex;justify-content:center">${renderColumn('dark')}</div>
    <div id="pane-light" style="width:100%;display:none;justify-content:center">${renderColumn('light')}</div>
  </div>
  <script>
    function setMode(m) {
      document.getElementById('pane-dark').style.display = (m === 'light') ? 'none' : 'flex';
      document.getElementById('pane-light').style.display = (m === 'dark') ? 'none' : 'flex';
      for (const k of ['both', 'dark', 'light']) {
        document.getElementById('btn-' + k).classList.toggle('active', k === m);
      }
    }
    function replay() {
      const t = Date.now();
      document.querySelectorAll('.markdown-body img').forEach((img) => {
        const base = img.getAttribute('src').split('?')[0];
        if (base.endsWith('.svg')) img.setAttribute('src', base + '?v=' + t);
      });
    }
  </script>
</body>
</html>
`;
}

async function main() {
  const config = JSON.parse(await fs.readFile(CONFIG_PATH, 'utf8'));
  let data;
  try {
    data = JSON.parse(await fs.readFile(DATA_PATH, 'utf8'));
  } catch {
    console.log('No profile/data/github.json found — rendering with Sample data.');
    data = buildSampleData(config.username);
  }

  await fs.mkdir(CARDS_DIR, { recursive: true });

  const outputs = [];
  for (const mode of ['dark', 'light']) {
    outputs.push([`about-${mode}.svg`, await renderAboutCard(config, data, mode)]);
    outputs.push([`stack-${mode}.svg`, await renderStackCard(config, mode)]);
    outputs.push([`stats-${mode}.svg`, await renderStatsCard(config, data, mode)]);
    outputs.push([`languages-${mode}.svg`, await renderLanguagesCard(config, data, mode)]);
    outputs.push([`streak-${mode}.svg`, await renderStreakCard(config, data, mode)]);
    outputs.push([`projects-heading-${mode}.svg`, await renderProjectsHeadingCard(config, mode)]);

    for (let i = 0; i < config.projects.length; i++) {
      outputs.push([
        `project-${i + 1}-${mode}.svg`,
        await renderProjectCard(config, config.projects[i], i, mode)
      ]);
    }
    for (let i = 0; i < config.links.length; i++) {
      outputs.push([
        `link-${i + 1}-${mode}.svg`,
        await renderLinkCard(config, config.links[i], i, mode)
      ]);
    }
    outputs.push([`footer-${mode}.svg`, await renderFooterCard(config, mode)]);
  }

  for (const [filename, svg] of outputs) {
    await fs.writeFile(path.join(CARDS_DIR, filename), svg, 'utf8');
  }

  const readme = generateReadme(config, data);
  await fs.writeFile(README_PATH, readme, 'utf8');

  const previewHtml = generatePreviewHtml(config);
  await fs.writeFile(PREVIEW_PATH, previewHtml, 'utf8');

  console.log(`Rendered ${outputs.length} SVG cards into profile/cards/, updated README.md and preview.html.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
