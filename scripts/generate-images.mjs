// Generates placeholder scene artwork + logo variants into /public/images.
// Replace scenes with licensed photography before launch (same filenames or update data).
import { mkdirSync, writeFileSync } from "node:fs";

const out = "public/images";
mkdirSync(`${out}/scenes`, { recursive: true });
mkdirSync(`${out}/logo`, { recursive: true });

const W = 1200;
const H = 800;
const svg = (body, defs = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs>${defs}</defs>${body}</svg>`;
const grad = (id, stops, vertical = true) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stops
    .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
    .join("")}</linearGradient>`;

const sky = (id, stops) => grad(id, stops);
const sun = (cx, cy, r, c = "#FFE39A", o = 0.9) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" opacity="${o}"/><circle cx="${cx}" cy="${cy}" r="${r * 2.2}" fill="${c}" opacity="0.12"/>`;
const sea = (y, a, b, id) =>
  `<rect y="${y}" width="${W}" height="${H - y}" fill="url(#${id})"/>`;
const waves = (y, color, op = 0.25) =>
  Array.from({ length: 7 }, (_, i) => {
    const yy = y + i * 28;
    return `<path d="M0 ${yy} Q150 ${yy - 12} 300 ${yy} T600 ${yy} T900 ${yy} T1200 ${yy}" stroke="${color}" stroke-width="2" fill="none" opacity="${op}"/>`;
  }).join("");
const karst = (x, w, h, base, color = "#1f4d3a") =>
  `<path d="M${x} ${base} C${x + w * 0.1} ${base - h * 0.5} ${x + w * 0.15} ${base - h} ${x + w * 0.45} ${base - h} C${x + w * 0.8} ${base - h} ${x + w * 0.9} ${base - h * 0.4} ${x + w} ${base}Z" fill="${color}"/>`;
const stars = () =>
  Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 97) % W}" cy="${(i * 53) % 260}" r="${(i % 3) * 0.5 + 0.8}" fill="#fff" opacity="0.5"/>`).join("");

// Thai prang (Wat Arun-inspired) silhouette
const prang = (cx, base, s, color) => {
  const p = (dx, dy, k) =>
    `M${cx + dx - 40 * k} ${base - dy} L${cx + dx - 30 * k} ${base - dy - 60 * k} Q${cx + dx - 12 * k} ${base - dy - 120 * k} ${cx + dx} ${base - dy - 260 * k} Q${cx + dx + 12 * k} ${base - dy - 120 * k} ${cx + dx + 30 * k} ${base - dy - 60 * k} L${cx + dx + 40 * k} ${base - dy}Z`;
  return `<g fill="${color}"><path d="${p(0, 0, s)}"/><path d="${p(-120 * s, 0, s * 0.55)}"/><path d="${p(120 * s, 0, s * 0.55)}"/><rect x="${cx - 150 * s}" y="${base - 14 * s}" width="${300 * s}" height="${14 * s}"/></g><line x1="${cx}" y1="${base - 260 * s}" x2="${cx}" y2="${base - 300 * s}" stroke="${color}" stroke-width="3"/>`;
};
const boat = (x, y, s, hull = "#2a0d44", light = "#FFE39A") =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 H300 L270 36 H30Z" fill="${hull}"/><rect x="30" y="-36" width="240" height="36" fill="${hull}" opacity=".95"/><rect x="60" y="-70" width="160" height="34" fill="${hull}"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${42 + i * 19}" y="-26" width="9" height="12" fill="${light}"/>`).join("")}${Array.from({ length: 7 }, (_, i) => `<rect x="${72 + i * 21}" y="-60" width="10" height="12" fill="${light}"/>`).join("")}</g>`;

