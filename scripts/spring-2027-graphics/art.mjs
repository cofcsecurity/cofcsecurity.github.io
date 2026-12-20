// Hero illustrations for the Spring 2027 meeting graphics.
// Every function returns SVG markup for a 600x600 viewBox, drawn in palette p:
//   p.bg  background   p.fg  text colour   p.a1/p.a2/p.a3  accents
const S = (p, w = 12) => `stroke="${p.a1}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
const T = (x, y, s, fill, txt, extra = '') =>
  `<text x="${x}" y="${y}" font-family="Menlo, Monaco, monospace" font-size="${s}" font-weight="700" fill="${fill}" ${extra}>${txt}</text>`;
const rr = (x, y, w, h, r, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const circ = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const line = (x1, y1, x2, y2, c, w = 8, extra = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;

const nodeGraph = (p, broken, alt) => {
  const pts = alt
    ? [[110, 120], [300, 70], [490, 140], [90, 330], [300, 300], [510, 350], [180, 520], [420, 520]]
    : [[300, 80], [130, 190], [470, 190], [90, 380], [300, 300], [510, 380], [200, 520], [400, 520]];
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [4, 6], [4, 7], [3, 6], [5, 7]];
  let s = edges.map(([a, b]) => line(...pts[a], ...pts[b], p.a1, 6, 'opacity=".55"')).join('');
  pts.forEach(([x, y], i) => {
    const hot = i === (alt ? 4 : 4);
    s += circ(x, y, hot ? 46 : 30, hot ? p.a3 : p.bg, `stroke="${hot ? p.a3 : p.a1}" stroke-width="10"`);
  });
  if (broken) {
    const [x, y] = pts[4];
    s += `<path d="M${x - 6} ${y - 70} L${x + 18} ${y - 28} L${x - 12} ${y - 6} L${x + 20} ${y + 30} L${x - 4} ${y + 72}" stroke="${p.fg}" stroke-width="9" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
    s += [[-95, -90, 12], [105, -85, 9], [-110, 70, 8], [100, 95, 13], [0, -120, 7]].map(([dx, dy, r]) => circ(x + dx, y + dy, r, p.a2)).join('');
  }
  return s;
};

