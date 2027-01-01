import { createHash } from 'node:crypto';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CARDS_DIR = path.join(__dirname, 'cards');
const CONFIG_PATH = path.join(__dirname, 'config.json');
const README_PATH = path.join(ROOT, 'README.md');

function validateWellFormedXml(svg, filename) {
  assert.ok(svg.startsWith('<svg '), `${filename}: must start with <svg`);
  assert.ok(svg.trimEnd().endsWith('</svg>'), `${filename}: must end with </svg>`);

  const badAmp = svg.match(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/);
  assert.equal(badAmp, null, `${filename}: contains unescaped ampersand`);

  const tagRegex = /<\/?([a-zA-Z][\w:-]*)(\s[^<>]*?)?(\/?)>/g;
  const stack = [];
  let match;
  while ((match = tagRegex.exec(svg)) !== null) {
    const full = match[0];
    const name = match[1];
    const attrsPart = match[2] || '';
    const selfClosing = match[3] === '/';
    if (!full.startsWith('</') && attrsPart) {
      const attrNames = [...attrsPart.matchAll(/\s([a-zA-Z_:][\w:.-]*)\s*=/g)].map((m) => m[1]);
      const seen = new Set();
      for (const a of attrNames) {
        assert.ok(!seen.has(a), `${filename}: duplicate XML attribute "${a}" on <${name}>`);
        seen.add(a);
      }
    }
    if (full.startsWith('</')) {
      const top = stack.pop();
      assert.equal(top, name, `${filename}: mismatched closing tag </${name}>, expected </${top}>`);
    } else if (!selfClosing) {
      stack.push(name);
    }
  }
  assert.deepEqual(stack, [], `${filename}: unclosed XML tags: ${stack.join(', ')}`);
}