const scenes = {
  "bangkok-sunset": () =>
    svg(
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>${stars()}${sun(760, 430, 70, "#FFD27A")}
      <rect y="470" width="${W}" height="330" fill="url(#river)"/>${waves(500, "#FFE39A")}
      ${prang(760, 470, 1.15, "#2a0d44")}
      <g fill="#2a0d44" opacity=".85"><rect x="40" y="400" width="60" height="70"/><rect x="110" y="380" width="46" height="90"/><rect x="1020" y="390" width="70" height="80"/><rect x="1100" y="410" width="80" height="60"/></g>
      ${boat(150, 640, 1.1)}
      <path d="M0 770 H${W}" stroke="#FFE39A" opacity=".2"/>`,
      sky("sky", [[0, "#2c0a4d"], [0.4, "#7b2d9e"], [0.7, "#e0568a"], [1, "#ffb86b"]]) +
        grad("river", [[0, "#6a2a7a"], [1, "#2a0d44"]])
    ),
  cruise: () =>
    svg(
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>${stars()}${sun(300, 400, 55, "#FFD27A")}
      <rect y="440" width="${W}" height="360" fill="url(#sea)"/>${waves(470, "#FFE39A")}
      ${prang(930, 440, 0.9, "#2a0d44")}
      ${boat(380, 620, 1.9)}
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="${60 + i * 80}" cy="${430 + (i % 3) * 6}" r="4" fill="#FFE39A" opacity=".8"/>`).join("")}`,
      sky("sky", [[0, "#1d0636"], [0.5, "#6a1b9a"], [1, "#f08a6a"]]) + grad("sea", [[0, "#5a2275"], [1, "#240a3d"]])
    ),
  island: () =>
    svg(
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>${sun(950, 190, 60, "#FFF3C4", 0.95)}
      <rect y="430" width="${W}" height="370" fill="url(#sea)"/>
      ${karst(80, 300, 280, 450)}${karst(300, 220, 200, 450, "#2a6b4f")}${karst(760, 340, 330, 450)}${karst(980, 200, 190, 450, "#2a6b4f")}
      <rect y="440" width="${W}" height="10" fill="#fff" opacity=".25"/>${waves(480, "#ffffff", 0.35)}
      <g transform="translate(520 600)"><path d="M0 0 H180 L160 22 H20Z" fill="#7a3b12"/><path d="M90 0 V-110 L170 -10Z" fill="#fff" opacity=".9"/></g>`,
      sky("sky", [[0, "#7fd0f0"], [1, "#dff6ff"]]) + grad("sea", [[0, "#2fd0c6"], [1, "#0a6f8a"]])
    ),
  beach: () =>
    svg(
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>${sun(200, 220, 55, "#FFF3C4")}
      <rect y="380" width="${W}" height="200" fill="url(#sea)"/>${waves(420, "#ffffff", 0.4)}
      <path d="M0 560 Q300 520 600 560 T1200 540 V800 H0Z" fill="#f5dfb0"/>
      <g stroke="#5a3a1b" stroke-width="10" fill="none"><path d="M980 800 Q1000 600 960 420"/></g>
      <g fill="#1f7a4d"><path d="M960 420 Q900 390 840 430 Q910 410 960 440Z"/><path d="M960 420 Q1010 370 1090 400 Q1020 400 960 440Z"/><path d="M960 420 Q940 350 880 330 Q950 350 965 435Z"/></g>
      <g transform="translate(260 620)"><path d="M0 0 H170 L150 20 H20Z" fill="#c2641c"/><rect x="80" y="-90" width="6" height="90" fill="#5a3a1b"/><path d="M86 -90 L150 -20 H86Z" fill="#fff"/></g>`,
      sky("sky", [[0, "#6fc3ee"], [1, "#e9f8ff"]]) + grad("sea", [[0, "#34d1c9"], [1, "#0e8aa0"]])
    ),
  elephant: () =>
    svg(
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>${sun(1000, 160, 50, "#FFF3C4")}
      <path d="M0 520 Q200 380 420 500 T900 470 T1200 520 V800 H0Z" fill="#2c8a57"/>
      <path d="M0 620 Q300 520 600 620 T1200 600 V800 H0Z" fill="#1d6b43"/>
      <g fill="#8d8a93"><ellipse cx="620" cy="560" rx="190" ry="115"/><rect x="470" y="600" width="60" height="150" rx="22"/><rect x="560" y="610" width="60" height="140" rx="22"/><rect x="680" y="610" width="60" height="140" rx="22"/><rect x="750" y="600" width="60" height="150" rx="22"/><circle cx="470" cy="500" r="82"/><path d="M420 540 Q380 640 410 700 Q430 710 440 690 Q430 620 470 580Z"/><ellipse cx="520" cy="470" rx="46" ry="70" fill="#7b7882"/></g>
      <circle cx="450" cy="490" r="7" fill="#24152E"/>`,
      sky("sky", [[0, "#9fd8f5"], [1, "#eaf9ee"]])
    ),
  skyline: () =>
    svg(
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>${stars()}${sun(250, 380, 45, "#FFD27A")}
      <g fill="#240a3d"><rect x="40" y="420" width="110" height="380"/><rect x="170" y="330" width="90" height="470"/><rect x="880" y="380" width="130" height="420"/><rect x="1030" y="450" width="140" height="350"/>
      <path d="M480 800 V300 L560 140 L640 60 L720 200 V800Z"/></g>
      <g fill="#FFE39A" opacity=".75">${Array.from({ length: 40 }, (_, i) => `<rect x="${505 + (i % 4) * 48}" y="${230 + Math.floor(i / 4) * 52}" width="14" height="20" opacity="${i % 3 ? 0.9 : 0.3}"/>`).join("")}</g>
      <path d="M480 300 L640 60 L720 200" stroke="#FFE39A" stroke-width="3" fill="none"/>`,
      sky("sky", [[0, "#160330"], [0.6, "#5b1b8a"], [1, "#f08a6a"]])
    ),
  cooking: () =>
    svg(
      `<rect width="${W}" height="${H}" fill="url(#bg)"/>
      <ellipse cx="600" cy="500" rx="360" ry="110" fill="#fff" opacity=".9"/><ellipse cx="600" cy="480" rx="300" ry="82" fill="#d9531e"/>
      <g>${Array.from({ length: 16 }, (_, i) => `<circle cx="${380 + (i * 47) % 440}" cy="${460 + (i * 23) % 40}" r="${12 + (i % 4) * 3}" fill="${["#ffcf5d", "#7cc34e", "#fff3c4", "#c43b1d"][i % 4]}"/>`).join("")}</g>
      <path d="M150 300 Q250 220 340 290" stroke="#6a1b9a" stroke-width="14" fill="none" opacity=".35"/>
      <g fill="#8a4b1f"><rect x="880" y="210" width="26" height="320" rx="10"/><rect x="940" y="250" width="26" height="280" rx="10"/></g>`,
      grad("bg", [[0, "#ffe9c4"], [1, "#f6a65f"]])
    ),
  spa: () =>
    svg(
      `<rect width="${W}" height="${H}" fill="url(#bg)"/>
      <g transform="translate(600 520)">${[-70, -35, 0, 35, 70]
        .map(
          (a) =>
            `<path d="M0 0 C-60 -40 -70 -150 0 -230 C70 -150 60 -40 0 0Z" transform="rotate(${a})" fill="#f7b6d6" stroke="#fff" stroke-width="3" opacity=".95"/>`
        )
        .join("")}</g>
      <ellipse cx="600" cy="560" rx="420" ry="70" fill="#7fd1c6" opacity=".6"/>
      <g fill="#fff" opacity=".7">${Array.from({ length: 9 }, (_, i) => `<circle cx="${100 + i * 130}" cy="${180 + (i % 3) * 60}" r="${6 + (i % 3) * 4}"/>`).join("")}</g>`,
      grad("bg", [[0, "#efe3fb"], [1, "#fdf6ff"]])
    ),
  waterpark: () =>
    svg(
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>${sun(1000, 150, 55, "#FFF3C4")}
      <path d="M0 540 H${W} V800 H0Z" fill="url(#sea)"/>${waves(580, "#fff", 0.4)}
      <path d="M180 540 V260 Q180 200 260 220 L520 330 Q580 360 540 420 L480 540" fill="none" stroke="#ff7a3d" stroke-width="40" stroke-linecap="round"/>
      <path d="M700 540 V300 Q700 240 780 260 L960 330" fill="none" stroke="#6a1b9a" stroke-width="40" stroke-linecap="round"/>
      <rect x="150" y="160" width="60" height="400" fill="#c8c0d6"/>`,
      sky("sky", [[0, "#8fd6f5"], [1, "#e6f8ff"]]) + grad("sea", [[0, "#37d4d0"], [1, "#0f8aa8"]])
    ),
  sanctuary: () =>
    svg(
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>${sun(200, 240, 50, "#FFF3C4")}
      <rect y="560" width="${W}" height="240" fill="url(#sea)"/>
      <g fill="#8a4b1f">
        <path d="M300 560 V400 H900 V560Z"/><path d="M360 400 V290 H840 V400Z"/><path d="M450 290 V190 H750 V290Z"/>
        <path d="M250 400 Q600 360 950 400 L900 420 H300Z"/><path d="M320 290 Q600 250 880 290 L840 310 H360Z"/><path d="M410 190 Q600 130 790 190 L750 210 H450Z"/>
        <path d="M600 130 L600 60" stroke="#8a4b1f" stroke-width="6"/>
      </g>
      <g fill="#c98a4a" opacity=".6">${Array.from({ length: 10 }, (_, i) => `<rect x="${320 + i * 58}" y="430" width="22" height="130"/>`).join("")}</g>`,
      sky("sky", [[0, "#ffd9a0"], [1, "#fff4e0"]]) + grad("sea", [[0, "#2fb7b0"], [1, "#0f7d95"]])
    ),
  yacht: () =>
    svg(
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>${sun(900, 300, 60, "#FFD27A")}
      <rect y="470" width="${W}" height="330" fill="url(#sea)"/>${waves(500, "#fff", 0.35)}
      <g transform="translate(260 520)"><path d="M0 0 H520 L460 60 H60Z" fill="#fff"/><path d="M80 0 L300 -50 L440 0Z" fill="#f3eefb"/><rect x="300" y="-250" width="8" height="250" fill="#24152E"/><path d="M308 -250 L308 -20 L460 -20Z" fill="#fff"/><path d="M296 -230 L296 -20 L180 -20Z" fill="#EBC166"/></g>`,
      sky("sky", [[0, "#4a2d8a"], [0.6, "#d96a8a"], [1, "#ffc27a"]]) + grad("sea", [[0, "#2b7ea8"], [1, "#143e6b"]])
    ),
  "hua-hin": () =>
    svg(
      `<rect width="${W}" height="${H}" fill="url(#sky)"/>${sun(600, 440, 80, "#FFD27A")}
      <rect y="470" width="${W}" height="330" fill="url(#sea)"/>${waves(500, "#FFE39A", 0.4)}
      <g transform="translate(120 440)"><rect width="10" height="60" y="-12" fill="#5a3a1b"/><rect x="180" width="10" height="60" y="-12" fill="#5a3a1b"/><rect x="-10" y="-22" width="220" height="14" fill="#24152E"/></g>
      <g transform="translate(900 450)"><rect width="140" height="12" fill="#5a3a1b"/><path d="M0 12 H140 V240" stroke="#5a3a1b" stroke-width="8" fill="none"/></g>`,
      sky("sky", [[0, "#5b2d9a"], [0.55, "#e0568a"], [1, "#ffbf80"]]) + grad("sea", [[0, "#7a3b8a"], [1, "#2a0d44"]])
    ),
  "dest-bangkok": () => scenes["bangkok-sunset"](),
  "dest-pattaya": () => scenes.beach(),
  "dest-phuket": () => scenes.island(),
  "dest-krabi": () => scenes.island().replace("#1f4d3a", "#25604a"),
  "dest-hua-hin": () => scenes["hua-hin"](),
  guide: () => scenes.beach(),
  "guide-city": () => scenes.skyline(),
  "guide-island": () => scenes.island(),
  "guide-culture": () => scenes.sanctuary(),
  "guide-food": () => scenes.cooking(),
  "guide-spa": () => scenes.spa(),
};

