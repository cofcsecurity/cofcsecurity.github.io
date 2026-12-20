// Generates the Spring 2027 Instagram graphics (square / vertical / story),
// Discord event covers (1920x1080) and the unlisted hosting page.
//
//   node scripts/spring-2027-graphics/render.mjs            # everything
//   node scripts/spring-2027-graphics/render.mjs 3 12 21    # only those meeting numbers
//   node scripts/spring-2027-graphics/render.mjs --page     # only rewrite index.md
//
// Needs Google Chrome (headless screenshots). Output goes to content/ig-spring-2027-posts/.
import fs from 'fs';
import os from 'os';
import path from 'path';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { art } from './art.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const out = path.join(root, 'content/ig-spring-2027-posts');
const logos = path.join(root, 'static/img');
const captions = JSON.parse(fs.readFileSync(path.join(here, 'captions.json'), 'utf8'));
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const P = {
  teal: { dark: 1, bg: '#0f2f2c', fg: '#f8f3ea', a1: '#7fc9bc', a2: '#bfa87c', a3: '#4fd5c4', card: '#f8f3ea', cardfg: '#12423d' },
  maroon: { dark: 1, bg: '#4a0707', fg: '#fbf3e8', a1: '#bfa87c', a2: '#f0d9c8', a3: '#e0674f', card: '#fbf3e8', cardfg: '#4a0707' },
  paper: { dark: 0, bg: '#fbf8f2', fg: '#1b1e1d', a1: '#660000', a2: '#448a82', a3: '#bfa87c', card: '#f1e8d8', cardfg: '#1b1e1d' },
  ink: { dark: 1, bg: '#141817', fg: '#f4efe6', a1: '#7fc9bc', a2: '#bfa87c', a3: '#d9604c', card: '#232a28', cardfg: '#f4efe6' },
  gold: { dark: 0, bg: '#c9b48a', fg: '#2a0000', a1: '#660000', a2: '#fffaf0', a3: '#12423d', card: '#f6ecd6', cardfg: '#2a0000' },
  mint: { dark: 0, bg: '#e2f1ed', fg: '#12423d', a1: '#448a82', a2: '#660000', a3: '#bfa87c', card: '#fbfdfc', cardfg: '#12423d' },
  tealb: { dark: 1, bg: '#3b7a73', fg: '#ffffff', a1: '#f8f3ea', a2: '#e6cf9d', a3: '#12423d', card: '#12423d', cardfg: '#f8f3ea' },
  night: { dark: 1, bg: '#1b0f1e', fg: '#f6eef2', a1: '#e3a6b8', a2: '#bfa87c', a3: '#7fc9bc', card: '#2d1a31', cardfg: '#f6eef2' },
  blue: { dark: 1, bg: '#0d3a37', fg: '#e8f6f3', a1: '#8fe0d3', a2: '#f3dfa6', a3: '#ffffff', card: '#0a2c2a', cardfg: '#e8f6f3', grid: 1 },
  dusk: { dark: 1, bg: '#2b0a12', fg: '#fff3e0', a1: '#f4a259', a2: '#f7d794', a3: '#bfa87c', card: '#fff3e0', cardfg: '#2b0a12', sky: 1 },
};

