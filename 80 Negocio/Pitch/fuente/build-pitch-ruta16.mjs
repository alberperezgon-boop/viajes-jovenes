// Construye el pitch de Ruta16 en HTML a partir de pitch-ruta16.src.html.
// Uso: node "80 Negocio/Pitch/fuente/build-pitch-ruta16.mjs"
// Salidas:
//   80 Negocio/Pitch/Ruta16-Pitch.html          -> documento completo para abrir en cualquier navegador y presentar
//   80 Negocio/Pitch/fuente/Ruta16-Pitch.artefacto.html -> la misma página sin <html>/<head>, para publicarla como artefacto
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, basename, extname } from "node:path";
import { fileURLToPath } from "node:url";
const dir = dirname(fileURLToPath(import.meta.url)), root = join(dir, "..", "..", ".."), require = createRequire(import.meta.url);
const TM = require(join(root, "70 Prototipo", "mascota", "mascota.js"));
const cfg = JSON.parse(readFileSync(join(root, "70 Prototipo", "data", "mascota.json"), "utf8"));
const curva = JSON.parse(readFileSync(join(root, "80 Negocio", "GoLiveIt - financiación y recuperación-curva.json"), "utf8"));
let s = readFileSync(join(dir, "pitch-ruta16.src.html"), "utf8");
const swapAll = (re, fn) => { s = s.replace(re, fn); };