const hero = () =>
  svg(
    `<rect width="${W}" height="${H}" fill="url(#sky)"/>${stars()}${sun(820, 420, 90, "#FFD27A")}
    <rect y="470" width="${W}" height="330" fill="url(#river)"/>${waves(500, "#FFE39A", 0.35)}
    ${prang(820, 470, 1.6, "#2a0d44")}
    <g fill="#2a0d44" opacity=".8"><rect x="40" y="400" width="70" height="70"/><rect x="120" y="360" width="50" height="110"/><rect x="1060" y="380" width="70" height="90"/></g>
    ${boat(180, 640, 1.8)}`,
    sky("sky", [[0, "#1d0636"], [0.35, "#6a1b9a"], [0.7, "#d9558a"], [1, "#ffb86b"]]) +
      grad("river", [[0, "#6a2a7a"], [1, "#240a3d"]])
  );
writeFileSync(`${out}/scenes/hero-wat-arun.svg`, hero());
for (const [name, fn] of Object.entries(scenes)) writeFileSync(`${out}/scenes/${name}.svg`, fn());

// ---------- Logos ----------
const mark = ({ roof = "#EBC166", sunC = "#FFE39A", wave = "#ffffff" } = {}) =>
  `<g><path d="M14 36a18 18 0 0 1 36 0z" fill="${sunC}"/>
  <path d="M3 33 Q18 32 25 19 L32 5 L39 19 Q46 32 61 33 Q45 34 39 27 L32 15 L25 27 Q19 34 3 33Z" fill="${roof}"/>
  <path d="M26 24 L32 12 L38 24 Q34 22 32 22 Q30 22 26 24Z" fill="${roof}" opacity=".7"/>
  <path d="M6 42 Q14 37 22 42 T38 42 T58 42" stroke="${wave}" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>`;