// n, palette, layout, title font, pill label, subtitle shown on the graphic
const M = {
  1: ['teal', 'stack', 'serif', 'Kickoff', 'The semester roadmap, team roles, and a first tour of the improved cyber range.'],
  2: ['ink', 'overlay', 'sans', 'Range', 'One driver, one projector, a room full of backseat hackers. The range is disposable.'],
  3: ['paper', 'frame', 'mono', 'Programming', 'Parse logs, check ports, automate the boring parts. No Python experience needed.'],
  4: ['maroon', 'stack', 'serif', 'Competition', 'Format, scoring, and the blue-team packet. Roster and captains set tonight.'],
  5: ['mint', 'bigdate', 'sans', 'Programming', 'Branches, pull requests, and automated config checks across the range.'],
  6: ['gold', 'overlay', 'sans', 'Range', 'Accounts, services, permissions. Timed, scored CCDC-style.'],
  7: ['ink', 'banner', 'sans', 'Range', 'Stand up and lock down the three services CCDC teams defend most.'],
  8: ['night', 'frame', 'sans', 'Competition', 'Detect, contain, recover, while helpdesk tickets pile up.'],
  9: ['paper', 'bigdate', 'serif', 'Flex Week', 'What worked, what didn\'t, and what carries into PCDC prep.'],
  10: ['tealb', 'overlay', 'sans', 'Range', 'New targets and services. Explore, or ask us to break something specific.'],
  11: ['ink', 'frame', 'mono', 'Lab', 'Attack and defend a web and database stack on the range.'],
  12: ['teal', 'banner', 'sans', 'Lab', 'SIEM and EDR in practice: spotting intrusions live.'],
  13: ['gold', 'stack', 'serif', 'Programming', 'Team project kickoff: log analyzer, port scanner, or hardening checker.'],
  14: ['ink', 'bigdate', 'mono', 'Programming', 'Bash and PowerShell checks and log collection for every host.'],
  15: ['paper', 'banner', 'serif', 'Competition', 'PCDC is Apr 10-12 at Trident Tech. Roster, goals, and a rebuilt range baseline.'],
  16: ['night', 'overlay', 'sans', 'Range', 'Round two with new scenarios. Questions welcome, breaks encouraged.'],
  17: ['maroon', 'bigdate', 'serif', 'Topic', 'Attack paths, GPO auditing, and the tiered admin model.'],
  18: ['ink', 'stack', 'sans', 'Topic', 'Triage a compromised range host: logs, memory, and timeline.'],
  19: ['mint', 'frame', 'serif', 'Programming', 'Teams demo the tools built since February, then we retro.'],
  20: ['teal', 'overlay', 'sans', 'Topic', 'Open-source intel and threat intel basics. No experience needed.'],
  21: ['blue', 'banner', 'mono', 'Competition', 'Full practice run: harden, configure, and document under time pressure.'],
  22: ['maroon', 'stack', 'serif', 'Competition', 'Defend the network, work the tickets, hunt intrusions. Alumni score the run.'],
  23: ['gold', 'banner', 'sans', 'Competition', 'Review the mock, then pick a lane: hardening, forensics, or red team.'],
  24: ['mint', 'bigdate', 'sans', 'Competition', 'Travel to Trident Tech, the schedule, and the checklist. We compete Sunday.'],
  25: ['paper', 'frame', 'serif', 'Competition', 'The lessons we carry into next season. Open to members and alumni.'],
  26: ['ink', 'stack', 'serif', 'Social', 'An industry or alumni speaker, then snacks and a casual social.'],
  27: ['tealb', 'overlay', 'serif', 'Wrap-up', 'Semester retrospective, officer handoff, and plans for fall 2027.'],
  28: ['dusk', 'stack', 'serif', 'Social', 'Last meeting of the spring. Social, snacks, and open range time.'],
};

