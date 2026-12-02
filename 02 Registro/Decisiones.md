---
tipo: registro
actualizado: 2026-11-07
---

# Registro de decisiones

Cada decisión dice quién la tomó, con qué evidencia y qué la haría cambiar. Las decisiones «propuestas» están pendientes de que las acepte el equipo.

| ID | Fecha | Decisión | Por qué | Quién | Estado | Se revisa si… |
|---|---|---|---|---|---|---|
| D-01 | 07/11/2026 | Una sola fuente de verdad: bóveda de Obsidian que también es repositorio Git privado en GitHub (`alberperezgon-boop/viajes-jovenes`) | No perder contexto ni repetir investigaciones; historial de cambios | Alberto | Tomada | El equipo prefiere otra herramienta compartida |
| D-02 | 07/11/2026 | Toda afirmación lleva etiqueta de fiabilidad (`VERIFICADO`, `OFICIAL-INDIRECTO`, `SECUNDARIA`, `CONOCIMIENTO PREVIO`, `INFERENCIA`, `HIPÓTESIS`) | Separar hechos de suposiciones | Alberto | Tomada | — |
| D-03 | 07/11/2026 | No se programa la aplicación hasta terminar la fase 2 (validación) | Indicación del propio planteamiento del proyecto | Alberto | Tomada | — |
| D-04 | 07/11/2026 | Las encuestas se titulan «Encuesta sobre viajes de jóvenes» y no mencionan ninguna app hasta el final | Evitar que respondan solo los entusiastas y sesgar las respuestas | — | **Propuesta** | El equipo lo rechaza con un motivo mejor |
| D-05 | 07/11/2026 | La encuesta de jóvenes incluye 18-19 años como **grupo de comparación** | Si los problemas «por edad» aparecen igual a los 18-19, no son de edad (H-08) | — | **Propuesta** | — |
| D-06 | 07/11/2026 | Los umbrales de decisión del [[Plan de análisis]] se acuerdan **antes** de ver los resultados | Evitar el sesgo de confirmación | — | **Propuesta** | — |
| D-07 | 07/11/2026 | El análisis de Corner usa solo información pública y el uso normal de la app: nada de *scraping*, ingeniería inversa de su API ni copia de diseño o textos | Legalidad y originalidad; sus condiciones lo prohíben expresamente (E-20) | Alberto | Tomada | — |
| D-08 | 07/11/2026 | Se construye una **demo navegable con datos de ejemplo** para entrevistas y para la puesta en común. No es el MVP ni sustituye la validación (D-03 sigue en pie) | Hace falta algo tangible que enseñar al equipo y a los entrevistados | Alberto | Tomada | Las entrevistas muestran que la demo sesga las respuestas |
| D-09 | 07/11/2026 | Funciones de la demo: las de [[Funciones adaptadas de Corner]] | Principios de Corner aplicados a nuestras hipótesis | Alberto | Tomada | — |
| D-12 | 07/11/2026 | La propuesta de Alberto se llama **GoLiveIt** (nombre provisional), con paleta cobalto + mandarina y **fotos reales** de Wikimedia Commons con licencia libre (CC0, CC BY, CC BY-SA) y crédito visible. Se mantienen las animaciones propias encima de las fotos | Lo pidió Alberto | Alberto | Tomada | La comprobación de marca y dominio (Q-21) sale mal |
| D-11 | 07/11/2026 | Demo v2: **la edad es el primer filtro** (15, 16, 17 o 18 y con quién vas); recalcula vuelos, alojamientos y destinos, y enseña por país lo que la ley permite con esa edad (ocio, alcohol, museos, transporte). Ilustraciones animadas propias en SVG, sin fotos de terceros | Lo pidió Alberto; el público es de 16-17 | Alberto | Tomada | Las entrevistas a padres muestran que el bloque de alcohol resta confianza (H-04) |
| D-10 | 07/11/2026 | La demo v1 se centra en **viajes al extranjero** (Lisboa, París, Roma, Berlín, Londres), añade **buscador de vuelos con enlaces externos** (Google Flights, Skyscanner, Kayak) y **comparador de aerolíneas por normas para menores**, y usa los datos de la web Ruta16 del compañero etiquetados como «Equipo» | Lo pidió Alberto, y así se alinea con la demo del compañero para poder combinarlas | Alberto | Tomada | La encuesta muestra que los viajes nacionales son mucho más frecuentes (H-09) |

## D-13. La demo simula la reserva (08/11/2026)

- **Decisión:** el Planner simula reservar vuelo y alojamiento, como un comparador, pero filtrado por edad: elegir, revisar las condiciones de la aerolínea, del alojamiento y del país, y **enviar la reserva a la familia para que la apruebe y la pague**.
- **Por qué:** lo pidió Alberto para que la demo se entienda como producto. El paso por la familia refleja la realidad legal: los menores no pueden contratar y las aerolíneas y alojamientos piden un adulto. Además, es nuestra propuesta de valor para los padres.
- **Límites:** todo lleva la marca «simulación» o «demo». Horarios y precios de ejemplo. No se reserva ni se cobra nada, y **no se piden datos de pago ni de documentos**. Las tarjetas de embarque llevan «NO VÁLIDO PARA VIAJAR». Sustituye a la regla anterior de «sin reservas simuladas» solo para el Planner.

## D-14. Funciones que copiamos de los buscadores, y las que no (11/11/2026)

- **Decisión:** del benchmark [[Buscadores y empresas de viaje - ingeniería inversa]] se implementan en el Planner: **sin transbordos por cuenta propia** para grupos con menores (siempre activo y explicado), **bus** junto al avión (FlixBus, edad verificada: desde 15), **precio por persona en el mapa**, **calendario «bajo / típico / alto»** (de ejemplo y marcado así), **bote común** y **hucha** en «Mi viaje», **checklist** de papeles y maleta, **compartir** por WhatsApp o correo, y **memoria del plan** en el navegador.
- **No se copian:** ofertas con prisa o cuentas atrás, congelar el precio pagando, predicciones sin histórico propio, chat abierto con desconocidos (Hostelworld) ni ubicación en directo por defecto.
- **Por qué:** son públicos menores; lo que empuja a decidir con prisa o expone datos no encaja con la confianza de las familias.

## D-15. Cuatro destinos nuevos con reglas generadas desde su norma publicada (11/11/2026)

- **Decisión:** Oporto, Ámsterdam y Dublín pasan a ser viables con sus condiciones; Praga sigue pendiente (Q-22 y Q-25). Las reglas salen de `70 Prototipo/data/destinos-nuevos.json` (fuentes en [[Destinos nuevos - normas para 16-17]]). Lo que depende de cada local o no está confirmado sale «sin confirmar». Los vuelos dependen de la ciudad de salida. Precios de ejemplo.
- **Nota:** el archivo que llegó como «demo del compañero con más destinos» era idéntico al nuestro, así que estos destinos los ha verificado el equipo de investigación de la sesión.

## D-16. Se integra la demo avanzada del compañero con nuestro criterio de prudencia (11/11/2026)