export const art = {
  // 1 kickoff: range radar
  1: p => `
    ${[270, 200, 130, 60].map(r => circ(300, 300, r, 'none', `stroke="${p.a1}" stroke-width="6" opacity=".6"`)).join('')}
    ${line(300, 30, 300, 570, p.a1, 4, 'opacity=".4"')}${line(30, 300, 570, 300, p.a1, 4, 'opacity=".4"')}
    <path d="M300 300 L300 30 A270 270 0 0 1 560 200 Z" fill="${p.a1}" opacity=".35"/>
    ${line(300, 300, 560, 200, p.a1, 8)}
    ${circ(300, 300, 16, p.a2)}
    ${[[430, 150], [170, 210], [210, 440], [460, 400], [380, 250]].map(([x, y], i) => circ(x, y, 15, i === 0 ? p.a3 : p.a2) + circ(x, y, 30, 'none', `stroke="${p.a2}" stroke-width="4" opacity=".5"`)).join('')}`,

  // 2 AAAB: network with a broken node
  2: p => nodeGraph(p, true, false),

  // 3 python
  3: p => `
    ${rr(40, 70, 520, 460, 28, p.bg, `stroke="${p.a1}" stroke-width="10"`)}
    ${rr(40, 70, 520, 70, 28, p.a1)}${circ(86, 105, 12, p.bg)}${circ(124, 105, 12, p.a2)}${circ(162, 105, 12, p.a3)}
    ${T(75, 205, 26, p.a2, 'import socket')}
    ${T(75, 255, 26, p.fg, 'for port in range(1, 1025):')}
    ${T(105, 305, 26, p.fg, 's = socket.socket()')}
    ${T(105, 355, 26, p.fg, 'if s.connect_ex(addr) == 0:')}
    ${T(135, 405, 26, p.a1, 'print(port)')}
    ${T(75, 480, 26, p.a3, '# automate the boring bits')}`,

  // 4 SECCDC 101: shield + scoreboard
  4: p => `
    <path d="M300 40 L520 120 V300 C520 430 420 510 300 565 C180 510 80 430 80 300 V120 Z" fill="${p.a1}" opacity=".18" stroke="${p.a1}" stroke-width="12" stroke-linejoin="round"/>
    ${T(205, 190, 38, p.a2, 'SCOREBOARD')}
    ${[['BLUE', 270, p.a1], ['BLUE', 215, p.a2], ['BLUE', 160, p.a3]].map(([l, w, c], i) => rr(150, 230 + i * 62, w, 38, 10, c)).join('')}
    <path d="M205 450 L265 505 L395 385" ${S({ a1: p.fg }, 24)}/>`,

  // 5 git branches
  5: p => `
    ${line(150, 60, 150, 540, p.a1, 12)}
    <path d="M150 170 C150 250 300 200 300 290 V370 C300 440 150 400 150 470" ${S(p, 12)} stroke="${p.a2}"/>
    <path d="M150 110 C250 110 440 90 440 190 V250" ${S(p, 12)} stroke="${p.a3}"/>
    ${[[150, 70, p.a1], [150, 170, p.a1], [150, 470, p.a1], [150, 540, p.a1], [300, 290, p.a2], [300, 370, p.a2], [440, 190, p.a3], [440, 250, p.a3]].map(([x, y, c]) => circ(x, y, 24, p.bg, `stroke="${c}" stroke-width="12"`)).join('')}
    ${T(190, 80, 26, p.fg, 'main')}${T(335, 300, 26, p.fg, 'feat/checks')}${T(350, 195, 26, p.fg, 'hotfix')}
    ${rr(380, 390, 180, 74, 18, p.a2)}${T(405, 436, 28, p.bg, 'PR #7  ✓')}`,

  // 6 hardening sprint: stopwatch + lock
  6: p => `
    ${rr(250, 30, 100, 40, 10, p.a1)}${line(300, 70, 300, 105, p.a1, 16)}
    ${circ(300, 330, 230, p.bg, `stroke="${p.a1}" stroke-width="16"`)}
    ${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return line(300 + 200 * Math.sin(a), 330 - 200 * Math.cos(a), 300 + 175 * Math.sin(a), 330 - 175 * Math.cos(a), p.a2, 8); }).join('')}
    <path d="M300 330 L300 330 L300 130 A200 200 0 0 1 450 200 Z" fill="${p.a3}" opacity=".5"/>
    ${line(300, 330, 450, 200, p.a1, 12)}
    ${rr(240, 330, 120, 100, 16, p.a1)}
    <path d="M262 330 V300 A38 38 0 0 1 338 300 V330" ${S({ a1: p.a1 }, 14)}/>
    ${circ(300, 372, 12, p.bg)}${rr(294, 378, 12, 28, 5, p.bg)}`,

  // 7 core services: three racks
  7: p => ['DNS', 'WEB', 'MAIL'].map((l, i) => {
    const x = 45 + i * 180;
    return rr(x, 60, 150, 490, 20, p.bg, `stroke="${p.a1}" stroke-width="10"`) +
      [0, 1, 2, 3, 4].map(j => rr(x + 18, 90 + j * 62, 114, 44, 8, j === 0 ? p.a2 : p.a1, `opacity="${j === 0 ? 1 : .35 + j * .1}"`) + circ(x + 112, 112 + j * 62, 6, p.bg)).join('') +
      T(x + 28, 490, 34, p.fg, l) + circ(x + 118, 478, 9, [p.a2, p.a1, p.a3][i]);
  }).join(''),

  // 8 incident response: siren + tickets
  8: p => `
    ${rr(130, 400, 340, 60, 14, p.a1)}${rr(160, 340, 280, 70, 14, p.a3)}
    <path d="M190 340 A110 110 0 0 1 410 340 Z" fill="${p.a2}"/>
    ${line(300, 70, 300, 120, p.a2, 12)}${line(135, 120, 175, 160, p.a2, 12)}${line(465, 120, 425, 160, p.a2, 12)}${line(70, 240, 125, 250, p.a2, 12)}${line(530, 240, 475, 250, p.a2, 12)}
    ${[0, 1, 2].map(i => rr(120 + i * 150, 490 + (i % 2) * 14, 130, 70, 10, p.fg, 'opacity=".9"') + T(135 + i * 150, 532 + (i % 2) * 14, 24, p.bg, '#40' + (2 + i))).join('')}`,

  // 9 debrief: timeline with flags + rewind
  9: p => `
    ${line(50, 380, 550, 380, p.a1, 12)}
    ${[[110, 'WIN', p.a2, 190], [260, 'FIX', p.a3, 120], [410, 'LEARN', p.a1, 220]].map(([x, l, c, h]) => line(x, 380, x, 380 - h, p.fg, 8) + `<path d="M${x} ${380 - h} h120 l-28 36 l28 36 h-120 Z" fill="${c}"/>` + T(x + 14, 380 - h + 44, 26, p.bg, l) + circ(x, 380, 18, p.bg, `stroke="${c}" stroke-width="10"`)).join('')}
    <path d="M230 500 L170 540 L230 580 M170 540 H430" ${S(p, 12)}/>
    <path d="M370 500 L310 540 L370 580" ${S(p, 12)} opacity=".5"/>`,

  // 10 open range: open door + hosts
  10: p => `
    ${rr(90, 60, 300, 480, 14, p.bg, `stroke="${p.a1}" stroke-width="12"`)}
    <path d="M90 60 L390 60 L520 110 V500 L390 540 L90 540 Z" fill="${p.a1}" opacity=".16"/>
    <path d="M200 60 L390 60 L520 110 V500 L390 540 L200 540 Z" fill="${p.a2}" opacity=".35"/>
    <path d="M200 60 L390 60 V540 L200 540 Z" fill="${p.bg}" stroke="${p.a1}" stroke-width="12"/>
    ${circ(360, 300, 16, p.a3)}
    <path d="M80 540 L200 480 V120 L80 60" fill="${p.a1}" opacity=".5"/>
    ${[[470, 170], [510, 300], [470, 430], [430, 240]].map(([x, y]) => rr(x - 28, y - 20, 56, 40, 8, p.fg, 'opacity=".9"')).join('')}`,

  // 11 web app security
  11: p => `
    ${rr(30, 60, 540, 470, 26, p.bg, `stroke="${p.a1}" stroke-width="10"`)}
    ${rr(30, 60, 540, 72, 26, p.a1)}${rr(110, 82, 380, 30, 15, p.bg)}${T(130, 105, 22, p.fg, 'https://app.range/login')}
    ${T(65, 200, 30, p.a2, "&lt;script&gt;alert(1)&lt;/script&gt;")}
    ${T(65, 260, 30, p.fg, "' OR '1'='1' --")}
    ${rr(65, 300, 300, 56, 12, p.bg, `stroke="${p.a3}" stroke-width="6"`)}${T(82, 338, 26, p.a3, 'SELECT * FROM users')}
    ${circ(450, 400, 50, p.a3)}${circ(450, 360, 26, p.a3)}
    ${[-1, 0, 1].map(i => line(405, 400 + i * 30, 370, 400 + i * 40, p.a3, 8) + line(495, 400 + i * 30, 530, 400 + i * 40, p.a3, 8)).join('')}
    ${line(440, 335, 420, 305, p.a3, 7)}${line(460, 335, 480, 305, p.a3, 7)}`,

  // 12 monitoring: EKG on monitor + bell
  12: p => `
    ${rr(30, 80, 540, 380, 30, p.bg, `stroke="${p.a1}" stroke-width="12"`)}
    ${line(300, 460, 300, 530, p.a1, 16)}${line(190, 540, 410, 540, p.a1, 16)}
    ${[150, 230, 310, 390].map(y => line(60, y, 540, y, p.a1, 3, 'opacity=".25"')).join('')}
    <path d="M55 290 H170 L205 190 L250 380 L290 150 L330 330 L360 290 H545" ${S({ a1: p.a2 }, 14)}/>
    ${circ(480, 150, 44, p.a3)}<path d="M462 160 V145 A18 18 0 0 1 498 145 V160 L506 172 H454 Z" fill="${p.bg}"/>${circ(480, 180, 6, p.bg)}`,

  // 13 tool build: gear + brackets
  13: p => {
    const teeth = Array.from({ length: 10 }, (_, i) => `<rect x="280" y="45" width="40" height="70" rx="8" fill="${p.a1}" transform="rotate(${i * 36} 300 300)"/>`).join('');
    return `${teeth}${circ(300, 300, 190, p.a1)}${circ(300, 300, 95, p.bg)}${circ(300, 300, 34, p.a3)}
    ${T(40, 330, 150, p.a2, '{', 'opacity=".95"')}${T(425, 330, 150, p.a2, '}')}
    ${rr(255, 480, 90, 22, 11, p.a3)}${rr(235, 515, 130, 22, 11, p.a3, 'opacity=".6"')}`;
  },

  // 14 shell: pipes
  14: p => `
    ${rr(30, 60, 540, 470, 26, p.bg, `stroke="${p.a1}" stroke-width="10"`)}
    ${T(65, 135, 26, p.a1, 'defender@range:~$')}
    ${T(65, 195, 26, p.fg, 'grep failed auth.log')}
    ${T(65, 245, 26, p.a2, '| awk \'{print $11}\'')}
    ${T(65, 295, 26, p.a3, '| sort | uniq -c')}
    <path d="M65 340 H535" stroke="${p.a1}" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round"/>
    ${T(65, 400, 30, p.fg, '212  10.0.4.77')}${T(65, 450, 30, p.fg, ' 31  10.0.4.12')}
    ${rr(65, 480, 22, 30, 3, p.a2)}`,

  // 15 PCDC prep: palmetto + crescent + pin
  15: p => `
    <mask id="m15"><rect width="600" height="600" fill="#fff"/><circle cx="270" cy="210" r="125" fill="#000"/></mask>
    <circle cx="200" cy="250" r="165" fill="${p.a2}" mask="url(#m15)"/>
    <path d="M300 545 C310 450 300 380 292 310" stroke="${p.a3}" stroke-width="34" stroke-linecap="round" fill="none"/>
    ${[-85, -58, -30, 0, 30, 58, 85].map((a, i) => { const r = a * Math.PI / 180, L = 190 - Math.abs(a) * .5, ux = Math.sin(r), uy = -Math.cos(r); return `<path d="M292 305 Q${292 + ux * L * .6} ${305 + uy * L * .6 - 40} ${292 + ux * L} ${305 + uy * L + 20 + Math.abs(a) * .9}" stroke="${p.a1}" stroke-width="22" stroke-linecap="round" fill="none"/>`; }).join('')}
    ${circ(292, 305, 22, p.a1)}
    ${rr(150, 545, 300, 18, 9, p.a1, 'opacity=".4"')}
    <path d="M490 330 C440 330 410 370 410 410 C410 470 490 540 490 540 C490 540 570 470 570 410 C570 370 540 330 490 330Z" fill="${p.fg}"/>${circ(490, 405, 26, p.bg)}`,

  // 16 AAAB II: roman numeral over broken network
  16: p => `<g opacity=".55">${nodeGraph(p, false, true)}</g>
    ${T(70, 470, 400, p.fg, 'II', 'textLength="460" lengthAdjust="spacingAndGlyphs" style="font-family:Georgia,serif"')}
    <path d="M60 140 L190 250 L120 300 L270 440" stroke="${p.a3}" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`,

  // 17 Active Directory: tiered tree w/ crown
  17: p => `
    <path d="M240 90 L260 40 L285 80 L300 30 L315 80 L340 40 L360 90 Z" fill="${p.a2}"/>${rr(240, 90, 120, 16, 6, p.a2)}
    ${line(300, 130, 300, 190, p.a1, 8)}${line(130, 190, 470, 190, p.a1, 8)}
    ${[130, 300, 470].map(x => line(x, 190, x, 250, p.a1, 8)).join('')}
    ${circ(300, 130, 34, p.a1)}
    ${[130, 300, 470].map((x, i) => rr(x - 62, 250, 124, 70, 16, [p.a3, p.a1, p.a3][i]) + T(x - 38, 294, 26, p.bg, ['OU=IT', 'OU=HR', 'OU=Dev'][i])).join('')}
    ${[70, 190, 250, 350, 410, 530].map((x, i) => line([130, 130, 300, 300, 470, 470][i], 320, x, 400, p.a1, 6, 'opacity=".6"') + circ(x, 425, 26, p.bg, `stroke="${p.a2}" stroke-width="8"`)).join('')}
    ${['TIER 0', 'TIER 1', 'TIER 2'].map((l, i) => T(40, 535 + i * 0, 1, 'none', '')).join('')}
    ${rr(40, 500, 520, 56, 12, p.a1, 'opacity=".2"')}${T(60, 538, 26, p.fg, 'TIER 0  ›  TIER 1  ›  TIER 2')}`,

  // 18 forensics: magnifier over hex
  18: p => `
    ${Array.from({ length: 8 }, (_, r) => T(30, 90 + r * 60, 30, r % 3 ? p.a1 : p.fg, Array.from({ length: 6 }, (_, c) => ((r * 37 + c * 91 + 13) % 256).toString(16).padStart(2, '0').toUpperCase()).join(' '), 'opacity=".5"')).join('')}
    ${circ(350, 270, 190, p.bg, 'opacity=".88"')}
    ${circ(350, 270, 190, 'none', `stroke="${p.a2}" stroke-width="26"`)}
    ${line(485, 405, 570, 540, p.a2, 44)}
    ${[40, 80, 120].map((r, i) => `<path d="M${350 - r} ${270 + 10} A${r} ${r} 0 0 1 ${350 + r} ${270 + 10}" ${S(p, 9)} stroke="${[p.a1, p.a3, p.a1][i]}"/>`).join('')}
    ${circ(350, 280, 12, p.a3)}`,

  // 19 tool demo: projector + play
  19: p => `
    <path d="M110 300 L520 80 V520 Z" fill="${p.a2}" opacity=".22"/>
    ${rr(40, 220, 160, 160, 26, p.a1)}${circ(120, 300, 48, p.bg)}${circ(120, 300, 22, p.a2)}
    ${rr(360, 110, 210, 380, 14, p.bg, `stroke="${p.a1}" stroke-width="10"`)}
    <path d="M425 240 L425 360 L520 300 Z" fill="${p.a3}"/>
    ${rr(385, 140, 160, 18, 9, p.a1)}${rr(385, 440, 110, 14, 7, p.a1, 'opacity=".5"')}
    ${[[255, 520, p.a3], [320, 560, p.a2], [200, 570, p.a1]].map(([x, y, c]) => circ(x, y, 14, c)).join('')}`,

  // 20 OSINT: globe with pins
  20: p => `
    ${circ(300, 300, 240, p.a1, 'opacity=".14"')}${circ(300, 300, 240, 'none', `stroke="${p.a1}" stroke-width="10"`)}
    <ellipse cx="300" cy="300" rx="110" ry="240" fill="none" stroke="${p.a1}" stroke-width="7" opacity=".7"/>
    ${line(300, 60, 300, 540, p.a1, 6, 'opacity=".7"')}${line(60, 300, 540, 300, p.a1, 6, 'opacity=".7"')}
    <path d="M85 195 Q300 250 515 195 M85 405 Q300 350 515 405" ${S(p, 6)} opacity=".7"/>
    <path d="M170 215 Q300 60 440 330" ${S(p, 7)} stroke="${p.a3}" stroke-dasharray="3 16"/>
    ${[[170, 215], [440, 330], [330, 150]].map(([x, y], i) => `<path d="M${x} ${y} c-26 -2 -42 -22 -42 -46 a42 42 0 1 1 84 0 c0 24 -16 44 -42 46z" fill="${[p.a2, p.a3, p.a2][i]}" transform="translate(0 -4)"/>` + circ(x, y - 50, 14, p.bg)).join('')}`,

  // 21 mock CCDC setup: building blocks
  21: p => `
    ${Array.from({ length: 10 }, (_, i) => line(30 + i * 60, 40, 30 + i * 60, 560, p.a1, 2, 'opacity=".25"')).join('')}${Array.from({ length: 10 }, (_, i) => line(30, 40 + i * 58, 570, 40 + i * 58, p.a1, 2, 'opacity=".25"')).join('')}
    ${rr(70, 430, 150, 110, 8, p.a1, 'opacity=".85"')}${rr(235, 430, 150, 110, 8, p.a2, 'opacity=".85"')}${rr(400, 430, 130, 110, 8, p.a1, 'opacity=".6"')}
    ${rr(110, 320, 150, 100, 8, p.a2, 'opacity=".85"')}${rr(275, 320, 150, 100, 8, p.a3, 'opacity=".85"')}
    ${rr(190, 215, 150, 95, 8, p.a1, 'opacity=".85"')}
    ${rr(235, 110, 60, 95, 8, 'none', `stroke="${p.a2}" stroke-width="8" stroke-dasharray="14 10"`)}
    ${line(470, 60, 470, 300, p.a3, 10)}${line(470, 70, 330, 70, p.a3, 10)}${line(345, 70, 345, 130, p.fg, 5)}${rr(325, 130, 40, 28, 4, p.fg)}
    ${[0, 1, 2].map(i => T(440, 380 + i * 50, 30, p.fg, '☑ ' + ['harden', 'config', 'docs'][i], 'opacity=".0"')).join('')}`,

  // 22 mock CCDC defense: battlement + arrows
  22: p => `
    <path d="M40 560 V330 H100 V270 H170 V330 H220 V270 H290 V330 H340 V270 H410 V330 H460 V270 H530 V330 H560 V560 Z" fill="${p.a1}" opacity=".9"/>
    <path d="M300 340 L390 375 V450 C390 500 350 525 300 545 C250 525 210 500 210 450 V375 Z" fill="${p.bg}" stroke="${p.a2}" stroke-width="10" stroke-linejoin="round"/>
    <path d="M262 440 L292 472 L342 410" ${S({ a1: p.a2 }, 14)}/>
    ${[[110, 60, 215, 190], [260, 30, 285, 175], [420, 45, 360, 190], [530, 100, 440, 215]].map(([x1, y1, x2, y2]) => { const a = Math.atan2(y2 - y1, x2 - x1); return line(x1, y1, x2, y2, p.a3, 9) + `<path d="M${x2} ${y2} l${-30 * Math.cos(a - .5)} ${-30 * Math.sin(a - .5)} M${x2} ${y2} l${-30 * Math.cos(a + .5)} ${-30 * Math.sin(a + .5)}" ${S(p, 9)} stroke="${p.a3}"/>`; }).join('')}`,

  // 23 lane sessions: fork in road
  23: p => `
    <path d="M300 580 V360" ${S(p, 70)} opacity=".35"/>
    ${[[110, 130, p.a1, 'HARDEN'], [300, 90, p.a2, 'FORENSICS'], [490, 130, p.a3, 'RED TEAM']].map(([x, y, c, l]) => `<path d="M300 400 C300 320 ${x} ${y + 200} ${x} ${y + 90}" ${S(p, 52)} stroke="${c}" opacity=".9"/><path d="M${x - 50} ${y + 80} L${x} ${y} L${x + 50} ${y + 80} Z" fill="${c}"/>${T(x - l.length * 8.2, y - 22, 27, p.fg, l)}`).join('')}
    ${line(300, 570, 300, 420, p.bg, 8, 'stroke-dasharray="26 22"')}`,

  // 24 final prep: checklist + route pin
  24: p => `
    ${rr(60, 60, 300, 440, 24, p.bg, `stroke="${p.a1}" stroke-width="10"`)}${rr(135, 40, 150, 52, 16, p.a1)}
    ${['Roster', 'Creds', 'Travel', 'Docs'].map((l, i) => rr(95, 130 + i * 90, 44, 44, 10, i < 3 ? p.a2 : 'none', `stroke="${p.a2}" stroke-width="7"`) + (i < 3 ? `<path d="M104 ${153 + i * 90} l12 14 l18 -26" ${S({ a1: p.bg }, 8)}/>` : '') + T(160, 165 + i * 90, 32, p.fg, l)).join('')}
    <path d="M330 540 C400 480 420 420 480 400 C540 380 560 330 520 290" fill="none" stroke="${p.a3}" stroke-width="9" stroke-dasharray="4 18" stroke-linecap="round"/>
    <path d="M500 130 C455 130 430 165 430 200 C430 255 500 320 500 320 C500 320 570 255 570 200 C570 165 545 130 500 130Z" fill="${p.a3}"/>${circ(500, 200, 24, p.bg)}
    ${circ(330, 540, 20, p.a2)}`,

  // 25 PCDC debrief: podium + speech bubbles
  25: p => `
    ${rr(220, 250, 160, 290, 10, p.a2)}${rr(60, 340, 160, 200, 10, p.a1)}${rr(380, 400, 160, 140, 10, p.a3)}
    ${T(280, 340, 90, p.bg, '1')}${T(120, 440, 80, p.bg, '2')}${T(440, 490, 70, p.bg, '3')}
    <path d="M300 80 l18 40 l44 4 l-33 30 l10 43 l-39 -23 l-39 23 l10 -43 l-33 -30 l44 -4 Z" fill="${p.a2}"/>
    ${rr(40, 150, 150, 80, 24, p.fg)}<path d="M80 230 l-12 34 l44 -34Z" fill="${p.fg}"/>${[0, 1, 2].map(i => circ(80 + i * 35, 190, 8, p.bg)).join('')}
    ${rr(420, 170, 150, 80, 24, p.fg)}<path d="M520 250 l12 34 l-44 -34Z" fill="${p.fg}"/>${[0, 1, 2].map(i => circ(460 + i * 35, 210, 8, p.bg)).join('')}`,

  // 26 guest speaker: mic + spotlight
  26: p => `
    <path d="M300 0 L120 560 H480 Z" fill="${p.a2}" opacity=".18"/>
    ${rr(225, 120, 150, 250, 75, p.a1)}${[190, 230, 270, 310].map(y => line(240, y, 360, y, p.bg, 7, 'opacity=".5"')).join('')}
    <path d="M165 290 V320 A135 135 0 0 0 435 320 V290" ${S(p, 20)} stroke="${p.a2}"/>
    ${line(300, 455, 300, 530, p.a2, 20)}${line(210, 540, 390, 540, p.a2, 22)}
    ${rr(430, 70, 150, 90, 26, p.a3)}<path d="M470 160 l-8 34 l40 -34Z" fill="${p.a3}"/>${T(458, 128, 44, p.bg, '“ ”')}
    ${[[60, 90], [90, 160], [40, 230]].map(([x, y], i) => `<path d="M${x} ${y} l6 18 l18 6 l-18 6 l-6 18 l-6 -18 l-18 -6 l18 -6Z" fill="${[p.a3, p.a2, p.fg][i]}"/>`).join('')}`,

  // 27 end of year: mortarboard + confetti
  27: p => `
    ${Array.from({ length: 26 }, (_, i) => { const x = (i * 97) % 560 + 20, y = (i * 61) % 330 + 20, c = [p.a2, p.a3, p.fg, p.a1][i % 4]; return `<rect x="${x}" y="${y}" width="${i % 3 ? 14 : 22}" height="${i % 3 ? 22 : 10}" rx="3" fill="${c}" transform="rotate(${i * 47} ${x} ${y})" opacity=".9"/>`; }).join('')}
    <path d="M300 220 L560 330 L300 440 L40 330 Z" fill="${p.a1}"/>
    <path d="M150 380 V470 C150 520 450 520 450 470 V380 L300 445 Z" fill="${p.a1}" opacity=".7"/>
    ${line(500, 350, 500, 470, p.a2, 10)}${circ(500, 485, 20, p.a2)}${rr(488, 480, 24, 60, 8, p.a2)}
    ${circ(300, 330, 26, p.a2)}`,

  // 28 farewell: Ravenel Bridge at sunset
  28: p => `
    ${circ(300, 330, 170, p.a2)}${circ(300, 330, 170, 'none', `stroke="${p.a2}" stroke-width="3" opacity=".0"`)}
    ${rr(0, 380, 600, 220, 0, p.bg, 'opacity=".95"')}
    ${[420, 455, 490].map((y, i) => line(60 + i * 30, y, 540 - i * 30, y, p.a2, 4, 'opacity=".45"')).join('')}
    ${rr(0, 372, 600, 18, 0, p.fg)}
    ${[150, 450].map(x => `<path d="M${x - 24} 372 L${x - 10} 70 H${x + 10} L${x + 24} 372 Z" fill="${p.fg}"/><path d="M${x - 17} 190 H${x + 17} V204 H${x - 17} Z" fill="${p.bg}"/>`).join('')}
    ${Array.from({ length: 9 }, (_, i) => [line(150, 90 + i * 8, 20 + i * 46, 372, p.fg, 3), line(150, 90 + i * 8, 280 - i * 14, 372, p.fg, 3), line(450, 90 + i * 8, 580 - i * 46, 372, p.fg, 3), line(450, 90 + i * 8, 320 + i * 14, 372, p.fg, 3)].join('')).join('')}
    ${[[70, 50], [520, 110], [250, 40]].map(([x, y]) => `<path d="M${x - 18} ${y} q18 -18 36 0 q18 -18 36 0" ${S(p, 5)} stroke="${p.fg}"/>`).join('')}`,
};
