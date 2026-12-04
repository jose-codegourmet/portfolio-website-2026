/* Compose SBX case study images: real screenshots on the generated backdrops.
   node compose.cjs <path to sharp> <this folder> <output folder> */
const path = require("node:path");
const fs = require("node:fs");
const [, , sharpPath, srcDir, outDir] = process.argv;
const sharp = require(sharpPath);
fs.mkdirSync(outDir, { recursive: true });

const src = (n) => path.join(srcDir, n);
const PHONE_X = [54, 640, 1227, 1813];

const rounded = (w, h, r) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${r}" ry="${r}" fill="#fff"/></svg>`,
  );
const stroke = (w, h, r) =>
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect x="1.5" y="1.5" width="${w - 3}" height="${h - 3}" rx="${r - 1.5}" ry="${r - 1.5}" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width="3"/></svg>`,
  );

/** A screenshot as a rounded card with a hairline edge. */
async function card(file, { w, r = 28, crop, sharpen = false }) {
  let img = sharp(file);
  if (crop) img = img.extract(crop);
  img = img.resize({ width: w, kernel: "lanczos3" });
  if (sharpen) img = img.sharpen({ sigma: 0.8 });
  const buf = await img.png().toBuffer();
  const { width, height } = await sharp(buf).metadata();
  const out = await sharp(buf)
    .ensureAlpha()
    .composite([
      { input: rounded(width, height, r), blend: "dest-in" },
      { input: stroke(width, height, r), blend: "over" },
    ])
    .png()
    .toBuffer();
  return { buf: out, w: width, h: height, r };
}

async function shadow(c, blur = 44, opacity = 0.55) {
  const pad = blur * 3;
  const svg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${c.w + pad * 2}" height="${c.h + pad * 2}"><rect x="${pad}" y="${pad}" width="${c.w}" height="${c.h}" rx="${c.r}" fill="#05010f" fill-opacity="${opacity}"/></svg>`,
  );
  return { buf: await sharp(svg).blur(blur).png().toBuffer(), pad };
}

const phone = (i, w) =>
  card(src("mobile-themes.webp"), {
    w,
    r: Math.round((w / 529) * 62),
    crop: { left: PHONE_X[i] + 2, top: 56, width: 529, height: 1151 },
  });

/** Clip a layer to the canvas so sharp accepts negative / overflowing positions. */
async function place(layers, W, H, buf, x, y) {
  const m = await sharp(buf).metadata();
  const l = Math.max(0, -x);
  const t = Math.max(0, -y);
  const w = Math.min(m.width - l, W - Math.max(0, x));
  const h = Math.min(m.height - t, H - Math.max(0, y));
  if (w <= 0 || h <= 0) return;
  const clipped =
    l || t || w !== m.width || h !== m.height
      ? await sharp(buf).extract({ left: l, top: t, width: w, height: h }).toBuffer()
      : buf;
  layers.push({ input: clipped, left: Math.max(0, x), top: Math.max(0, y) });
}

async function scene(name, bgFile, W, H, items, mobile) {
  const layers = [];
  for (const it of items) {
    const s = await shadow(it.card);
    await place(layers, W, H, s.buf, it.x - s.pad, it.y - s.pad + 34);
    await place(layers, W, H, it.card.buf, it.x, it.y);
  }
  const full = await sharp(bgFile)
    .resize(W, H, { fit: "cover", position: "centre" })
    .modulate({ brightness: 0.92 })
    .composite(layers)
    .png()
    .toBuffer();
  await sharp(full).webp({ quality: 84 }).toFile(path.join(outDir, `${name}.webp`));
  await sharp(full)
    .resize(mobile[0], mobile[1])
    .webp({ quality: 80 })
    .toFile(path.join(outDir, `${mobile[2]}.webp`));
  console.log("wrote", name);
}

(async () => {
  const wide = src("backdrop-wide.webp");
  const tall = src("backdrop-tall.webp");
  const W = 2400;
  const H = 1500;
  const M = (n) => [1200, 750, `${n}.m`];

  /* cover: bet exchange + phone */
  await scene(
    "t",
    wide,
    W,
    H,
    [
      { card: await card(src("bet-exchange.webp"), { w: 1640 }), x: 170, y: 218 },
      { card: await phone(0, 430), x: 1770, y: 330 },
    ],
    M("t"),
  );
  /* g1: bet exchange, large */
  await scene(
    "g1",
    wide,
    W,
    H,
    [{ card: await card(src("bet-exchange.webp"), { w: 1860 }), x: 270, y: 146 }],
    M("g1"),
  );
  /* g2: tournaments + phone on the left */
  await scene(
    "g2",
    wide,
    W,
    H,
    [
      { card: await card(src("tournaments.webp"), { w: 1640 }), x: 640, y: 218 },
      { card: await phone(1, 430), x: 170, y: 330 },
    ],
    M("g2"),
  );
  /* g3: the four themes */
  const pw = 440;
  const gap = 72;
  const x0 = Math.round((W - (pw * 4 + gap * 3)) / 2);
  const phones = [];
  for (let i = 0; i < 4; i++)
    phones.push({ card: await phone(i, pw), x: x0 + i * (pw + gap), y: i % 2 ? 310 : 240 });
  await scene("g3", wide, W, H, phones, M("g3"));
  /* g4: VIP island + badges and levels */
  await scene(
    "g4",
    wide,
    W,
    H,
    [
      { card: await card(src("vip-island.webp"), { w: 1340, sharpen: true }), x: 150, y: 130 },
      {
        card: await card(src("vip-badges-storybook.webp"), {
          w: 1040,
          sharpen: true,
          crop: { left: 184, top: 112, width: 624, height: 396 },
        }),
        x: 1296,
        y: 790,
      },
    ],
    M("g4"),
  );
  /* hero: portrait banner */
  await scene(
    "hero.p",
    tall,
    1520,
    2688,
    [
      { card: await card(src("bet-exchange.webp"), { w: 1900 }), x: 130, y: 170 },
      { card: await phone(0, 690), x: 110, y: 900 },
      { card: await card(src("tournaments.webp"), { w: 1760 }), x: 560, y: 2010 },
    ],
    [1080, 1910, "hero.m"],
  );
})();