- **Decisión:** entran sus 19 destinos, los 25 albergues consultados por correo, 31 planes, 22 fotos con crédito y el buscador de ciudad de salida (solo España). Ver [[Demo avanzada del compañero (ProyectoMinor)]].
- **Ajustes:** «16 por confirmar» → pendiente; ante dos normas distintas, la más prudente (Pousada do Porto: 17); España en bus y sin permiso de viaje; Luxemburgo pendiente por la entrada; vuelos de los destinos nuevos marcados como rutas de ejemplo.
- **Por qué:** sus correos con albergues son la mejor prueba primaria que tiene el equipo; la regla de no dar por permitido lo dudoso se mantiene.

## D-17. Papeles, confirmación por escrito y precio total, sin salirnos del núcleo (11/11/2026)

- **Decisión:** el Planner añade tres funciones del plan de [[fixes|grietas de la competencia]]: (1) **carta de autorización de los padres** por albergue, rellena con fechas, albergue y grupo, en español e inglés, para imprimir (los datos de documentos se escriben a mano; aquí no se meten); (2) **«Pedir que lo confirmen»**: correo listo en el idioma del albergue (es, pt, fr, it, de; inglés en el resto) que se abre en el correo del usuario; GoLiveIt no envía nada; (3) **precio total honesto**: extras que suben al pagar (maleta de cabina y sentarse juntos, de ejemplo y solo si se marcan), tasa turística como pendiente y enlaces de **reserva directa** con la aerolínea o el albergue.
- **Entra la investigación del 11/11** ([[Investigación 11-11 - entrada, ocio y aerolíneas]]): Austria, Polonia (inferencia nuestra, etiqueta OFICIAL-INDIRECTO) y Luxemburgo pasan a «con carta de los padres»; Hungría, Grecia y Chequia siguen pendientes. Air France, desde 15 (etiqueta SECUNDARIA: solo extractos del buscador).
- **Normas de alcohol y horarios del país:** van en un recuadro aparte de la pestaña Planes («no son planes»), con lenguaje neutro. No se presentan como algo que hacer.
- **No se escribe a las aerolíneas por ahora:** la investigación ya resuelve las dudas de edad (Ryanair, Transavia, easyJet, Wizz Air) y Alberto pidió no salirnos de la línea del proyecto.
- **Por qué:** 10 de los 11 albergues que respondieron piden autorización de los padres, y la queja más repetida de la competencia es el engaño en el precio y los intermediarios (352 reseñas).

## D-18. Modo padres: la familia ve el viaje antes de aprobarlo (11/11/2026)

- **Decisión:** el Planner tiene una vista **solo lectura** para la familia (botón «Modo padres» en cada destino, en «Mi viaje» y en la pantalla de pago). Enseña quién va y desde dónde, el precio orientativo, lo comprobado para su edad (transporte, alojamiento y papeles de entrada, cada uno con su fuente y etiqueta, y si el equipo consultó el alojamiento por correo), lo que tiene que hacer la familia (con las cartas de autorización), **lo que todavía no sabemos** y un **plan B** (112/999, consulado vía Exteriores, Registro de Viajeros, seguro, derechos si no les dejan embarcar y otros alojamientos que aceptan su edad). Termina con «Aprobamos» (pago simulado) o «Tenemos dudas».
- **Enlace para la familia:** `#familia=` con edades, fechas, destino y elecciones; **nunca nombres**. Abre directamente la vista y no pisa el plan guardado en ese navegador. Dentro del artefacto de claude.ai no se genera enlace (la página va en un marco); funcionará cuando el HTML esté en una web.
- **Por qué:** los padres pagan, firman y deciden (D-13); las grietas de la competencia muestran que nadie se dirige a ellos ([[fixes|Grietas de la competencia]], punto 6). Sigue en la línea del proyecto: viajar sin adultos, con la familia informada.
- **Pendiente:** validarlo con padres (encuesta F o entrevistas) antes de darle más peso.

## D-19. Vuelos en tiempo real con un conector local, y salidas desde el aeropuerto real (11/11/2026)

- **Decisión:** precios reales con **Duffel** (única API de vuelos con alta autoservicio en noviembre de 2026: Amadeus Self-Service cerró el 17/07/2026; Kiwi y Travelpayouts piden aprobación) mediante `70 Prototipo/conector-vuelos.mjs`, que guarda la clave y busca con las **edades reales**, sin billetes separados. La demo cruza cada oferta con nuestras reglas por aerolínea y manda a reservar directo. Ver [[Conector de vuelos en tiempo real]].
- **Salidas («Salís de»):** se muestra el **aeropuerto real** más cercano entre 35 aeropuertos españoles (coordenadas aproximadas) y se usa en Kayak, Skyscanner, Google Flights y el conector. Los vuelos de ejemplo siguen saliendo de los 5 aeropuertos de la demo, y se dice. Desde **Canarias, Baleares, Ceuta y Melilla** ya no se ofrece bus a la península: vuelos de ejemplo marcados como tales. Se quita el «a 0 km» y el campo selecciona el texto al entrar.
- **Por qué:** era un fallo real (de Bilbao se buscaba desde Madrid; de Las Palmas, bus por carretera) y los precios en directo son el núcleo de «un Skyscanner para jóvenes».

## D-20. Ocio nocturno por región y por local (11/11/2026)

- **Decisión:** la pestaña Planes tiene el bloque «🌙 Noche: qué os dejan», con la norma de la región (Madrid, Andalucía, Cataluña, Comunitat Valenciana, Alemania, Países Bajos, Reino Unido, Francia, Italia, Portugal e Irlanda) y 14 normas de 13 locales con su edad publicada. Lo que no publica edad sale pendiente. Ver [[Ocio nocturno - edad por local]].
- **Hallazgo:** con 16-17, las discotecas de las ciudades grandes son casi siempre de 18; lo abierto son conciertos, sesiones sin alcohol (Madrid, desde 14) y fiestas para adolescentes.

## D-21. El modo padres usa el precio real y la familia reserva (modo test) (11/11/2026)

- **Decisión:** el modo padres añade (1) un **resumen de un vistazo** (comprobado, con condiciones, pendiente), (2) **precio real del vuelo** con Duffel (la oferta más barata de una aerolínea que les deja volar a su edad) y **reserva en modo test pagada por la familia**, (3) un **calendario de papeles** con fechas reales del viaje (permiso de viaje entre 90 y 7 días antes, TSE, seguro, confirmación escrita, cartas y Registro de Viajeros, con fuentes) y (4) **lo que suelen preguntar los padres**, respondido con fuentes de la guía.
- **Prueba:** Duffel aceptó en modo test las reservas de grupos de 16-17 (y mixtos con 15) sin un adulto en el vuelo. Ver [[Conector de vuelos en tiempo real]].
- **Límite:** desde la demo nunca se reserva de verdad; en modo real, cada aerolínea decide con la fecha de nacimiento.

## D-22. Mejoras de la revisión del 17/11: ordenar, descuentos por edad y estética (17/11/2026)

- **Decisión:** lista con **ordenar** (pega, precio, cercanía) y **«Solo los que entran en la pasta»**; recuadro **«Descuentos y pases para vuestra edad»** (Carné Joven, Interrail Youth, DiscoverEU) con fuentes; **«Otras formas de ir»** con BlaBlaCar como no apto para menores; arreglos estéticos (mapa sin etiquetas amontonadas, precios legibles, campos alineados, cabecera más limpia, foco visible) y del intérprete («salimos de X» no es el destino). Ver [[Mejoras 17-11 - competencia y estética]].
- **Por qué:** Alberto pidió revisar la competencia y mejorar la estética sin salirse del núcleo; todo lo añadido sirve para decidir a dónde pueden ir con su edad y su dinero.

