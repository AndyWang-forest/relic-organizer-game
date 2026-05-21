import { execFile } from "node:child_process";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "artifacts", "store-assets");
const screenshotSourceDir = path.join(outDir, "screenshots", "source");
const screenshotOutDir = path.join(outDir, "screenshots");

function run(command, args) {
  return new Promise((resolve, reject) => {
    execFile(command, args, (error, stdout, stderr) => {
      if (error) {
        reject(new Error(`${command} ${args.join(" ")}\n${stdout}${stderr}`));
        return;
      }
      resolve({ stdout, stderr });
    });
  });
}

function iconSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#061014"/>
      <stop offset="0.52" stop-color="#10242b"/>
      <stop offset="1" stop-color="#24141e"/>
    </linearGradient>
    <linearGradient id="box" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#67e8f9" stop-opacity="0.24"/>
      <stop offset="0.55" stop-color="#16212a"/>
      <stop offset="1" stop-color="#f8cf72" stop-opacity="0.28"/>
    </linearGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="18" result="blur"/>
      <feMerge>
        <feMergeNode in="blur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="1024" height="1024" rx="196" fill="url(#bg)"/>
  <path d="M206 308h612l-66 472H272L206 308Z" fill="url(#box)" stroke="#67e8f9" stroke-width="28" filter="url(#glow)"/>
  <path d="M268 308l74-92h340l74 92" fill="#17242d" stroke="#f8cf72" stroke-width="24" stroke-linejoin="round"/>
  <path d="M328 430h368M318 556h388M354 682h316" stroke="#d8eef3" stroke-width="24" stroke-linecap="round" opacity="0.82"/>
  <circle cx="512" cy="558" r="104" fill="none" stroke="#f8cf72" stroke-width="18"/>
  <path d="M512 482v152M436 558h152" stroke="#67e8f9" stroke-width="22" stroke-linecap="round"/>
  <path d="M240 808h544" stroke="#67e8f9" stroke-width="30" stroke-linecap="round" filter="url(#glow)"/>
  <path d="M764 222l22 44 44 22-44 22-22 44-22-44-44-22 44-22 22-44Z" fill="#f8cf72"/>
  <path d="M232 194l18 36 36 18-36 18-18 36-18-36-36-18 36-18 18-36Z" fill="#67e8f9" opacity="0.9"/>
</svg>`;
}

function promoSvg() {
  const objects = [
    ["📦", 1090, 285, -8],
    ["🎧", 1325, 218, 5],
    ["📷", 1558, 292, 12],
  ];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#060712"/>
      <stop offset="0.42" stop-color="#10242b"/>
      <stop offset="1" stop-color="#24141e"/>
    </linearGradient>
    <radialGradient id="cyan" cx="24%" cy="20%" r="48%">
      <stop offset="0" stop-color="#67e8f9" stop-opacity="0.38"/>
      <stop offset="1" stop-color="#67e8f9" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="rose" cx="82%" cy="18%" r="45%">
      <stop offset="0" stop-color="#fb7185" stop-opacity="0.34"/>
      <stop offset="1" stop-color="#fb7185" stop-opacity="0"/>
    </radialGradient>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="12" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="1920" height="1080" fill="url(#bg)"/>
  <rect width="1920" height="1080" fill="url(#cyan)"/>
  <rect width="1920" height="1080" fill="url(#rose)"/>
  <g opacity="0.24" stroke="#67e8f9" stroke-width="2">
    ${Array.from({ length: 34 }, (_, index) => `<path d="M${90 + index * 58} 0v1080"/>`).join("")}
    ${Array.from({ length: 16 }, (_, index) => `<path d="M0 ${78 + index * 62}h1920"/>`).join("")}
  </g>
  <g opacity="0.34" stroke="#e5edf7" stroke-width="2" stroke-linecap="round">
    ${Array.from({ length: 76 }, (_, index) => {
      const x = (index * 173) % 1880 + 20;
      const y = (index * 97) % 1010 + 20;
      const len = 34 + (index % 5) * 12;
      return `<path d="M${x} ${y}l-${len} ${len * 1.8}"/>`;
    }).join("")}
  </g>
  <g transform="translate(126 142)">
    <text x="0" y="144" fill="#edf6ff" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="150" font-weight="900">遗物整理师</text>
  </g>
  <g transform="translate(1020 170)">
    ${objects
      .map(
        ([mark, x, y, rotate]) => `<g transform="translate(${x - 1020} ${y - 170}) rotate(${rotate} 132 190)">
      <rect x="0" y="0" width="264" height="380" rx="28" fill="#101923" stroke="#67e8f9" stroke-opacity="0.48" stroke-width="4" filter="url(#glow)"/>
      <rect x="24" y="24" width="216" height="332" rx="18" fill="none" stroke="#f8cf72" stroke-opacity="0.42" stroke-width="3"/>
      <text x="132" y="218" text-anchor="middle" font-size="112">${mark}</text>
    </g>`,
      )
      .join("")}
  </g>
</svg>`;
}

async function renderSvg(svgPath, pngPath) {
  await run("/usr/bin/sips", ["-s", "format", "png", svgPath, "--out", pngPath]);
}

async function resizeScreenshot(input, output) {
  await run("/usr/bin/sips", ["-z", "1920", "1080", input, "--out", output]);
}

async function exists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

await mkdir(outDir, { recursive: true });
await mkdir(screenshotOutDir, { recursive: true });

const iconSvgPath = path.join(outDir, "icon-1024.svg");
const promoSvgPath = path.join(outDir, "promo-16x9.svg");
const iconPngPath = path.join(outDir, "icon-1024.png");
const promoPngPath = path.join(outDir, "promo-16x9.png");

await writeFile(iconSvgPath, iconSvg(), "utf8");
await writeFile(promoSvgPath, promoSvg(), "utf8");
await renderSvg(iconSvgPath, iconPngPath);
await renderSvg(promoSvgPath, promoPngPath);

const captureHtmlPath = path.join(outDir, "capture.html");
const captureHtml = (await readFile(path.join(root, "dist", "index.html"), "utf8"))
  .replace("./styles.css", "../../dist/styles.css")
  .replace("./game.js", "../../dist/game.js")
  .replace(
    "</head>",
    `<style>
      html,
      body {
        width: 1080px;
        height: 1920px;
        min-height: 1920px;
        overflow: hidden;
      }

      .app {
        width: 1080px !important;
        max-width: 1080px !important;
        margin: 0 !important;
      }
    </style>
  </head>`,
  );
await writeFile(captureHtmlPath, captureHtml, "utf8");

const screenshots = [
  ["01-opening-source.png", "01-opening.png"],
  ["02-core-gameplay-source.png", "02-core-gameplay.png"],
  ["03-result-source.png", "03-result.png"],
];

for (const [source, target] of screenshots) {
  const sourcePath = path.join(screenshotSourceDir, source);
  const targetPath = path.join(screenshotOutDir, target);
  if (!(await exists(targetPath)) && (await exists(sourcePath))) {
    await resizeScreenshot(sourcePath, targetPath);
  }
}

console.log(iconPngPath);
console.log(path.join(screenshotOutDir, "01-opening.png"));
console.log(path.join(screenshotOutDir, "02-core-gameplay.png"));
console.log(path.join(screenshotOutDir, "03-result.png"));
console.log(promoPngPath);
console.log(captureHtmlPath);