const BLURB = {"1": "Semester plan, team roles, and a first look at the new range.", "2": "One person drives, the room calls the shots. The range is disposable.", "3": "Parse logs, check ports, script the chores. No Python experience needed.", "4": "Format, scoring, and the blue team packet. Roster and captains tonight.", "5": "Branches, pull requests, and config checks across the range.", "6": "Accounts, services, permissions. Timed and scored like CCDC.", "7": "Set up and lock down the three services CCDC teams defend most.", "8": "Find it, contain it, recover. The tickets keep coming.", "9": "What worked, what didn't, and what we take into PCDC prep.", "10": "New targets on the range. Explore, or ask us to break something.", "11": "Attack and defend a web app and database.", "12": "Watch a SIEM and EDR catch an intrusion live.", "13": "Team project: a log analyzer, port scanner, or hardening checker.", "14": "Bash and PowerShell checks and log collection for every host.", "15": "PCDC is Apr 10-12 at Trident Tech. Roster, goals, and a rebuilt range.", "16": "New scenarios, same rules: ask questions, break things.", "17": "Attack paths, GPO auditing, and the tiered admin model.", "18": "Logs, memory, and a timeline from a compromised range host.", "19": "Teams show what they built since February.", "20": "A first look at OSINT and threat intel. No experience needed.", "21": "Harden, configure, and document against the clock.", "22": "Defend the network, answer tickets, hunt intruders. Alumni score it.", "23": "Review the mock, then pick a lane: hardening, forensics, or red team.", "24": "Travel to Trident Tech, the schedule, and the checklist. We compete Sunday.", "25": "What we'll do differently next year. Members and alumni welcome.", "26": "A guest speaker, then snacks and a social.", "27": "Semester recap, officer handoff, and fall 2027 plans.", "28": "Last meeting of the spring. Snacks, social, open range time."};
const FONT = {
  serif: { f: "Georgia, 'Times New Roman', serif", w: 700, ls: '-0.01em', k: 1 },
  sans: { f: "'Avenir Next Condensed', 'Avenir Next', 'Helvetica Neue', Arial, sans-serif", w: 800, ls: '-0.005em', k: 1.12, tt: 'uppercase' },
  mono: { f: "Menlo, Monaco, 'Courier New', monospace", w: 700, ls: '-0.04em', k: .82 },
};
const SLUG = { 1: 'spring-kickoff', 2: 'ask-anything-break-anything', 3: 'python-security', 4: 'seccdc-qualifier-101', 5: 'git-defender-scripting', 6: 'hardening-sprint', 7: 'core-services-lab', 8: 'incident-response-drill', 9: 'seccdc-debrief', 10: 'open-range-session', 11: 'web-app-security', 12: 'monitoring-detection', 13: 'python-tool-build', 14: 'shell-automation', 15: 'pcdc-prep-kickoff', 16: 'ask-anything-break-anything-ii', 17: 'active-directory', 18: 'forensics-lab', 19: 'tool-demo-retro', 20: 'osint-threat-intel', 21: 'mock-ccdc-setup', 22: 'mock-ccdc-defense', 23: 'mock-post-mortem', 24: 'final-prep-pcdc', 25: 'pcdc-debrief', 26: 'guest-speaker-social', 27: 'end-of-year-wrap', 28: 'farewell-social' };
const FMT = { square: [1080, 1080], vertical: [1080, 1350], story: [1080, 1920], cover: [1920, 1080] };
const DOW = { Tue: 'Tuesday', Thu: 'Thursday' };

const slug = m => `${String(m.n).padStart(2, '0')}-${SLUG[m.n]}`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const logoFile = (p, kind) => 'file://' + path.join(logos, `logo-${kind}-${p.dark ? 'w' : 'm'}.png`);

function background(p, W, H, n) {
  let s = '';
  if (p.sky) s = `<div style="position:absolute;inset:0;background:linear-gradient(180deg,#1f0710 0%,#5a1424 45%,#c4552f 100%)"></div>`;
  if (p.grid) s += `<div style="position:absolute;inset:0;background-image:linear-gradient(${p.a1}22 2px,transparent 2px),linear-gradient(90deg,${p.a1}22 2px,transparent 2px);background-size:60px 60px"></div>`;
  // each meeting gets its own soft blob arrangement
  const r = k => ((n * 9301 + k * 49297) % 233280) / 233280;
  s += [0, 1].map(k => `<div style="position:absolute;width:${W * (.55 + r(k) * .3)}px;height:${W * (.55 + r(k) * .3)}px;border-radius:50%;left:${(r(k + 3) * 1.2 - .35) * W}px;top:${(r(k + 7) * 1.2 - .35) * H}px;background:${k ? p.a2 : p.a1};opacity:${p.dark ? .1 : .13}"></div>`).join('');
  return s;
}