// Imágenes (WebP pequeñas, incrustadas)
const IMG = {}; for (const f of readdirSync(join(dir, "img"))) IMG[basename(f, extname(f))] = "data:image/webp;base64," + readFileSync(join(dir, "img", f)).toString("base64");
swapAll(/\{\{IMG:([a-z-]+)\}\}/g, (m, k) => { if (!IMG[k]) throw new Error("falta la imagen " + k); return IMG[k]; });
// Logo oficial (sin título accesible duplicado)
const logo = readFileSync(join(root, "70 Prototipo", "marca", "logo-horizontal.svg"), "utf8").trim().replace(/ role="img" aria-labelledby="t"><title id="t">Ruta16<\/title>/, ' role="img" aria-label="Ruta16">');
s = s.replace("{{LOGO}}", () => logo);
// Mascota: posturas de la configuración y dos montadas para el pitch
const POSE = Object.assign({}, cfg.posturas, cfg.huevosPascua, {
  confuso: { pose: Object.assign({}, cfg.posturas.saludando.pose, { af1: 20, af2: 30, h: 16, eyes: "wide", props: ["question"] }) },
  cartel: { pose: { h: -6, ab1: -10, ab2: 8, af1: 160, af2: 10, props: ["sign"] } }
});
swapAll(/\{\{MASC:([a-zA-Z]+):([\d.]+)(?::(light))?\}\}/g, (m, k, sc, ink) => { if (!POSE[k]) throw new Error("falta la postura " + k); return TM.svg(Object.assign({ f: -1 }, POSE[k].pose), { scale: +sc, ink: ink || "dark" }); });
// Iconos de las funciones
const ICO = {
  edad: '<path d="M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M8.5 12.5l2.4 2.4 4.6-5"/>',
  familia: '<circle cx="7.5" cy="6" r="2.5"/><circle cx="16.5" cy="6" r="2.5"/><path d="M3 20v-3.5A4.5 4.5 0 0 1 7.5 12M21 20v-3.5a4.5 4.5 0 0 0-4.5-4.5M8.5 21v-1.6a3.5 3.5 0 0 1 7 0V21"/><circle cx="12" cy="12.6" r="1.9"/>',
  voto: '<path d="M4 12h4l3-7 2 14 3-7h4"/>',
  cuentas: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M15 15h3"/>',
  llegada: '<path d="M12 21s-6-5.5-6-10.5a6 6 0 0 1 12 0C18 15.5 12 21 12 21z"/><path d="M9.5 10.5l1.8 1.8 3.4-3.6"/>'
};
swapAll(/\{\{ICO:([a-z]+)\}\}/g, (m, k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`);
// Trazos a mano en los titulares
const HD = { under: '<svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 62 C 30 40, 70 78, 110 52 S 170 38, 198 56"/><path pathLength="1" d="M22 88 C 70 72, 130 92, 186 78"/></svg>', circle: '<svg viewBox="0 0 200 86" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M104 8 C 40 4, 4 26, 8 48 C 12 72, 70 82, 124 78 C 176 74, 198 54, 192 32 C 186 12, 136 2, 86 8 C 66 11, 50 16, 42 22"/></svg>' };
swapAll(/(<span class="hd (under|circle)"[^>]*>)([^<]*)(<\/span>)/g, (m, a, k, t, b) => a + t + HD[k] + b);
// Gráfica: ingresos anuales (barras) y caja acumulada mes a mes (línea), las dos a escala
const fmt = n => n.toLocaleString("es-ES");
const years = [["2027", 18627], ["2028", 48318], ["2029", 194190], ["2030", 322980], ["2031", 467419]];
const W = 860, bx0 = 70, bw = 104, gap = 56, top = 40, bh = 230, max = 500000;
let g = `<svg viewBox="0 0 ${W} 520" role="img" aria-label="Ingresos anuales sin IVA de 2027 a 2031 y caja acumulada mes a mes, que pasa a positivo en junio de 2028">`;
g += `<text x="0" y="16" class="lbl">INGRESOS SIN IVA, POR AÑO</text>`;
[0, 250000, 500000].forEach(v => { const y = top + bh - v / max * bh; g += `<path d="M${bx0 - 14} ${y} H ${W}" stroke="#E2DFEC" stroke-width="1.5"/><text x="${bx0 - 20}" y="${y + 5}" class="lbl" text-anchor="end">${v ? v / 1000 + " mil" : "0"}</text>`; });
years.forEach(([y, v], i) => { const h = v / max * bh, x = bx0 + i * (bw + gap); g += `<rect class="bar" style="--d:${i}" x="${x}" y="${top + bh - h}" width="${bw}" height="${h}" rx="10" fill="${i === 4 ? "#5B3DF5" : i >= 2 ? "#8E7BFF" : "#CFC6FF"}" stroke="#1B1930" stroke-width="2"/><text x="${x + bw / 2}" y="${top + bh - h - 12}" text-anchor="middle" class="val">${fmt(v)} €</text><text x="${x + bw / 2}" y="${top + bh + 26}" text-anchor="middle" class="lbl">${y}</text>`; });
// Caja acumulada
const c = curva.caja, ct = 350, chh = 140, cmin = Math.min(...c), cmax = Math.max(...c), X = i => bx0 + i / (c.length - 1) * (W - bx0 - 20), Y = v => ct + (cmax - v) / (cmax - cmin) * chh;
g += `<text x="0" y="${ct - 26}" class="lbl">CAJA ACUMULADA DESDE LA INVERSIÓN (MES A MES)</text>`;
g += `<path d="M${bx0} ${Y(0)} H ${W - 20}" stroke="#1B1930" stroke-width="1.5" stroke-dasharray="4 6"/><text x="${bx0 - 20}" y="${Y(0) + 5}" class="lbl" text-anchor="end">0 €</text><text x="${bx0 - 20}" y="${Y(cmax) + 5}" class="lbl" text-anchor="end">${Math.round(cmax / 1000)} mil</text>`;
g += `<path class="cash" pathLength="1" d="M${c.map((v, i) => X(i).toFixed(1) + " " + Y(v).toFixed(1)).join(" L")}" fill="none" stroke="#17633F" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
const ri = c.findIndex(v => v > 0);
g += `<g class="dot" style="--d:6"><circle cx="${X(ri)}" cy="${Y(c[ri])}" r="9" fill="#FFD84D" stroke="#1B1930" stroke-width="3"/><text x="${X(ri) + 16}" y="${Y(c[ri]) - 14}" font-size="19" font-weight="700">Recuperada · jun 2028</text></g>`;
[1, 13, 25, 37, 49].forEach((m, i) => { g += `<text x="${X(m)}" y="${ct + chh + 28}" class="lbl" text-anchor="middle">${2027 + i}</text>`; });
g += `</svg>`;
s = s.replace("{{CHART}}", () => g);
// Confeti del cierre
const COL = ["#5B3DF5", "#E2493A", "#1B1930", "#FFFFFF", "#17633F"];
let cf = ""; for (let i = 0; i < 26; i++) cf += `<i class="cf" aria-hidden="true" style="left:${(i * 37 + 13) % 100}%; background:${COL[i % COL.length]}; --t:${5 + (i % 5)}s; --dl:${(i * 0.37) % 4}s; --x:${(i % 2 ? 1 : -1) * (40 + (i * 13) % 80)}px"></i>`;
s = s.replace("{{CONFETI}}", () => cf);
if (/\{\{[A-Z]+/.test(s)) throw new Error("quedan marcadores sin rellenar: " + s.match(/\{\{[^}]+\}\}/)[0]);
writeFileSync(join(dir, "Ruta16-Pitch.artefacto.html"), s);
const t = s.match(/<title>[^<]*<\/title>/)[0], body = s.replace(t, "");
writeFileSync(join(dir, "..", "Ruta16-Pitch.html"), `<!doctype html>\n<html lang="es">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n${t}\n</head>\n<body>\n${body}\n</body>\n</html>\n`);
console.log("Ruta16-Pitch.html ·", Math.round(s.length / 1024), "KB");