const wrap = (w, h, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${inner}</svg>`;
const wordmark = (c, c2, x = 76) =>
  `<text x="${x}" y="28" font-family="'Playfair Display',Georgia,serif" font-size="26" font-weight="700" fill="${c}">Sawasdee</text>
   <text x="${x}" y="52" font-family="'Playfair Display',Georgia,serif" font-size="26" font-weight="700" fill="${c2}">Thai Trip</text>`;
writeFileSync(`${out}/logo/logo-horizontal.svg`, wrap(230, 56, `<g transform="translate(2 4)">${mark({ roof: "#C99A2E", sunC: "#EBC166", wave: "#6A1B9A" })}</g>${wordmark("#3B0D5C", "#6A1B9A")}`));
writeFileSync(`${out}/logo/logo-white.svg`, wrap(230, 56, `<g transform="translate(2 4)">${mark()}</g>${wordmark("#ffffff", "#EBC166")}`));
writeFileSync(`${out}/logo/logo-mono.svg`, wrap(230, 56, `<g transform="translate(2 4)">${mark({ roof: "#24152E", sunC: "#24152E", wave: "#24152E" })}</g>${wordmark("#24152E", "#24152E")}`));
writeFileSync(`${out}/logo/logo-compact.svg`, wrap(64, 48, mark({ roof: "#C99A2E", sunC: "#EBC166", wave: "#6A1B9A" })));
const fav = wrap(64, 64, `<rect width="64" height="64" rx="14" fill="#3B0D5C"/><g transform="translate(0 8)">${mark()}</g>`);
writeFileSync(`${out}/logo/favicon.svg`, fav);
mkdirSync("src/app", { recursive: true });
writeFileSync("src/app/icon.svg", fav);
console.log("images generated");