function html(m, fmt) {
  const [pk, layout, ff, type] = M[m.n];
  const sub = BLURB[m.n];
  const p = P[pk];
  const [W, H] = FMT[fmt];
  const f = FONT[ff];
  const cover = fmt === 'cover';
  const story = fmt === 'story';
  const pad = cover ? 90 : 72;
  const tall = !cover && fmt !== 'square';
  const LH = story ? 120 : fmt === 'square' ? 92 : 104;
  const safeT = story ? 190 : 0, safeB = story ? 230 : 0;
  const len = m.title.length;
  let ts = cover ? 118 : fmt === 'square' ? 88 : 106;
  ts *= f.k * (len > 36 ? .72 : len > 26 ? .84 : 1);
  if (cover && len > 30) ts *= .9;
  const date = new Date(`${m.date} 2027`);
  const mon = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  const day = date.getDate();
  const dowFull = DOW[m.dow];
  const artSvg = `<svg viewBox="0 0 600 600" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">${art[m.n](p)}</svg>`;
  const pill = (t, solid) => `<span style="display:inline-block;white-space:nowrap;flex:none;padding:10px 22px;border-radius:99px;font:800 ${cover ? 26 : 24}px/1 'Helvetica Neue',Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;${solid ? `background:${p.a1};color:${p.dark ? p.bg : '#fff'}` : `border:3px solid ${p.a1};color:${p.dark ? p.a1 : p.a1}`}">${t}</span>`;
  const meetingTag = `<span style="display:inline-flex;gap:12px">${pill(`Meeting ${m.n}`, 1)}${pill(type, 0)}</span>`;
  const title = `<h1 style="margin:0;font:${f.w} ${ts}px/1.02 ${f.f};letter-spacing:${f.ls};text-transform:${f.tt || 'none'};color:${p.fg}">${esc(m.title)}</h1>`;
  const rule = `<div style="width:120px;height:8px;border-radius:4px;background:${p.a2};margin:${cover ? 28 : 22}px 0"></div>`;
  const blurb = `<p style="margin:0;font:500 ${cover ? 38 : tall ? 38 : 33}px/1.35 'Helvetica Neue',Arial,sans-serif;color:${p.fg};opacity:.82;max-width:${cover ? 900 : 900}px">${esc(sub)}</p>`;
  const infoCard = (w) => `<div style="background:${p.card};color:${p.cardfg};border-radius:22px;padding:${cover ? '30px 40px' : fmt === 'square' ? '18px 32px' : '30px 40px'};display:flex;gap:${cover ? 56 : 36}px;align-items:center;font:600 ${cover ? 34 : tall ? 34 : 29}px/1.25 'Helvetica Neue',Arial,sans-serif;${cover ? '' : ''}">
      <div style="text-align:center;border-right:3px solid ${p.cardfg}33;padding-right:${cover ? 48 : 32}px"><div style="font:800 20px/1 'Helvetica Neue';letter-spacing:.16em;opacity:.7">${mon}</div><div style="font:800 ${cover ? 84 : 72}px/1 ${FONT.serif.f}">${day}</div></div>
      <div><div style="font-weight:800">${dowFull}, 5:30–7:30 PM</div><div style="opacity:.8">Simons Center for the Arts, Room 281</div></div>
    </div>`;
  const footer = `<div style="display:flex;justify-content:space-between;align-items:center;font:700 ${cover ? 28 : 26}px/1 'Helvetica Neue',Arial,sans-serif;color:${p.fg};opacity:.75"><span>CofC Cybersecurity Club</span><span>discord.gg/uBCwjeG</span></div>`;
  const logo = (h) => `<img src="${logoFile(p, 'hor')}" style="height:${h}px;width:auto;align-self:flex-start;flex:none;display:block"/>`;

  let body;
  if (cover) {
    body = `<div style="position:absolute;inset:0;padding:${pad}px;display:flex;align-items:stretch">
      <div style="flex:1.15;display:flex;flex-direction:column;justify-content:space-between;z-index:2">
        ${logo(150)}
        <div>${meetingTag}<div style="height:26px"></div>${title}${rule}${blurb}</div>
        ${infoCard()}
      </div>
      <div style="flex:.85;position:relative;margin-right:-30px"><div style="position:absolute;inset:0;padding:10px">${artSvg}</div></div></div>`;
  } else if (layout === 'stack') {
    body = `<div style="position:absolute;inset:0;padding:${pad + safeT}px ${pad}px ${pad + safeB - 20}px;display:flex;flex-direction:column;gap:20px">
      <div style="display:flex;justify-content:space-between;align-items:center">${logo(LH)}<div>${meetingTag}</div></div>
      <div style="flex:1;min-height:0;padding:6px 0">${artSvg}</div>
      <div>${title}${rule}${fmt === 'square' ? '' : blurb}</div>${infoCard()}</div>`;
  } else if (layout === 'banner') {
    const bh = story ? 800 : fmt === 'square' ? 520 : 620;
    body = `<div style="position:absolute;left:0;right:0;top:${safeT * .55}px;height:${bh + 40}px;background:${p.fg}${p.dark ? '10' : '0d'};border-bottom:6px solid ${p.a1}"></div>
      <div style="position:absolute;inset:0;padding:${pad + safeT * .6}px ${pad}px ${pad + safeB - 20}px;display:flex;flex-direction:column">
        <div style="display:flex;justify-content:space-between;align-items:center">${logo(LH)}${meetingTag}</div>
        <div style="height:${bh - 130}px;padding:14px 0">${artSvg}</div>
        <div style="margin-top:${story ? 60 : fmt === 'square' ? 26 : 52}px;flex:1">${title}${rule}${fmt === 'square' ? '' : blurb}</div>${infoCard()}</div>`;
  } else if (layout === 'frame') {
    const d = story ? 860 : fmt === 'square' ? 560 : 700;
    body = `<div style="position:absolute;inset:0;padding:${pad + safeT}px ${pad}px ${pad + safeB - 20}px;display:flex;flex-direction:column;align-items:center;text-align:center">
      <div style="display:flex;justify-content:space-between;align-items:center;width:100%">${logo(LH)}${meetingTag}</div>
      <div style="width:${d}px;height:${d}px;border-radius:50%;background:${p.a1}${p.dark ? '22' : '1f'};border:8px solid ${p.a1};margin-top:${fmt === 'square' ? 24 : 40}px;padding:${d * .05}px;box-sizing:border-box;flex:none">${artSvg}</div>
      <div style="margin-top:${fmt === 'square' ? 26 : 40}px;flex:1;display:flex;flex-direction:column;align-items:center">${title}<div style="width:120px;height:8px;border-radius:4px;background:${p.a2};margin:20px 0"></div>${fmt === 'square' ? '' : blurb}</div>${infoCard()}</div>`;
  } else if (layout === 'bigdate') {
    const dz = story ? 330 : fmt === 'square' ? 190 : 270;
    body = `<div style="position:absolute;inset:0;padding:${pad + safeT}px ${pad}px ${pad + safeB - 20}px;display:flex;flex-direction:column;gap:14px">
      <div style="display:flex;justify-content:space-between;align-items:center">${logo(LH)}${meetingTag}</div>
      <div style="display:flex;align-items:flex-end;gap:30px;margin:6px 0 34px;height:${dz * .95}px"><div style="font:800 ${dz}px/.8 ${FONT.serif.f};color:transparent;-webkit-text-stroke:6px ${p.a1}">${day}</div>
        <div style="padding-bottom:12px"><div style="font:800 ${dz * .24}px/1 'Helvetica Neue';letter-spacing:.08em;color:${p.a2 === p.bg ? p.a1 : p.a2}">${mon}</div><div style="font:600 ${dz * .12}px/1.3 'Helvetica Neue';letter-spacing:.2em;color:${p.fg};opacity:.8">${dowFull.toUpperCase()}</div></div></div>
      <div>${title}</div>
      <div style="flex:1;min-height:0;position:relative"><div style="position:absolute;inset:0">${artSvg}</div></div>
      ${fmt === 'square' ? '' : `<div style="margin-bottom:6px">${blurb}</div>`}
      ${footer}</div>`;
  } else { // overlay
    body = `<div style="position:absolute;left:${W * .1}px;right:${W * .04}px;top:${H * (story ? .45 : fmt === 'square' ? .36 : .45)}px;bottom:${H * (story ? .22 : .2)}px;opacity:.95">${artSvg}</div>
      <div style="position:absolute;inset:0;padding:${pad + safeT}px ${pad}px ${pad + safeB - 20}px;display:flex;flex-direction:column">
        <div style="display:flex;justify-content:space-between;align-items:center">${logo(LH)}${meetingTag}</div>
        <div style="margin-top:${fmt === 'square' ? 34 : 50}px;max-width:${W * .74}px">${title}${rule}${fmt === 'square' ? '' : blurb}</div>
        <div style="flex:1"></div>${infoCard()}<div style="height:22px"></div>${footer}</div>`;
  }
  const bgBase = p.sky ? '#1f0710' : p.bg;
  return `<!doctype html><meta charset="utf-8"><body style="margin:0;width:${W}px;height:${H}px;position:relative;overflow:hidden;background:${bgBase}">${background(p, W, H, m.n)}${body}</body>`;
}

