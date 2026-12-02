// Genera la hoja de personaje y de movimiento de la mascota (mascota/hoja-personaje.html) a partir de mascota.js y data/mascota.json.
// Uso: node "70 Prototipo/mascota/hoja.mjs"
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const dir = dirname(fileURLToPath(import.meta.url)), require = createRequire(import.meta.url);
const M = require("./mascota.js"), cfg = JSON.parse(readFileSync(join(dir, "..", "data", "mascota.json"), "utf8"));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const line = '<div class="ln"></div>';
const cell = (id, p, extra = "") => `<figure><div class="st">${M.svg(p.pose, { scale: 1.6 })}${line}</div><figcaption><b>${esc(p.nombre)}</b><code>${id}</code>${extra}</figcaption></figure>`;
const poses = Object.entries(cfg.posturas).map(([id, p]) => cell(id, p, `<span>contacto: ${p.pose.contact || "pies"} · al acercarse: ${p.cerca}</span>`)).join("");
const eggs = Object.entries(cfg.huevosPascua).map(([id, p]) => cell(id, p, "<span>poco frecuente</span>")).join("");
// Hoja de movimiento: cada reacción en fotogramas clave sobre la postura de pie
const stand = cfg.posturas.saludando.pose;
const frames = (name, steps) => {
  let acc = { ...stand };
  const fr = [`<div class="fr">${M.svg(acc, { scale: 1.1 })}<i>inicio</i></div>`];
  steps.forEach(([d, ms]) => { if (d) { acc = { ...acc, ...d }; if (d.props) acc.props = d.props; delete acc.look; } fr.push(`<div class="fr">${M.svg(acc, { scale: 1.1 })}<i>${ms} ms</i></div>`); });
  const total = steps.reduce((s, x) => s + x[1], 0) + 260;
  return `<div class="mrow"><h3>${name}<small>${total} ms con la vuelta</small></h3><div class="frs">${fr.join("")}</div></div>`;
};
const motion = Object.entries(M.REACT).map(([k, v]) => frames(k, v)).join("");
const auto = Object.entries(M.AUTO).map(([k, v]) => frames(k, v)).join("");
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Mascota Ruta16 · hoja de personaje</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Figtree:wght@400;600&family=Caveat:wght@600&display=swap">
<style>
body{margin:0;background:#FBFAF6;color:#1B1930;font-family:Figtree,system-ui,sans-serif;padding:40px max(20px,calc((100vw - 1200px)/2))}
h1{font-family:"Bricolage Grotesque";font-size:3rem;letter-spacing:-.04em;margin:0}h2{font-family:"Bricolage Grotesque";font-size:1.6rem;margin:48px 0 6px;letter-spacing:-.02em}
.hand{font-family:Caveat,cursive;font-size:1.5rem;color:#5B3DF5}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px}
figure{margin:0;background:#fff;border:1.5px solid #1B1930;border-radius:16px 18px 15px 17px;padding:14px;display:grid;gap:8px}
.st{position:relative;display:grid;place-items:end center;min-height:150px}.st svg{position:relative;z-index:1;max-width:100%;height:auto}
.ln{position:absolute;left:6%;right:6%;bottom:calc(var(--g,0px) + 6px);height:2px;background:repeating-linear-gradient(90deg,#1B1930 0 7px,transparent 7px 11px);opacity:.25}
figcaption{display:grid;gap:2px;font-size:.82rem}figcaption b{font-size:.95rem}code{font-size:.72rem;color:#5B3DF5}figcaption span{color:#66637A}
.mrow{background:#fff;border:1.5px solid #1B1930;border-radius:16px;padding:12px 14px;margin-bottom:10px}.mrow h3{margin:0 0 6px;font-family:"Bricolage Grotesque";font-size:1.05rem;display:flex;gap:10px;align-items:baseline}.mrow small{font-family:Figtree;font-weight:400;color:#66637A;font-size:.78rem}
.frs{display:flex;gap:10px;align-items:flex-end;overflow-x:auto}.fr{display:grid;justify-items:center;gap:2px}.fr i{font-style:normal;font-size:.7rem;color:#66637A}
ul{line-height:1.7}
</style></head><body>
<h1>La mascota de Ruta16</h1><p class="hand">un viajero pequeño, curioso y un poco torpe que vive dentro de la web</p>
<h2>Reglas de construcción</h2>
<ul>
<li><b>Proporciones fijas</b> (en unidades del dibujo): cabeza de radio 7, cuello 1,6, tronco 22, brazo 12 + antebrazo 11, muslo 14 + pierna 14, pie 3,4. Altura de pie ≈ 66 unidades (66 px en escritorio).</li>
<li><b>Trazo</b>: tinta #1B1930 de 2,6 unidades, extremos redondos. Cada segmento se curva un poco y la cabeza no es un círculo perfecto: parece hecho con rotulador fino.</li>
<li><b>Señas de identidad</b>: gorra violeta de la marca (#5B3DF5) con visera hacia donde mira, mochila amarilla (#FFD84D) a la espalda y dos puntos por ojos. Sin boca: la expresión sale de los ojos, la cabeza y el cuerpo.</li>
<li><b>Acentos</b>: solo coral (#E2493A) en maleta, ruta del mapa y paraguas. Sin degradados, brillos ni sombras.</li>
<li><b>Modular</b>: cada postura son unos pocos ángulos (tronco, cabeza, brazos y piernas) y accesorios. Las animaciones interpolan esos números, así que no hay un archivo por fotograma.</li>
<li><b>Sobre fondo oscuro</b> (como el bloque violeta del cierre) se dibuja en blanco.</li>
</ul>
<h2>Posturas (${Object.keys(cfg.posturas).length})</h2><div class="grid">${poses}</div>
<h2>Sorpresas poco frecuentes (${Object.keys(cfg.huevosPascua).length})</h2><p>Salen con una probabilidad baja (${Math.round(cfg.huevos.probabilidad * 100)} %). No hay puntos, colecciones ni premios.</p><div class="grid">${eggs}</div>
<h2>Hoja de movimiento: reacciones al pulsarla</h2><p>Duran entre 400 y 1.200 ms y siempre vuelven a la postura de partida. Tras ${cfg.multiclic.clics} clics seguidos sale una especial (desconcierto, brazos cruzados, se esconde, se quiere ir o saca el cartel «¿Nos vamos?»).</p>${motion}
<h2>Animaciones propias (poco frecuentes)</h2><p>Cada ${cfg.autonomas.min / 1000}-${cfg.autonomas.max / 1000} s como mucho, y solo si se ve en pantalla. Parpadeo cada ${cfg.autonomas.parpadeo[0] / 1000}-${cfg.autonomas.parpadeo[1] / 1000} s.</p>${auto}
</body></html>`;
writeFileSync(join(dir, "hoja-personaje.html"), html);
console.log("hoja-personaje.html ·", Object.keys(cfg.posturas).length, "posturas ·", Object.keys(cfg.huevosPascua).length, "sorpresas");