## D-23. El tren entra junto a avión y bus (17/11/2026)

- **Decisión:** la pestaña «Vuelos» pasa a llamarse **«Transporte»** e incluye tren con la norma de edad de cada operador: Renfe (sin condiciones desde 14), Iryo (14-17 con consentimiento de los padres), Ouigo (pendiente: no lo publica) y SNCF TGV INOUI (desde 12). Ver [[Tren - edad por operador]].
- **Datos:** red de 12 estaciones; Iryo y Ouigo solo en corredores con Madrid; desde Barcelona, TGV a París y Renfe a Marsella. Rutas, horarios y precios **de ejemplo** (se dice en la pestaña). Desde Canarias, Baleares, Ceuta y Melilla no hay tren a la península.
- **Por qué:** era la propuesta 1 de la revisión de competencia (Omio, Trainline, Rome2Rio) y, dentro de España, el tren es muchas veces la mejor opción para 16-17.

## D-24. Cómo llegar al alojamiento (17/11/2026)

- **Decisión:** recuadro **«🧭 Cómo llegar al alojamiento»** en las pestañas Todo y Transporte y en el modo padres. Incluye:
  - del aeropuerto al centro, con línea, tiempo, precio y horario, en 14 ciudades (`70 Prototipo/data/llegadas.json`);
  - el **último tramo** hasta el alojamiento cuando tenemos su ubicación;
  - un aviso si el vuelo de ejemplo **llega de noche**.
  
  Si se va en bus o tren: llegada a la estación. Sin datos de una ciudad: pendiente.
- **Fuentes:**
  - Oficiales: París (14 € desde el 1/1/2026, Île-de-France Mobilités), Berlín (23 min, aeropuerto), Niza (aeropuerto) y Budapest (2.500 HUF, BKK).
  - El resto, guías marcadas como SECUNDARIA (precios orientativos que no siempre coinciden).
- **Por qué:** propuesta 4 de [[Mejoras 17-11 - competencia y estética]] (Rome2Rio). Es lo que más agobia al llegar y tranquiliza a las familias.

## D-25. Viaje compartido con el grupo, con niveles (17/11/2026)

- **Decisión:** botón **«👥 Compartir con el grupo»** en cada destino y en «Mi viaje», con dos niveles:
  - **Solo el grupo:** plan, cómo llegar, bote común y lista de cada uno.
  - **Grupo + familias:** además, un botón a lo que verán los padres.
  
  Comportamiento del enlace `#grupo=`:
  - Abre la vista directamente.
  - **No pisa el plan guardado** de quien lo abre hasta que pulsa «Usar este plan en mi planner».
  - Lo que cada uno marca en su lista se queda en su navegador.
- **Privacidad:** nunca público; el enlace lleva edades, elecciones y lo ahorrado en el bote, **nunca nombres** (en el bote: «Persona 1, 2…»). Dentro del artefacto de claude.ai no hay enlace; funciona con la web publicada.
- **Por qué:** propuesta 5 de [[Mejoras 17-11 - competencia y estética]] (Polarsteps, Wanderlog), sin ubicación en directo ni chat abierto (D-14).

## D-26. Avisos de precio sin prisas (17/11/2026)

- **Decisión:** en la pestaña Transporte, **«🔔 Vigilar este precio»** guarda el precio real (Duffel) del vuelo más barato de una aerolínea que deja volar al grupo.
  - Se vuelve a comprobar al abrir el planner (como mucho cada 30 minutos) o con «Comprobar ahora».
  - Enseña la evolución con una gráfica pequeña.
  - Si baja, da un aviso **sin prisas** con botones para contárselo al grupo o a la familia por WhatsApp o correo.
  - «Mi viaje» lista los precios vigilados; todo se guarda solo en el navegador.
- **Sin conector:** lo explica, y un ejemplo marcado como **simulación** enseña cómo es un aviso.
- **No se copia:** cuentas atrás, «quedan pocas plazas» ni notificaciones push (D-14).
- **Prueba:** con Duffel en modo test, el precio guardado (66 €) y la nueva comprobación (65 €) dieron el aviso correcto; el token no se guardó en ningún archivo.

## D-27. Estética: iconos propios, estados unificados y contraste (17/11/2026)

- **Decisión:**
  - **Iconos:** 23 iconos SVG propios (de trazo, en el color del texto) sustituyen a los emojis de la interfaz, que se veían distintos en cada ordenador. Los textos para WhatsApp y correo conservan sus emojis, y los documentos para imprimir llevan los iconos.
  - **Estados:** las mismas palabras en toda la vista de los jóvenes.
  - **Tarjetas:** un solo motivo por tarjeta.
  - **Estados vacíos:** con dibujo.
- **Contraste (WCAG):** naranja con texto oscuro 7,3:1; azul con blanco 8,6:1; texto secundario 5,8:1 (claro) y 7,7:1 (oscuro); estados en oscuro, de 7,9 a 9,8:1. Todo supera AA.

## D-28. Opiniones de jóvenes sobre la entrada, sin inventar ninguna (17/11/2026)

- **Decisión:** cada alojamiento de la pestaña Dormir tiene **«💬 Opiniones sobre la entrada»** con preguntas cerradas:
  - ¿os dejaron entrar? (sí / con papeles / no);
  - edad;
  - mes;
  - qué pidieron: autorización, copia del DNI de los padres, habitación privada o alguien de 18;
  - un comentario de 200 caracteres.
- **Moderación:** se quitan solos correos, teléfonos, @usuarios y enlaces, y se explican las normas (sin nombres, redes ni fotos). En la app real, todo se revisaría antes de publicarse.
- **No se inventa ninguna opinión,** ni siquiera como ejemplo. Mientras no haya, se enseña la evidencia real: la respuesta del alojamiento al equipo (EQUIPO). En la demo, la opinión de cada uno se guarda solo en su navegador y se marca como pendiente de moderación.
- **Pendiente para la app real:** servidor con moderación, verificación de que quien opina estuvo allí y política de datos de menores (RGPD; consentimiento a partir de 14 años en España).

## D-29. Revisión de claridad y lenguaje (17/11/2026)

- **Decisión:**
  - **Textos fuera de la vista:** ningún código interno (Q-xx) y ninguna etiqueta en bruto; las etiquetas pasan a palabras claras («Fuente oficial», «Web de la empresa», «Lo preguntamos nosotros», «Otra fuente», «Sin confirmar»).
  - **Destinos sin confirmar:** desaparecen «Regla del motor» y los porcentajes del motor, y el papeleo general queda plegado (de 868 a 92 palabras).
  - **Lenguaje:** tarjetas con palabras que no confunden («Ida y vuelta», «Entra en la pasta», «formas de ir»); portada en plural; leyenda del mapa con las mismas etiquetas que el resto.
  - **«¿Cómo va esto?»:** primero para los jóvenes; lo técnico, plegado para el equipo.
- **Opciones siguientes** en [[Revisión 17-11 - claridad, ruido y lenguaje]]. La recomendación es acortar la lista, poner un solo sello de ejemplo, el botón «Reservar (simulación)», fuentes más discretas y explicar «Sí, pero ojo».