// ---------- rendering ----------
const jobs = [];
const args = process.argv.slice(2);
const onlyPage = args.includes('--page');
const only = args.filter(a => /^\d+$/.test(a)).map(Number);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ig27-'));
for (const m of captions) {
  if (only.length && !only.includes(m.n)) continue;
  for (const fmt of Object.keys(FMT)) {
    const name = fmt === 'cover' ? `discord-${slug(m)}.png` : `post-${slug(m)}-${fmt}.png`;
    const file = path.join(tmp, name.replace('.png', '.html'));
    fs.writeFileSync(file, html(m, fmt));
    jobs.push({ file, png: path.join(out, name), size: FMT[fmt] });
  }
}

function shot(j) {
  return new Promise((res, rej) => {
    const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'chr-'));
    const c = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', `--user-data-dir=${prof}`, `--window-size=${j.size[0]},${j.size[1]}`, `--screenshot=${j.png}`, '--virtual-time-budget=2000', 'file://' + j.file], { stdio: 'ignore' });
    c.on('exit', code => { fs.rmSync(prof, { recursive: true, force: true }); code === 0 ? res() : rej(new Error('chrome ' + code + ' ' + j.png)); });
  });
}
if (!onlyPage) {
  let i = 0, done = 0;
  await Promise.all(Array.from({ length: 4 }, async () => { while (i < jobs.length) { const j = jobs[i++]; await shot(j); if (++done % 10 === 0) console.log(done + '/' + jobs.length); } }));
}

