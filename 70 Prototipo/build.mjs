// Construye el prototipo Ruta16 Planner (antes GoLiveIt) incrustando las fotos (Wikimedia Commons) y la guía legal.
// Uso: node "70 Prototipo/build.mjs"
// Salidas:
//   GoLiveIt-Planner.html                 -> página que se publica como artefacto (sin <html>/<head>)
//   GoLiveIt-Planner-para-compartir.html  -> documento completo para abrir en el navegador (mapa con calles y Mapbox)
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, extname, join, basename } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const root = join(dir, "..");
const src = readFileSync(join(dir, "planner.src.html"), "utf8");
// Fotos: las cinco de la demo y las que trajo el compañero (70 Prototipo/fotos), todas de Wikimedia Commons con crédito
const MIME = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };
const photos = {};
for (const folder of [join(root, "60 Demo", "fotos"), join(dir, "fotos")]) {
  if (!existsSync(folder)) continue;
  for (const f of readdirSync(folder)) { const m = MIME[extname(f).toLowerCase()]; if (m) photos[basename(f, extname(f))] = `data:${m};base64,` + readFileSync(join(folder, f)).toString("base64"); }
}
const readJson = (p, fallback) => existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : fallback;
const safe = o => JSON.stringify(o).replace(/</g, "\\u003c");

const legalPath = join(root, "60 Demo", "data", "legal.json");
let legal = { actualizado: null, items: [] };
if (existsSync(legalPath)) {
  legal = JSON.parse(readFileSync(legalPath, "utf8"));
  const bad = legal.items.filter(i => !i.id || !i.titulo || !i.url || !i.fuente || !Array.isArray(i.paises));
  if (bad.length) throw new Error("legal.json: puntos sin id, título, fuente, url o países: " + bad.map(i => i.id).join(", "));
}

const swap = (s, mark, value) => { if (!s.includes(mark)) throw new Error("Falta el marcador " + mark); return s.replace(mark, () => value); };
let page = swap(src, "/*__PHOTOS__*/{}", JSON.stringify(photos));
page = swap(page, '/*__LEGAL__*/{ "actualizado": null, "items": [] }', JSON.stringify(legal).replace(/</g, "\\u003c"));
const dnPath = join(dir, "data", "destinos-nuevos.json");
const destNew = existsSync(dnPath) ? JSON.parse(readFileSync(dnPath, "utf8")) : { destinos: [] };
page = swap(page, '/*__DESTNEW__*/{ "destinos": [] }', JSON.stringify(destNew).replace(/</g, "\\u003c"));
// Datos del compañero (demo avanzada, 07-10/11/2026): destinos, albergues consultados por correo, planes, coordenadas y créditos de fotos
const team = readJson(join(dir, "data", "datos-equipo.json"), { dest: {}, stays: [], plans: [] });
page = swap(page, '/*__TEAM__*/{ "dest": {}, "stays": [], "plans": [] }', safe(team));
page = swap(page, "/*__UBIC__*/{}", safe(readJson(join(dir, "data", "ubicaciones-alojamientos.json"), {})));
page = swap(page, "/*__CRED__*/{}", safe(readJson(join(dir, "data", "creditos-fotos.json"), {})));
page = swap(page, "/*__CITIES__*/[]", safe(readJson(join(dir, "data", "ciudades-es.json"), [])));
page = swap(page, "/*__CONSULT__*/[]", safe(readJson(join(dir, "data", "albergues-consultados.json"), [])));
page = swap(page, "/*__INV__*/{}", safe(readJson(join(dir, "data", "investigacion-11-11.json"), {})));
page = swap(page, "/*__NIGHT__*/{}", safe(readJson(join(dir, "data", "ocio-nocturno.json"), {})));
page = swap(page, "/*__LLEGADAS__*/{}", safe(readJson(join(dir, "data", "llegadas.json"), {})));
// Mascota (TravelMascot): código, configuración y dibujos fijos de la pantalla de carga y la página 404
const mascotaJs = readFileSync(join(dir, "mascota", "mascota.js"), "utf8"), mascotaCfg = readJson(join(dir, "data", "mascota.json"), { activa: false });
const TM = new Function(mascotaJs + "; return TravelMascot;")();
page = swap(page, "/*__MASCOTA_JS__*/", mascotaJs);
page = swap(page, "/*__MASCOTA__*/{}", safe(mascotaCfg));
page = swap(page, "<!--__MASCOTA_CARGA__-->", TM.svg(Object.assign({}, mascotaCfg.posturas.sentadoSuelo.pose, { f: 1 }), { ink: "light", scale: 1.25, cls: "ld-masc" }));
const tpl404 = join(dir, "web", "404.plantilla.html");
if (existsSync(tpl404)) writeFileSync(join(dir, "web", "404.html"), swap(readFileSync(tpl404, "utf8"), "<!--__MASCOTA_404__-->", TM.svg(Object.assign({}, mascotaCfg.posturas.mapa.pose, { props: ["map-upside", "question"], h: 10, eyes: "wide" }), { ink: "light", scale: 2 })));
writeFileSync(join(dir, "GoLiveIt-Planner.html"), page);

const body = page
  .replace(/^<meta charset="utf-8">\s*/, "")
  .replace(/<title>[^<]*<\/title>\s*/, "")
  .replace(/<meta name="claude:viewport-fit-sides"[^>]*>\s*/, "");
const standalone = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ruta16 · Vuestro primer gran viaje (demo)</title>
<meta name="description" content="Planifica tu primer viaje sin adultos con 16 o 17 años: destinos, transporte, alojamiento y planes que valen para tu edad, cada norma con su fuente y el papeleo claro para tu familia. Demo de un proyecto de emprendimiento.">
<meta name="theme-color" content="#5B3DF5">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ruta16">
<meta property="og:title" content="Ruta16 · Vuestro primer gran viaje">
<meta property="og:description" content="Destinos, transporte y planes que valen para 16 y 17 años, con cada norma y su fuente. Demo: no reserva ni cobra nada.">
<meta property="og:image" content="https://goliveit-ruta16.netlify.app/og.png">
<meta name="twitter:card" content="summary_large_image">
</head>
<body>
<noscript><p style="padding:24px;font-family:system-ui">Ruta16 necesita JavaScript para funcionar. Activadlo en el navegador y recargad la página.</p></noscript>
${body}
</body>
</html>
`;
writeFileSync(join(dir, "GoLiveIt-Planner-para-compartir.html"), standalone);
console.log(`Fotos: ${Object.keys(photos).length} · Destinos del equipo: ${Object.keys(team.dest).length} · Albergues: ${team.stays.length} · Planes: ${team.plans.length} · Guía legal: ${legal.items.length} · GoLiveIt-Planner.html: ${(page.length / 1024).toFixed(0)} KB`);