## D-30. Menos ruido y nada que lleve a engaño (17/11/2026)

- **Decisión:** se hacen las cinco opciones pequeñas de [[Revisión 17-11 - claridad, ruido y lenguaje]]:
  - **(1) Lista más corta:** los destinos que no salen pasan a una lista plegada («Fuera de juego por ahora: 12 destinos»), una línea por destino con su etiqueta, el motivo y «¿Por qué?».
  - **(4) Un solo sello «ejemplo»:** sustituye a las frases repetidas («precios de ejemplo…, la reserva es simulada») en el presupuesto, los días alternativos, el transporte, los trenes, el alojamiento, el total y la hora de llegada. Al pasar el ratón explica que no es real y que la reserva es simulada.
  - **(5) Reserva claramente simulada:** el botón dice «Reservar (simulación)», el recuadro de montar el viaje lleva «Reserva simulada» y el título del transporte pasa a «Elegid cómo ir».
  - **(6) Fuentes discretas:** cada norma lleva una sola línea con un punto de confianza (azul oficial, ámbar web de la empresa, verde lo preguntamos nosotros, discontinuo otra fuente o sin confirmar), la etiqueta y «ver fuente»; nombre y fecha, al pasar el ratón. El tipo de norma ya no se repite en cada tarjeta; solo queda en la tabla de papeleo. Esa tabla mostraba la etiqueta en bruto y ahora sale traducida.
  - **(7) «Sí, pero ojo» explicado:** leyenda de dos líneas bajo el resumen y explicación al pasar el ratón por cualquier etiqueta.
- **Medido:**
  - lista: de 2.212 a 2.002 palabras;
  - transporte: de 22 a 16 etiquetas de fuente;
  - ninguna etiqueta en bruto;
  - sin errores.
  
  Lo que más pesa ya en la lista son las 26 tarjetas que sí salen.

## D-31. Quitar el lag y pulir la estética (17/11/2026)

- **Decisión (lag):**
  - las líneas del mapa se animan 3 s tras cada cambio en vez de para siempre (con la app quieta, de ~48 % a ~3 % de CPU);
  - colores en caché;
  - el deslizador de la pasta redibuja una vez por fotograma;
  - los iconos se buscan con un filtro rápido.
- **Decisión (estética):**
  - en modo oscuro, mapa oscuro teñido con la paleta de la app;
  - botones secundarios sin blanco que deslumbre;
  - cabecera con el lema en texto normal y el distintivo «Demo»;
  - barra de reserva más clara.
- **Detalle y opciones siguientes** en [[Rendimiento y estética 17-11]].

## D-32. Mapa más fluido y limpio, y bóveda lista para el Mac (23/11/2026)

- **Decisión (mapa):**
  - **Selector de mapa y pausa:** salen de la cabecera y pasan al propio mapa. «Mapbox» solo aparece si el equipo guardó su token.
  - **Rótulos** («Vuestros viajes», «Quién va»…) en texto normal, sin mayúsculas monoespaciadas.
  - **Etiquetas que se pisan:** la de menos prioridad se esconde y aparece al pasar el ratón.
  - **Marcadores:** solo el origen, los 8 primeros y el destino elegido son marcadores HTML. El resto son puntos que dibuja el propio mapa, con su nombre al pasar el ratón y que se abren al pulsarlos; funcionan también en el «Mapa simple».
  - **Medido:** al abrir un destino, de 2.358 a 581 ms de CPU; al volver a Europa, de 2.869 a 399 ms; sin tareas largas.
- **Decisión (Mac):**
  - las pruebas pasan a `70 Prototipo/pruebas/` y buscan Chrome en Windows o Mac;
  - `CLAUDE.md` en la raíz con las reglas del proyecto, para que Claude Code las tenga en cualquier ordenador;
  - los temas de Obsidian se suben para que la bóveda se vea igual.

## D-33. Modelo de negocio, financiación, pitch y rediseño (25/11/2026)

- **Modelo de negocio:** se adopta el **modelo validado del equipo**. Está en [[Modelo de negocio v3 - Pase del viajero]]:
  - **Pase del viajero** a 19,99 € (IVA incluido), que paga la familia;
  - **Pack tranquilidad** (comisiones de seguro y eSIM);
  - **reservas por enlace**;
  - centros y ayuntamientos, como capa opcional sin validar.
  
  Lo que se paga es personal de cada viajero, para que no pague uno y lo usen los cuatro.
- **Fallos detectados:**
  - el IVA: nos quedan 16,52 € por Pase;
  - la distribución de seguros está regulada;
  - la afiliación es frágil;
  - los acuerdos con albergues frente a la etiqueta «verificado»;
  - los datos de menores;
  - el texto del modelo llegó cortado.
- **Financiación:** [[GoLiveIt - financiación y recuperación.xlsx]], con 3 escenarios, proyección a 60 meses y sensibilidad.
  - **Base:** se piden 13.000 € y se recupera en agosto de 2030 (44 meses), si compra el Pase el 30 % de los viajeros.
  - **Mejoras posibles:** con el Pase a 24,99 €, 32 meses; con centros y ayuntamientos, 27 meses.
  - **Lo primero que hay que medir con los leads:** qué porcentaje compra el Pase.
- **Pitch:** 15 diapositivas, con la línea visual de la web de Ruta16. Está en tres sitios:
  - artefacto Slides: https://claude.ai/artifact/Po8zG9rVEzfSGxN6gp7e6K;
  - Figma «GoLiveIt · Pitch»: https://www.figma.com/design/ijxJEYF3ii1EBqaMyWzMcw;
  - web en Netlify: `/pitch/`.
  
  La fuente está en `80 Negocio/Pitch/`.
- **Rediseño del Planner** con la estética de Ruta16:
  - fondo lavanda, violeta y lima;
  - Space Grotesk e Inter;
  - cabecera oscura y mapa a juego.
  
  Publicado en Netlify (proyecto `goliveit-ruta16`; ahora mismo solo para el equipo). Las pantallas, en claro y en oscuro, están en el mismo archivo de Figma.

## D-34. Pitch de 12 diapositivas y escenario objetivo (25/11/2026)

- **Pitch:** máximo 12 diapositivas, con la estructura y la estética del pitch del compañero (oscuro, violeta y lima) y los datos actualizados. Está en Slides, en Figma (página más reciente) y en el archivo `80 Negocio/Pitch/GoLiveIt-Pitch.html`. La web de Netlify solo lleva la demo.
- **Escenario objetivo** (modelo mejorado y arranque ligero; todo hipótesis): se piden **2.000 €**, se recupera en **junio de 2027** y el punto muerto llega en **diciembre de 2027**.
- Las cifras validadas (base: 7.000 € y 32 meses) siguen en el Excel y se citan en la diapositiva de números.
- Detalle en [[Modelo de negocio v3 - Pase del viajero]].

## D-35. Mercado nacional, solo particulares y 12.000 € (25/11/2026)