// ---------- hosting page ----------
const sec = captions.map(m => {
  const s = slug(m);
  return `## Meeting ${m.n} — ${m.dow}, ${m.date} — ${m.title}

![Meeting ${m.n} square graphic](post-${s}-square.png)
![Meeting ${m.n} vertical graphic](post-${s}-vertical.png)
![Meeting ${m.n} story graphic](post-${s}-story.png)
![Meeting ${m.n} Discord event cover](discord-${s}.png)

**Caption:**

> ${m.caption}
> ⏰ 5:30 PM 📍 Simons 281
>
> ${m.tags}

---
`;
}).join('\n');
fs.writeFileSync(path.join(out, 'index.md'), `---
title: "Spring 2027 Instagram Posts"
description: "Internal hosting page for Spring 2027 Instagram meeting graphics, Discord event covers, and captions."
date: 2026-12-20
noindex: true
build:
  list: false
  render: always
---

Unlisted page for hosting Spring 2027 meeting graphics and captions — not linked in navigation.

Core tags used throughout: #CofCCyber #CollegeOfCharleston #Cybersecurity #InfoSec #CyberSecurityClub — paired with a rotating CofC/Charleston tag each post.

Each meeting has four graphics with the club logo, its own illustration, and its own colors: square 1080x1080 (feed), vertical 1080x1350 (4:5 portrait), story 1080x1920 (9:16), and a 1920x1080 Discord event cover (the \`discord-*.png\` files). To use a cover, copy it into the event bot's \`covers/\` folder and add its meeting date to \`images.yaml\`.

There is no meeting Mar 2 or Mar 4 (spring break), so no graphic those days. Graphics are generated by \`scripts/spring-2027-graphics/render.mjs\`.

${sec}`);
fs.rmSync(tmp, { recursive: true, force: true });
console.log('done', jobs.length);