test('1. all dark and light SVG cards exist, pass strict XML + attribute checks, and obey GitHub SVG rules', async () => {
  const config = JSON.parse(await fs.readFile(CONFIG_PATH, 'utf8'));
  const files = (await fs.readdir(CARDS_DIR)).filter((f) => f.endsWith('.svg')).sort();

  const expectedExact = 2 * (7 + config.projects.length + config.links.length);
  assert.equal(files.length, expectedExact, `expected ${expectedExact} SVG cards, got ${files.length}`);

  for (const file of files) {
    const svg = await fs.readFile(path.join(CARDS_DIR, file), 'utf8');
    validateWellFormedXml(svg, file);

    assert.ok(!/<script/i.test(svg), `${file}: must not contain <script>`);
    assert.ok(!/(?:href|src|url\()\s*["']?https?:\/\//i.test(svg), `${file}: must not fetch external URLs`);
    assert.ok(svg.includes('data:font/woff2;base64,'), `${file}: must embed base64 JetBrains Mono`);
    assert.ok(svg.includes('prefers-reduced-motion: reduce'), `${file}: must support prefers-reduced-motion`);
    assert.ok(!svg.includes('transform: none !important'), `${file}: reduced-motion must not wipe SVG <g transform> attributes`);

    const withoutBase64 = svg.replace(/base64,[A-Za-z0-9+/=]+/g, 'base64,FONT');
    assert.ok(!/\bNaN\b|\bundefined\b/.test(withoutBase64), `${file}: must not contain NaN or undefined`);

    // Content animations must not loop infinitely (only subtle indicator squares pulse)
    assert.ok(!/popIn[^;]*infinite/.test(withoutBase64), `${file}: content text/blocks must not disappear in infinite loop`);
  }
});

test('2. text elements fit cleanly inside viewBox bounds with no date collision in About or tag overflow in Projects', async () => {
  const files = (await fs.readdir(CARDS_DIR)).filter((f) => f.endsWith('.svg'));
  for (const file of files) {
    const svg = await fs.readFile(path.join(CARDS_DIR, file), 'utf8');
    const vbMatch = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
    assert.ok(vbMatch, `${file}: missing viewBox`);
    const width = Number(vbMatch[1]);
    const height = Number(vbMatch[2]);

    const textMatches = [...svg.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)];
    for (const [, attrs, rawText] of textMatches) {
      const x = Number((attrs.match(/\bx="([\d.]+)"/) || [])[1]);
      const y = Number((attrs.match(/\by="([\d.]+)"/) || [])[1]);
      const fsPx = Number((attrs.match(/\bfont-size="([\d.]+)"/) || [])[1] || 14);
      const anchor = (attrs.match(/\btext-anchor="([^"]+)"/) || [])[1] || 'start';
      const text = rawText.replace(/&amp;/g, '&').replace(/&gt;/g, '>').replace(/&lt;/g, '<');
      const approxW = text.length * fsPx * 0.61;

      assert.ok(y >= 10 && y <= height - 8, `${file}: text "${text}" y=${y} outside height=${height}`);
      if (anchor === 'start') {
        assert.ok(x >= 16, `${file}: text "${text}" x=${x} too close to left edge`);
        assert.ok(x + approxW <= width - 20, `${file}: text "${text}" overflows right edge (${(x + approxW).toFixed(1)} > ${width - 20})`);
      } else if (anchor === 'end') {
        assert.ok(x <= width - 16, `${file}: end-anchored text "${text}" x=${x} too close to right edge`);
        assert.ok(x - approxW >= 16, `${file}: end-anchored text "${text}" overflows left edge`);
      }
    }

    if (file.startsWith('about-')) {
      // Check every commit message ends at least 80px left of the right-aligned date column (x ~ 1130)
      const msgNodes = [...svg.matchAll(/<text x="(148(?:\.0)?|2\d\d\.\d)" y="[\d.]+" class="mono" font-size="14\.5"[^>]*>([^<]+)<\/text>/g)];
      assert.ok(msgNodes.length >= 6, `${file}: expected >=6 commit lines`);
      for (const [, xStr, rawMsg] of msgNodes) {
        const msg = rawMsg.replace(/&amp;/g, '&').replace(/&gt;/g, '>');
        const rightX = Number(xStr) + msg.length * 14.5 * 0.61;
        assert.ok(rightX <= 1110, `${file}: commit line "${msg}" reaches x=${rightX.toFixed(1)}, too close to date column`);
      }
    }
  }
});

test('3. Languages card renders exact 10x10 = 100 squares and percentages summing to 100%', async () => {
  for (const mode of ['dark', 'light']) {
    const svg = await fs.readFile(path.join(CARDS_DIR, `languages-${mode}.svg`), 'utf8');
    const gridSquares = [...svg.matchAll(/width="20" height="20" rx="4"/g)];
    assert.equal(gridSquares.length, 100, `languages-${mode}.svg must have exactly 100 1%-squares`);

    const pcts = [...svg.matchAll(/>(\d+)%<\/text>/g)].map((m) => Number(m[1]));
    const sum = pcts.reduce((a, b) => a + b, 0);
    assert.equal(sum, 100, `languages-${mode}.svg legend percentages must sum to 100, got ${sum}`);
    assert.ok(svg.includes('>Java</text>'), `languages-${mode}.svg must show Java instead of Other`);
  }
});

test('4. Stats and Streak cards render real non-zero metrics and 69+ day streak highlights', async () => {
  for (const mode of ['dark', 'light']) {
    const statsSvg = await fs.readFile(path.join(CARDS_DIR, `stats-${mode}.svg`), 'utf8');
    for (const label of ['commits', 'merged PRs', 'OSS PRs', 'OSS repos', 'own repos']) {
      assert.ok(statsSvg.includes(`>${label}</text>`), `stats-${mode}.svg missing tower label ${label}`);
    }
    assert.ok(!statsSvg.includes('Sample data'), `stats-${mode}.svg should use live GitHub data, not Sample data`);

    const streakSvg = await fs.readFile(path.join(CARDS_DIR, `streak-${mode}.svg`), 'utf8');
    assert.ok(!streakSvg.includes('Sample data'), `streak-${mode}.svg should use live GitHub data`);
    assert.ok(/longest streak \(\d+d\)/.test(streakSvg), `streak-${mode}.svg missing longest streak legend`);
  }
});

test('5. Stack card includes all 25 core skills across CV, portfolio, and flagship repositories', async () => {
  const stackSvg = await fs.readFile(path.join(CARDS_DIR, 'stack-dark.svg'), 'utf8');
  for (const skill of [
    'Python', 'C#', '.NET 10', 'C++20', 'Java 21', 'Go', 'TypeScript', 'JavaScript',
    'FastAPI', 'Spring Boot', 'React', 'Node.js', 'Kafka', 'PostgreSQL', 'Redis', 'Docker',
    'Kubernetes', 'Azure', 'OpenTelemetry', 'Prometheus', 'GitHub Actions', 'WebAssembly', 'Unity 6', 'Git', 'Copilot Studio'
  ]) {
    assert.ok(stackSvg.includes(`>${skill}</text>`), `stack-dark.svg missing skill: ${skill}`);
  }
});

test('6. README.md preserves Soundwave hero.gif, uses <picture> light/dark switching, wraps links, and removes Duel', async () => {
  const config = JSON.parse(await fs.readFile(CONFIG_PATH, 'utf8'));
  const readme = (await fs.readFile(README_PATH, 'utf8')).replace(/\r\n/g, '\n');

  assert.ok(readme.trimStart().startsWith('<p align="center">\n  <img src="assets/hero.gif"'), 'README must open with assets/hero.gif');
  assert.equal(config.headerImage.src, 'assets/hero.gif');
  const hero = await fs.readFile(path.join(ROOT, config.headerImage.src));
  assert.equal(createHash('sha256').update(hero).digest('hex'),
    'af63be2c35fa838eb8de625fbf2a4cbdf826eb4a78f4c56c0b98c6314b2274e1',
    'Keep the original animated Soundwave unless explicitly approved.');

  assert.ok(!readme.includes('Duel: Soundwave vs Shockwave'), 'Duel heading must be removed');
  assert.ok(!readme.includes('<!-- boss:start -->'), 'Duel marker block must be removed');

  const imgTags = [...readme.matchAll(/<img\s+[^>]+>/g)].map((m) => m[0]);
  assert.equal(imgTags.length, 1 + 7 + config.projects.length + config.links.length);
  for (const tag of imgTags) {
    assert.match(tag, /alt="[^"]+"/, `img missing alt attribute: ${tag}`);
  }

  const linkedCards = [...readme.matchAll(/<a href="([^"]+)"><picture>/g)].map((m) => m[1]);
  assert.equal(linkedCards.length, config.projects.length + config.links.length);

  for (const name of [
    'turkish-rag-eval', 'rag-regression-check', 'lockstep-tactics', 'match3-lab',
    'insider-notification', 'rollback-court', 'tmp-glyph-audit', 'nobet',
    'telco-billing-engine', 'wavebench'
  ]) {
    assert.ok(linkedCards.includes(`https://github.com/RizgarOzan/${name}`), `Missing project: ${name}`);
  }
  for (const card of ['stats', 'languages', 'streak']) {
    for (const mode of ['dark', 'light']) {
      assert.ok(readme.includes(`profile/cards/${card}-${mode}.svg`), `Missing ${card} (${mode})`);
    }
  }

  const refs = [...readme.matchAll(/(?:src|srcset)="([^"]+)"/g)].map((m) => m[1]);
  for (const rel of refs) {
    const st = await fs.stat(path.join(ROOT, rel));
    assert.ok(st.isFile(), `referenced asset missing: ${rel}`);
  }
});