- **Mercado:** toda España (≈ 630.000 jóvenes de 15-17 que viajan al extranjero al año); el objetivo es el 0,6 % en 5 años.
- **Clientes:** solo particulares. Institutos y ayuntamientos quedan fuera por ahora (en el Excel, a 0).
- **Financiación:** 12.000 € para un lanzamiento nacional financiado (campaña, app, base verificada, legal y caja).
  - Escenario objetivo: punto muerto en diciembre de 2027 y recuperación en septiembre de 2028 (21 meses).
- **Pitch** (12 diapositivas) actualizado en Slides, Figma, HTML y PowerPoint.
- **Detalle:** [[Modelo de negocio v3 - Pase del viajero]].

## D-36. El modelo del compañero, como base, en positivo (25/11/2026)

- **Referencia:** el modelo de negocio del equipo tal cual, con el Pase Ruta16 a 19,99 €, el Pack tranquilidad, las reservas por enlace y, más adelante, acuerdos con albergues. El pitch y el prompt de ChatGPT lo cuentan en positivo.
- **Escenario objetivo:** se piden 12.000 €; el punto muerto llega en diciembre de 2027 y la inversión se recupera en diciembre de 2028 (24 meses).

## D-37. Pitch para inversores (25/11/2026)

- **Las 12 diapositivas se rehacen con la estructura de inversión:**
  1. portada con lo que pedimos;
  2. problema;
  3. solución;
  4. ventaja (la base verificada);
  5. mercado (total, alcanzable y objetivo);
  6. competencia (mapa de posicionamiento);
  7. tracción;
  8. modelo;
  9. captación de clientes, con coste por cliente frente a margen;
  10. previsión financiera;
  11. equipo;
  12. inversión, uso de los fondos e hitos.
- **Datos:** encuesta actualizada del compañero (61 respuestas, 48 de jóvenes).
- **Números por cliente:**
  - captación de unos 10 € por Pase el primer año (2.700 € de campaña + 1.200 € de contenido, entre unos 400 Pases);
  - margen de unos 17,70 € por Pase (Pase sin IVA menos pago y avisos, más Pack tranquilidad).
  
  Las dos son estimaciones.
- **Pendiente del equipo:** los nombres de los compañeros en la diapositiva de equipo (ahora pone [Nombre]) y el correo de contacto.

## D-38. Modelo escalable a Europa y pitch con logos (25/11/2026)

- **Alberto:** 38.000 € al año no sostienen a un equipo de 4; el mercado es mucho mayor porque una web escala a toda Europa.
- **Escenario objetivo:**
  - expansión a Portugal, Italia y Francia en 2029 (demanda × 2);
  - más crecimiento;
  - complementos que se contratan con el Pase: eSIM (60 %), seguro (50 %) y otros servicios (30 %, ~5 €);
  - sueldos de los 4 desde 2029 (4.800 €/mes en total);
  - IVA, IRPF, temporadas y mantenimiento de la web.
- **Resultado:**
  - financiación de 12.000 €;
  - punto muerto en diciembre de 2027;
  - recuperación en junio de 2028 (18 meses);
  - 44.737 viajeros y 467.419 € de ingresos en 2031 (el 1,9 % del mercado alcanzable de 2,4 M).
- **Excel:**
  - hoja nueva «Previsión hasta recuperar», en horizontal, con todo desglosado: ventas con IVA, IVA trimestral, ingresos por línea, gastos variables y fijos, beneficio antes de impuestos, IRPF, neto y caja;
  - se retira la hoja vertical «PM + 6».
- **Pitch:**
  - fuera el equipo;
  - diapositiva de complementos;
  - logos de la competencia (EF, Finnair, KLM y Airbnb, sacados del pitch del compañero);
  - mercado total, alcanzable y objetivo europeo.

## D-39. Cálculos corregidos, ventas de un mes y presupuesto de una venta (26/11/2026)

- **Alberto:** los cálculos no estaban bien; quiere una hoja con el desglose de todos los ingresos por ventas de un mes y un presupuesto de ingresos y gastos de una venta.
- **Revisión:** un recálculo independiente (fuera del Excel) daba lo mismo que el Excel, mes a mes y al céntimo. El fallo era de planteamiento: el beneficio de 2031 salía demasiado alto porque los gastos no crecían con el negocio.
  - El marketing seguía en 200 € al mes con 45.000 viajeros.
  - La salida a Europa doblaba la demanda sin costar nada.
  - Los sueldos se quedaban en 1.200 € por socio con 360.000 € de beneficio.
  - Se aplicaba un impuesto plano del 20 %.
- **Correcciones (escenario objetivo):**
  - publicidad que crece con las ventas: 8 % de los ingresos desde 2028 (el año 1 lo cubre la campaña de lanzamiento);
  - salida a Portugal, Italia y Francia: 6.000 € de lanzamiento (con la constitución de la SL) y 1.500 € al mes;
  - sueldos por año: 1.200, 2.000 y 3.000 € al mes por socio en 2029, 2030 y 2031;
  - SL desde 2029: Impuesto de Sociedades del 25 % y gestoría de 120 € al mes;
  - cuota de autónomo después de la tarifa plana: 350 € por socio.
  - Todo va como HIPÓTESIS en Supuestos, salvo los tipos de impuesto (OFICIAL).
- **Resultado:**
  - siguen igual: 12.000 €, punto muerto en diciembre de 2027 y recuperación en junio de 2028 (18 meses), con los mismos ingresos;
  - el beneficio neto pasa a 3.588 / 22.417 / 43.189 / 101.283 / 157.690 € (2027-2031) y la caja de 2031 a 318.943 €;
  - punto muerto de ~123 viajeros al mes;
  - el escenario base ya no recupera en 5 años, porque ahora paga publicidad.
- **Excel:**
  - hoja nueva **«Ventas de un mes»**: se elige el mes. Cada línea de ingreso trae nº de ventas, precio, lo que paga el cliente, IVA y lo que nos queda; después, gastos variables y fijos, resultado, impuesto, neto, IVA del mes y caja. Comprobaciones ✓ contra la proyección.
  - hoja nueva **«Presupuesto de una venta»**: solo el Pase, venta media y venta completa, con ingresos, gastos variables, costes fijos repartidos entre las ventas del año elegido, impuesto y neto. Comprobación ✓ con el beneficio del año.
- **Pitch:** diapositiva de números actualizada en Slides, PowerPoint (también en Descargas) y HTML.

## D-40. Rediseño «Independent Travel Editorial» y nombre oficial Ruta16 (26/11/2026)

- **Alberto:** el nombre oficial es **Ruta16**. Pidió rediseñar la demo con su guion de dirección artística y publicarla en Netlify, buscando él mismo las imágenes y añadiendo detalles sutiles con humor.
- **Proceso:** auditoría de la demo publicada y de la web pública de Corner (sin descompilar ni APIs). Pinterest, Mobbin y Dribbble piden cuenta: no se consultaron. Propuesta con tres variaciones en el lienzo https://claude.ai/artifact/DRW2EzAABrmBBYGfwuxgWe; Alberto aprobó la **A · Cuaderno de ruta**.
- **Implementado en la rama `rediseno-ruta16`** (sin tocar `main`):
  - capa de estilos nueva al final de `planner.src.html` (Warm White, Sky Blue, Ink Blue, Signal Yellow y Vermilion; Space Grotesk, Inter e IBM Plex Mono). Los colores de edad siguen siendo semánticos, con icono y texto;
  - tema claro por defecto, mapa de calles con tierra cálida, agua azul suave y verde discreto, y marcadores con borde de tinta;
  - portada «Vuestro primer gran viaje», sin emojis, con sello «Hecho para 16 y 17 años» y avioncito a tinta;
  - marca Ruta16 en todo lo visible (las claves de guardado no cambian; los nombres de archivo `GoLiveIt-Planner*.html` se mantienen);
  - barra del presupuesto: vuelo azul, dormir amarillo y gastos azul cielo (el verde queda solo para «Sí podéis»).
