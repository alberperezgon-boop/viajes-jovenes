# Mascota de Ruta16 (TravelMascot)

Un viajero pequeño, curioso y un poco torpe que vive dentro de la web. Es decoración: no da información, no aprueba nada y no sustituye ningún aviso.

## Archivos

- `mascota.js`: el componente `TravelMascot`. Dibuja el monigote en SVG a partir de ángulos (cabeza, ojos, gorra, mochila, brazos, piernas y accesorios) y lo anima interpolando esos números. No tiene dependencias.
- `../data/mascota.json`: toda la configuración (ver abajo). Para añadir una postura nueva basta con añadirla aquí.
- `hoja.mjs` → `hoja-personaje.html`: hoja de personaje (todas las posturas y sorpresas) y hoja de movimiento (reacciones y animaciones propias fotograma a fotograma). Se regenera con `node "70 Prototipo/mascota/hoja.mjs"`.
- `build.mjs` incrusta el componente y la configuración en el Planner, y dibuja la mascota fija de la pantalla de carga y de la página 404 (`web/404.html`, a partir de `web/404.plantilla.html`).

## Cómo se dibuja

- Proporciones fijas: cabeza de radio 7, tronco 22, brazo 12 + 11, pierna 14 + 14 (unidades del dibujo; de pie mide unos 66 px en escritorio).
- Trazo de tinta #1B1930, gorra violeta de la marca, mochila amarilla y acentos coral. Sin degradados, brillos ni sombras. Sobre fondo oscuro se dibuja en blanco.
- Cada postura es un objeto `pose` con ángulos en grados (0 = hacia abajo, positivo = hacia delante): `t` tronco, `h` cabeza, `ab1/ab2` brazo de atrás, `af1/af2` brazo de delante, `lb1/lb2` y `lf1/lf2` piernas, `tip` puntillas, `gx/gy` mirada, `props` accesorios y `contact` (`pies`, `asiento`, `manos` o `suelo`: qué parte toca la línea donde se apoya).
- Accesorios disponibles: `map`, `map-big`, `map-upside`, `docs`, `binoculars`, `camera`, `plane`, `suitcase`, `suitcase-big`, `suitcase-seat`, `umbrella`, `flag`, `star`, `zzz`, `question`, `sign`, `sunglasses`, `pack-ground` y `watch`.

## Configuración (`data/mascota.json`)

- `activa`: encenderla o apagarla.
- `escala`: tamaño en móvil, tableta y escritorio.
- `esperaEntreReacciones`, `autonomas` (cada cuánto hace algo por su cuenta y cada cuánto parpadea) y `multiclic` (cuántos clics seguidos sacan una reacción especial).
- `posturas`: cada una con nombre, `peso` (probabilidad), `pose`, `reacciones` permitidas al pulsarla, `autonomas` permitidas y `cerca` (qué hace cuando se acerca el ratón: `cabeza`, `mirar`, `leer`, `inclinar`, `apartarse` o `dormir`).
- `huevosPascua`: sorpresas poco frecuentes (`huevos.probabilidad`, ahora un 7 %). Sin puntos, colecciones ni premios.
- `ubicaciones`: dónde puede vivir, por vista (`inicio`, `lista` o `ficha`). `ancla` es el elemento donde se apoya, `linea` el borde (`arriba`, `abajo` o `base` para los separadores dibujados), `x` el tramo horizontal permitido, `minAncho` el ancho mínimo de pantalla, `tinta: light` para fondos oscuros, `suelo` para dibujarle un trocito de suelo y `contenedor` si el ancla recorta lo que sale de ella.
- `contextos`: posturas según la pestaña de la ficha (transporte → esperando el tren o con un avión de papel; dormir → descansando; papeleo → revisando papeles…). En el modo padres no sale.

## Lo divertido (v6, D-45)

- **Más reacciones al pulsarla**: da una vuelta, pega un salto con «!», se pone a bailar con notas, tropieza y se levanta sacudiéndose, y se le vuela la gorra. Están en `reaccionesExtra`, según lo que toca el suelo (de pie tiene todas; sentado, solo el salto y la gorra).
- **Se puede arrastrar** con el ratón o el dedo: patalea en el aire y, al soltarla, vuelve a su sitio con un rebote y se marea un poco (estrellitas). Nunca se queda en otro sitio.
- **Reacciona a lo que pasa en la web**: celebra con un corazón cuando guardáis un destino o mandáis «llegamos bien», baila cuando se aprueba la reserva, da un salto cuando buscáis, y si bajáis muy rápido se le vuela la gorra. Cada una, como mucho una vez cada 15 s, y solo si se ve en pantalla.
- **Secreto**: escribid «ruta16» en cualquier parte que no sea un campo de texto y se pone a bailar.
- **De noche** (de 23:00 a 7:00, con la hora del dispositivo) es más fácil encontrarla dormida.

## Reglas que cumple

- En cada carga elige ubicación y postura al azar y no repite la última combinación (se guarda solo eso, en `sessionStorage`). Durante la visita no cambia de sitio salvo en una reacción breve.
- Antes de mostrarse comprueba que no tapa textos, botones, formularios, mapas ni avisos, que no se sale de la pantalla y que solo su silueta recibe clics. Si no hay sitio bueno, no aparece.
- Se pulsa con ratón, dedo o teclado (es un botón con su etiqueta y foco visible). Las reacciones duran entre 0,4 y 1,2 s y siempre vuelve a su postura. Con el ratón cerca mira, levanta la vista o se despierta; nunca persigue el cursor.
- Hace algo por su cuenta solo de vez en cuando (cada 9-22 s como mucho), y solo si se ve en pantalla y la pestaña está activa.
- Respeta «reducir movimiento» y el botón «Pausar animaciones». En el pie hay un botón para ocultarla (se recuerda en este navegador).
- No registra nada de lo que el usuario hace con ella.