- **Fotos:** las 22 del prototipo pasan de 330 a 960 px con el **mismo archivo de Commons** (mismo crédito); se añaden Granada (Jebulon, CC0) y Cracovia (Igor123121, CC BY 4.0) en `data/creditos-fotos.json`. Se descartó una foto con caras de desconocidos en primer plano.
- **Guiños** (uno por pantalla; nunca en estados de edad, avisos legales ni condiciones):
  - «500 km ≈ 1 h de vuelo ≈ un disco entero» en la leyenda del mapa;
  - «os sobran 27 € (¿pastéis de nata?)», con un dulce o plato típico por ciudad;
  - «Aquí la letra pequeña va en grande» en el modo padres.
- **Comprobado:** `check.mjs` y `cdp-check.mjs` sin errores (solo el aviso esperado del conector de vuelos apagado), auditoría de 15 pantallas y capturas reales en escritorio y móvil (390 px, sin scroll horizontal).
- **Publicado** en https://goliveit-ruta16.netlify.app (sustituye a la versión anterior de la demo).
- **Pendiente:** fusionar la rama con `main` y republicar el artefacto del Planner, si Alberto lo aprueba.

## D-41. Rediseño completo de la web: logo oficial, mapa tranquilo y secciones (26/11/2026)

- **Alberto:** el mapa se veía saturado; quería otro formato manteniendo el mapa, el logo de Ruta16 y un rediseño completo (no solo de color), con animaciones, aspecto profesional y toda la información trabajada.
- **Logo:** el oficial del MVP del equipo (`Ruta16-MVP.zip` → `img/logo-horizontal.svg` y `favicon.svg`, el mismo del pitch del compañero), sin cambiar formas ni colores; copia en `70 Prototipo/marca/`. Como el logo es violeta (#5B3DF5), el color de acción pasa a ser ese violeta: el guion permite conservar los colores de marca. Se mantienen el blanco cálido, y el amarillo y el bermellón solo en detalles.
- **Maqueta nueva** (mismos id y data-* que usan el código y las pruebas):
  - cabecera fija con logo y navegación por secciones;
  - entrada editorial compacta en vez de la portada a pantalla completa;
  - banda horizontal «Vuestro plan»;
  - explorador con tarjetas horizontales y el mapa como panel enmarcado.
- **Mapa tranquilo:**
  - sin la maraña de rutas: etiquetas «Ciudad · precio» con icono de estado solo para los 6 mejores destinos y el resto como puntos grises pequeños;
  - la ruta aparece al pasar el ratón por una tarjeta o un destino, con un avión que la recorre;
  - leyenda plegable (oculta en el móvil), reencuadre con margen y ajuste al cambiar de tamaño;
  - las etiquetas que chocan se quedan en un punto.
- **Secciones con lo trabajado:**
  - Cómo funciona (4 pasos);
  - El Pase (19,99 € por viajero, IVA incluido; lo que desbloquea; Pack tranquilidad; reservas en la web de cada proveedor; «en esta demo no se cobra nada»);
  - Para familias (proveedores, documentación y autorización por separado, con botón al ejemplo del modo padres);
  - Cómo lo comprobamos (etiquetas de fiabilidad; 58 albergues consultados y 37 que aceptan menores sin adulto, EQUIPO 23/11/2026; 41 normas de la guía legal).
- **Animaciones** (desactivadas si el sistema pide reducir el movimiento o se pulsa pausa):
  - palabras del titular, fotos y sello que entran, y un avión de papel en bucle por la ruta de la entrada;
  - secciones que aparecen al hacer scroll, cifras que cuentan hasta su valor y diálogos que entran suaves.
- **Comprobado:** `check.mjs` y `cdp-check.mjs` sin errores (solo el aviso esperado del conector apagado), capturas en escritorio y móvil (390 px, sin scroll horizontal) y el botón del modo padres abre el ejemplo de Lisboa. Publicado en https://goliveit-ruta16.netlify.app.
- **Pendiente:** fusionar `rediseno-ruta16` con `main` y republicar el artefacto del Planner, si Alberto lo aprueba.

## D-42. Rediseño v3: funcionamiento de buscador de viajes con identidad Ruta16 (26/11/2026)

- **Alberto:** cambio radical fijándose en cómo funcionan Booking, Tripadvisor y Airbnb, sin perder la identidad ni las funciones adaptadas de Corner; estética limpia pero divertida.
- **Qué se toma de esas webs (patrones de uso, no su aspecto):**
  - buscador en una sola píldora: quiénes vais, salida, fecha, días y pasta, con lupa; debajo, «o contadlo a vuestra manera» (texto libre e IA, como antes);
  - categorías con icono que filtran la lista: Playa, Ambiente joven, Museos y arte, Historia, Comer bien, Compras, Sin avión y Novedades, con cuántos destinos hay en cada una (no hay categoría de fiesta: sigue fuera del eje del proyecto);
  - lista en cuadrícula de tarjetas con foto grande, ♥ para guardar y nota en recuadro («87 · Os pega mucho»), precio por persona y si entra en la pasta;
  - lista y mapa uno al lado del otro; en el móvil, botón flotante «Mapa / Lista»;
  - mapa con etiquetas de precio blancas que se oscurecen al pasar el ratón;
  - ficha de destino con título, foto con la nota, cuatro datos clave que llevan a su pestaña (transporte, dormir, planes y presupuesto), pestañas fijas y barra de reserva fija abajo.
- **Lo de Corner que se mantiene:** guardar (el ♥ guarda para comparar, hasta tres), mapa con estados por edad, mundo cerrado verificado, plan compartible y vista de padres.
- **Reglas que no cambian:** la nota es «cuánto os pega» (gustos y pasta), no una reseña; no hay valoraciones inventadas y las opiniones siguen siendo solo las que escribe el usuario. Precios orientativos marcados «ejemplo». Estados siempre con icono y texto. Lógica de edad, fuentes y datos sin tocar.
- **Estética:** fondo blanco, violeta del logo, amarillo y coral en detalles; portada con postales, subrayado amarillo que se dibuja, sello «Hecho para 16 y 17 años», ♥ que late al guardar e iconos que se mueven al pasar el ratón. Respeta «reducir movimiento».
- **Comprobado:** pruebas sin errores (solo el aviso del conector de vuelos apagado), capturas reales en escritorio (1440 px) y móvil (390 px) sin desbordes.
- Rama `rediseno-v3` (sale de `rediseno-ruta16`). Publicado en goliveit-ruta16.netlify.app (Netlify guarda la versión anterior por si hay que volver).

## D-43. Rediseño v4: portada, animaciones y versión final de la web (02/12/2026)

- **Alberto:** le gusta la v3, pero falta una portada, muchas más animaciones y dejarla como versión final, completa, copiando de webs de referencia lo que nos falte; después, subirla a Netlify.
- **Webs de referencia (patrones, no su aspecto ni sus textos):**
  - Polarsteps: portada a pantalla completa con foto y cabecera flotante en forma de píldora;
  - Hostelworld: buscador grande en la portada, pegatinas flotantes y franja de cifras;
  - Wanderlog y Airbnb: carrusel de destinos, preguntas frecuentes y cierre con llamada a la acción.
- **Qué se añade:**
  - **Portada** propia a pantalla completa: fotos de destinos que se van cambiando con zoom lento, «Vuestro primer gran viaje, a Lisboa/Roma/París…» con la ciudad animada, buscador grande (salida, fecha, días y pasta → «¡Vamos!»), pegatinas flotantes, crédito de cada foto y cinta amarilla con destinos.
  - **Dos vistas** con historial del navegador: portada (con todas las secciones) y explorador (lista + mapa). «Atrás» funciona y los enlaces de la cabecera llevan a cada sitio.
  - **Secciones nuevas:** cifras (destinos, normas con fuente y ciudades de salida, calculadas con los datos reales), «Destinos que os pegan» (carrusel calculado con vuestro grupo), «¿Qué os apetece?» (tipos de viaje que abren el explorador ya filtrado), preguntas frecuentes, cierre «¿Listos?» y pie completo con aviso legal, privacidad, cookies, botón para borrar lo guardado y botón para pausar animaciones.
  - **Animaciones:** pantalla de carga, títulos que suben palabra a palabra, línea de ruta que se dibuja en «Cómo funciona», brillo en el Pase, tarjetas que se inclinan con el ratón, tipos de viaje que se rellenan desde el cursor, ondas al pulsar, confeti al guardar un destino, aviso «Buscando viajes…» y tarjetas en cascada, cabecera que se esconde al bajar, barra de progreso, botón de volver arriba con anillo y transición entre vistas.
  - **Versión final:** título y descripción para buscadores, imagen para compartir en redes (`og.png`), página 404 propia, enlace «Saltar al contenido» y aviso si no hay JavaScript. Ficheros de la web en `70 Prototipo/web/`.
- **Reglas que se mantienen:** no hay opiniones ni valoraciones inventadas (las webs de referencia ponen testimonios; aquí no); precios «orientativos» y «ejemplo»; las preguntas frecuentes solo dicen lo que ya estaba en la demo (Pase 19,99 € del modelo del equipo, reservas de un adulto en cada web, nada de asesoría legal); privacidad y cookies describen lo que hace la demo de verdad (almacenamiento local, Google Fonts y OpenFreeMap, sin analítica). Todo lo que se mueve respeta «reducir movimiento» y el botón de pausa.
- **Comprobado:** `check.mjs` y `cdp-check.mjs` sin errores (solo el aviso del conector de vuelos apagado); capturas en escritorio (1440 px), tableta (820 px) y móvil (390 px) sin desbordes y sin errores de JavaScript. El aviso «Buscando viajes…» no sale en las capturas sin ventana (el mapa retrasa el dibujo), aunque el código lo activa bien.
- Rama `rediseno-v4`, fusionada con `main`. Publicado en goliveit-ruta16.netlify.app.

## D-44. Rediseño v5: tipografía, detalles dibujados, «Mi viaje» con reserva, iconos y mascota (02/12/2026)

- **Alberto:** cambiar la tipografía por una más juvenil y seria, con detalles como dibujados; que «Mi viaje» solo salga cuando haya reserva; arreglar iconos que se veían mal; e implementar una mascota interactiva (prompt de ChatGPT «Mascota interactiva y Motion Design»).
- **Tipografía:** Bricolage Grotesque en titulares (con carácter pero sobria), Figtree en el texto, Caveat solo para notas a mano e IBM Plex Mono para etiquetas y datos.
- **Detalles dibujados:** subrayados y círculos de rotulador que se dibujan al aparecer («pegan», «apetece», «lo decimos», «WhatsApp»), subrayado a mano bajo la ciudad de la portada, notas a mano («empezad por aquí», «deslizad, hay más», «con permiso de casa, claro»), chispas, separadores dibujados entre secciones, esquinas desiguales en tarjetas y botones principales con borde de tinta.
- **«Mi viaje»:** solo aparece cuando hay una reserva hecha (simulada: al aprobarla la familia en la demo). Se guarda en el navegador y se borra con «Borrar mi plan guardado».
- **Iconos:** las herramientas del mapa y las flechas del carrusel eran caracteres (⌂, ⏸, ←, →) y ahora son SVG; el avión del billete era un emoji y ahora está dibujado; iconos nuevos de familia y maleta.
- **Mascota (TravelMascot):** la imagen de referencia del prompt no llegó, así que se diseñó un viajero original siguiendo su descripción: monigote de trazo fino, gorra violeta y mochila amarilla.
  - 18 posturas y 7 sorpresas poco frecuentes (7 %).
  - Se apoya en la estructura de la web: separadores, una tarjeta de cifras, el hueco de las preguntas, el cierre, el pie, el borde del mapa y el titular de la ficha.
  - Cambia de sitio y postura en cada carga sin repetir la anterior.
  - Reacciona al pulsarla (10 reacciones y 5 especiales tras varios clics) y al acercarse el ratón; de vez en cuando hace algo por su cuenta.
  - En la ficha cambia de postura según la pestaña. No sale en el modo padres.
  - Nunca tapa textos, botones, formularios ni mapas: si no hay sitio, no aparece.
  - Respeta «reducir movimiento» y la pausa, se puede ocultar desde el pie y no registra nada.
  - Hoja de personaje y de movimiento en `70 Prototipo/mascota/hoja-personaje.html`; documentación en `mascota/LEEME.md`; configuración en `data/mascota.json`.
  - También sale en la pantalla de carga y en la página 404, con el mapa del revés.
- **Comprobado:** `check.mjs` y `cdp-check.mjs` sin errores (solo el aviso del conector de vuelos apagado); escritorio, tableta y móvil sin desbordes; reserva simulada → «Mi viaje» aparece y sigue tras recargar.
- **Sin comprobar:** reacciones al pasar el ratón y animaciones propias vistas a ojo (no se pueden capturar sin ventana).
- Rama `rediseno-v5`, sin fusionar ni publicar: falta que Alberto la vea.

## D-45. Mascota más divertida y funciones de otras apps de viaje (02/12/2026)

- **Alberto:** hacer la mascota más divertida, añadir funciones interesantes de otras apps de viaje investigándolas con las skills disponibles y publicar.
- **Investigación** con la skill de investigación a fondo: tres líneas en paralelo (votar en grupo y listas de equipaje; calendario y avisos de llegada; emergencias y datos del destino) y un informe. Está en `reports/Funciones de apps para el grupo.md`, con sus notas en `research_notes/`.
  - Complementa [[Buscadores y empresas de viaje - ingeniería inversa]], que ya cubría buscadores, Splitwise, Tricount, Polarsteps y Wanderlog.
  - Lo más útil:
    - Ninguna app revisada tiene una lista de equipaje del grupo con «quién lleva qué», ni incluye los papeles de un menor.
    - Las votaciones de Airbnb, Wanderlog o Lambus exigen 18 años.
    - TripIt y Google exportan el viaje al calendario (.ics).
    - Apple tiene «Check In» como aviso ligero de llegada.
    - El 112, los teléfonos consulares y la Tarjeta Sanitaria Europea tienen fuente oficial.
- **Funciones nuevas (todo en el navegador, sin cuentas):**
  - **Votad el destino:** con 2 o 3 destinos guardados se vota pasando el móvil. Si hay empate, gana el que más os pega. El resultado se manda por WhatsApp.
  - **«Mi viaje» con pestañas** (Resumen, Maleta, Cuentas y Durante el viaje) y **cuenta atrás**.
  - **Maleta:** papeles imprescindibles, lista personal según destino y días, y lista del grupo con quién lleva qué (consejo de Ruta16, no norma).
  - **Cuentas del viaje:** quién pagó qué y cómo saldar con los menos pagos posibles. Ruta16 no mueve dinero.
  - **Llegamos bien:** cuatro mensajes de un toque que abren WhatsApp. Sin ubicación en directo; Ruta16 no la pide ni la guarda.
  - **Tarjeta de emergencia** con etiquetas y fuentes: 112 (Comisión Europea; 999 y 112 en Reino Unido según GOV.UK), directorio de embajadas y teléfonos consulares de Exteriores, pérdida de documentos (RD 1154/2024), Tarjeta Sanitaria Europea y Registro de Viajeros. Si un menor puede inscribirse en el Registro queda PENDIENTE.
  - **Añadir al calendario:** archivo .ics con el viaje, avisos una semana y un día antes, y un recordatorio para revisar el papeleo un mes antes.
  - Sección nueva en la portada, «Todo el viaje, en el bolsillo», con «Ver Mi viaje de ejemplo».
- **Mascota más divertida:**
  - Da vueltas, salta, baila, tropieza y se levanta, y se le vuela la gorra.
  - Se puede arrastrar: patalea y vuelve rebotando, mareada.
  - Celebra cuando guardáis un destino o avisáis de que habéis llegado, baila con la reserva y salta al buscar.
  - Secreto: escribir «ruta16» la pone a bailar.
  - De noche es más fácil encontrarla dormida.
  - Sigue sin tapar contenido, respeta la pausa y «reducir movimiento», y no registra nada.
- **Comprobado:** `check.mjs` y `cdp-check.mjs` sin errores (solo el aviso del conector de vuelos apagado). Recorrido con guardar, votar, maleta, cuentas, durante el viaje, arrastrar la mascota y el secreto. Escritorio, tableta y móvil sin desbordes.
- **Sin comprobar a ojo:** la descarga del .ics en el artefacto (puede que el visor la bloquee; en la web de Netlify sí funciona) y las animaciones al pasar el ratón.
- Fusionado con `main` (incluye D-44) y publicado.

## D-46. Fotos en alta calidad y revisión de destinos (02/12/2026)

- **Alberto:** actualizar las imágenes a otras de mayor calidad y revisar si los destinos están bien.
- **Antes:** 29 fotos a 960 px (se veían borrosas en la portada a pantalla completa). Diez destinos no tenían foto: Barcelona, Madrid, Valencia, Málaga, Milán, Venecia, Múnich, Viena, Budapest y Atenas.
- **Ahora:** 39 fotos, una por destino, todas de Wikimedia Commons con autor y licencia libre (CC BY, CC BY-SA o CC0) en cada ficha.
  - Tamaño: 1680 px las de la portada y 1200 px el resto.
  - Formato: WebP, convertidas con Chrome (sin instalar nada). Pesan 7,2 MB en total.
  - Se descargaron de las versiones grandes de los mismos archivos de Commons.
- **Fotos cambiadas:**
  - **Lisboa:** la original solo tenía 1.349 px; ahora es otro tranvía 28 en Alfama, de Ingo Mehling.
  - **Londres y Jerez:** eran panorámicas muy alargadas; ahora son el Tower Bridge y la catedral de Jerez.
  - **Cracovia:** eran unos bloques de pisos; ahora son los soportales de la Lonja de los Paños.
- **Fotos nuevas:** las de los diez destinos que no tenían. Se eligieron entre «Quality images» de Commons y se miraron una a una; una búsqueda de «Barcelona» devolvía fotos de Hong Kong y se descartó.
- **Destinos revisados:**
  - Las 39 fotos se comprobaron a ojo en una hoja de contactos: cada una es de su ciudad.
  - Nombre, país y coordenadas de los 39 destinos son correctos.
- La página pasa de 5,9 MB a 10,3 MB: por debajo del límite del artefacto (16 MB), pero tarda algo más en cargar.
- **Comprobado:** `check.mjs` y `cdp-check.mjs` sin errores (solo el aviso del conector de vuelos apagado); escritorio y móvil sin desbordes.
- Rama `fotos-hd`.

## D-47. Pitch para inversores en HTML con animaciones (02/12/2026)

- **Alberto:** una presentación para inversores acorde a la web y al proyecto, en HTML para poder animarla.
- **Archivos:**
  - para presentar: `80 Negocio/Pitch/Ruta16-Pitch.html` (un solo archivo, se abre en cualquier navegador);
  - artefacto privado: https://claude.ai/artifact/HhN8hwBEGnH1Pk6UjToYfF;
  - fuente y montaje: `80 Negocio/Pitch/fuente/pitch-ruta16.src.html` y `build-pitch-ruta16.mjs`.
  - Netlify sigue llevando solo la demo.
- **Contenido** (14 diapositivas):
  1. Portada con los 12.000 €.
  2. Problema.
  3. Solución.
  4. **Producto nuevo**: la web ya funciona, con capturas reales de la portada, la ficha y la votación; 39 destinos en 14 países, 3.146 ciudades de salida y 41 normas con fuente.
  5. Ventaja.
  6. Mercado.
  7. Competencia.
  8. Validación.
  9. Modelo.
  10. Complementos.
  11. Captación.
  12. Previsión financiera.
  13. Inversión con hitos.
  14. Cierre.
- **Cifras:** las del pitch de D-37 a D-39 y del modelo financiero, sin cambios: escenario objetivo, punto muerto en diciembre de 2027, recuperación en junio de 2028 e ingresos de 467.419 € en 2031. Los ingresos de 2030 (322.980 €) y la curva de caja salen de `GoLiveIt - financiación y recuperación-curva.json`.
- **Diseño:** la identidad de la web: Bricolage Grotesque, Figtree, Caveat e IBM Plex Mono; tinta, violeta, amarillo y coral; trazos de rotulador; y la mascota en una postura distinta en cada diapositiva, dibujada con `mascota.js`.
- **Animaciones:**
  - entrada escalonada de cada bloque y cifras que cuentan;
  - polaroids que caen y subrayados y círculos que se dibujan;
  - anillos del mercado y puntos del mapa de competencia;
  - barras de ingresos y línea de caja;
  - reparto de los fondos, hitos y confeti en el cierre;
  - transición entre diapositivas.
  - Respeta «reducir movimiento».
- **Manejo:** flechas, espacio o clic para avanzar; deslizar en el móvil; N para las notas del orador (el guion de cada diapositiva); F para pantalla completa; #d1…#d14 para enlazar una diapositiva.
- **Pendiente del equipo:** el correo de contacto en la última diapositiva (ahora pone [correo del proyecto]).
