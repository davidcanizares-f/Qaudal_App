# 05. Sprints

Un bloque por sprint. Lo actualiza el agente al terminar cada historia y lo revisa el equipo al cerrar el sprint ([prompts/04-cerrar-sprint.md](../prompts/04-cerrar-sprint.md)).

## Sprint 1 (semana 12: lun 14 al dom 20 dic)

- **Objetivo:** publicar la app con el flujo principal completo (repartir, gastar, mover y revertir), con datos que se guardan y el repositorio documentado.
- **Historias:** HU2, HU3, HU4, HU5, HU6, HU9, HU1 (en orden de construcción). Plan B del Taller ágil: si no alcanza, HU9 y HU1 pasan al sprint 2.
- **Roles:** Product Owner, David Cañizares; Scrum Master, Sebastián Orbe.

### Qué se hizo

| Historia | Qué se construyó | Quién la revisó | Commit |
|---|---|---|---|
| Docs | `docs/` completo con el P1, el P2 y el backlog del Taller ágil; capturas del Figma en `docs/figma/`; colores y tipografía del Figma en `docs/DESIGN.md` y `css/tokens.css`; nombre, color e ícono de la app en `manifest.json` e `img/` | Derek Yépez (responsable de `docs/`) | `4e7f8b9` y `2d67214` (ícono) |
| HU2 | Inicio (`js/inicio.js`): "Disponible para gastar", barra libre / bloqueado, Libre, Bloqueado y Total, y las 5 tarjetas con monto y estado con ícono y texto. Barra inferior siempre visible (Inicio, Compromisos, Historial), Historial con la lista de movimientos (`js/historial.js`) y Compromisos con los datos del Figma. Vista: celular (marco en el computador), Inter y estilos del Figma en `css/estilos.css`. Probado: Inicio muestra $214.50, $370.00 y $584.50 a 390 px | Sebastián Orbe | `4173964` (subido sin el Id en el mensaje) y `0dce624` (archivos que faltaron) |
| HU3 | Modelo de datos en `js/modelo.js`: buckets y movimientos del Figma como datos iniciales, montos en centavos, guardado en `localStorage` con `js/datos.js` (prefijo `qaudal:`) y reversión que crea el movimiento inverso sin borrar. Probado: tras repartir $300.00 y gastar $3.50, al cerrar y reabrir siguen libre $331.00, bloqueado $550.00 y los 9 movimientos | David Cañizares | `f95230a` |
| HU4 | Hoja Gasto rápido (`js/gasto.js`) con Transporte, Comida y Gastos y los montos $1, $2 y $3.50, con Comida y $3.50 ya elegidos; aviso de confirmación centrado que queda hasta tocar la X (`js/ui.js`). Si el monto supera lo libre, avisa y no guarda. Probado: Gasto rápido → Comida → Guardar gasto (3 toques), el disponible baja de $214.50 a $211.00, aparece "Gasto guardado: $3.50 en Comida" y "Gasto en Comida −$3.50" queda primero en el Historial | Jean Pierre Rosas | `d8d9bed` |
| HU5 | Detalle de bucket (`js/detalle.js`, ruta `#/detalle/comida`): saldo, mosaicos Libre y Bloqueado y sus movimientos; las tarjetas de Inicio abren su detalle. En buckets Libre, botón "Gasto rápido" que abre la hoja con ese bucket ya elegido. Probado: en el detalle de Comida, Gasto rápido → Guardar gasto deja Comida en $75.00, el gasto aparece primero en sus Movimientos y en el Historial, y se ve "Gasto guardado: $3.50 en Comida" | Derek Yépez | `fab9ec2` (subido como "Add files via upload") y `0dce624` (archivos que faltaron) |
| HU6 | Repartir ingreso (`js/reparto.js`, ruta `#/repartir`): "Ingreso recibido $300.00", reparto propuesto 40/20/10/15/15 % con barra de colores y − / + de a 5 % ($15.00), "100% asignado" / "Te pasaste" / "Falta", y Confirmar reparto deshabilitado si no suma 100 %. Botón "Repartir un ingreso" en Inicio. Probado: confirmar el reparto propuesto deja Inicio en libre $334.50, bloqueado $550.00 y total $884.50 con el aviso "Reparto confirmado: $300.00"; con Transporte +5 % y Ahorro −5 % queda en $349.50, $535.00 y $884.50, como en el Figma | Sebastián Orbe | `a2a4a05` (subido con el mensaje de HU5 por error; el contenido es el de HU6) |
| HU9 | Botón "Mover dinero" en el detalle de los buckets Libre y hoja Mover dinero (`js/mover.js`): "De: Transporte, $36.00 libre", destinos Comida, Gastos y Ahorro, montos $5, $10 y $20, nota "Podrás revertirlo desde el Historial." y botón "Mover $10.00". Aviso "Moviste $10.00 a Comida" con Deshacer. Probado: desde Transporte, mover $10.00 a Comida deja Transporte en $26.00 y Comida en $88.50, el Historial registra "Mover a Comida", y Deshacer devuelve Transporte a $36.00 con "Movimiento revertido" | Jean Pierre Rosas | `35901a6` |
| HU1 | Botón "Revertir" en cada fila del Historial que se puede revertir y "Revertir último movimiento" con texto blanco sobre `#0B6B73` (`js/revertir.js`). Revertir crea "Reversión de: …" arriba y deja la original tachada con "Revertido"; ninguna de las dos tiene botón. Si un bucket ya no tiene el dinero, avisa y no revierte. Probado (T3): tras mover $10.00 de Transporte a Comida, Historial → Revertir (2 toques) devuelve Transporte de $26.00 a $36.00 y Comida de $88.50 a $78.50 y muestra "Movimiento revertido" | David Cañizares | `6058259` |

Cada historia se subió con un commit propio. Al subir HU2 y HU5 desde la web, algunos archivos quedaron fuera de sus carpetas; se corrigió en `0dce624` ("HU2 y HU5: subir los archivos que faltaron") y se borraron los archivos sueltos. Cada responsable revisó su historia con la lista de `prompts/03-revisar.md`.

### Prueba con el equipo vecino (ficha de la clase)

Una persona del equipo vecino hizo la tarea T3 (revertir un movimiento: "Moviste $10 de Transporte a Comida por error. Deshaz ese movimiento y comprueba en el Historial que quedó revertido") en la app publicada, sin ayuda del equipo.

- **¿Terminó la tarea?** Sí, sin ayuda.
- **Dónde se trabó:** en ninguna parte; completó la tarea sin dudar ni pedir ayuda.
- **Sugerencia:** cambiar el texto del botón "Gasto rápido" por "Gastar", porque le parece más claro e intuitivo.

### Diferencias con el Figma y decisión

Cada diferencia lleva el dato o la razón que justifica dejarla o corregirla: un dato del P2, un hallazgo del P1, un criterio de aceptación o una regla del curso.

| Diferencia | ¿La dejamos o la corregimos? | Dato o razón |
|---|---|---|
| El detalle de bucket tiene un botón "Gasto rápido" que abre la hoja con ese bucket ya elegido (no existe en el Figma) | La dejamos (es HU5) | Encuesta P6: 7 de 34 buscaron primero el gasto en la tarjeta del bucket |
| Todas las tarjetas de bucket abren su detalle (en el Figma solo Transporte tiene enlace) | La dejamos | HU5 necesita el detalle de Comida; P6 (7 de 34 tocaron la tarjeta de Comida) |
| Botón "Revertir último movimiento": fondo `#0B6B73` con texto blanco en lugar de `#00C8B3` | La corregimos | Texto blanco sobre `#00C8B3` da 2,1:1 y no cumple el 4,5:1 de AGENTS.md; con `#0B6B73` da 6,2:1 |
| Una fila "Revertido" y una fila "Reversión" ya no muestran el botón Revertir (en el Figma, "Mover a Gastos" revertido aún lo tiene) | La corregimos | Criterio 2 de HU1 ("la fila original sin botón Revertir"); H6 |
| El título de la reversión es "Reversión de: [movimiento]" en todos los casos (el Figma mezcla "Reversión: vuelve a Transporte" y "Reversión de: Mover a Gastos") | Usamos "Reversión de:" | Hallazgo H7 (sev. 2) pide decir desde dónde; coincide con el criterio de HU12. Los datos de ejemplo conservan "Reversión: vuelve a Ahorro" tal cual |
| La X del aviso lo cierra y deja a Andrés en la misma pantalla (en el Figma la X lleva a Inicio) | La dejamos | T3 pide "comprobar en el Historial que quedó revertido" (Ficha de lanzamiento); volver a Inicio lo sacaría de ahí |
| El aviso no se cierra solo: queda hasta que se toca X | La dejamos | Encuesta P12: 10 de 34 dudaron si la acción se hizo y la interpretación pide que el aviso dure más |
| Textos de 12 a 14 px del Figma (fechas, etiquetas, barra inferior) suben a 16 px | La dejamos | Regla de AGENTS.md (16 px o más) y Encuesta P13 (6 de 34 textos o números difíciles de leer) |
| La barra inferior queda siempre visible (sticky) y el contenido se desplaza | La dejamos | Encuesta P15: 1 de 19 lo pidió; regla de "Vista: celular" de AGENTS.md |
| Sin barra de estado falsa ("9:41"): el celular ya muestra la suya | La dejamos | El celular real ya muestra su propia hora y batería arriba; repetirla sería información duplicada (Nielsen 8, estética y minimalismo) |
| La fecha de Inicio y de los movimientos nuevos es la del día real; los datos de ejemplo conservan las del Figma (17 oct) | La dejamos | En las entrevistas del P1, lo primero que quieren ver al abrir es cuánto dinero libre tienen **hoy**; una fecha fija (17 oct) diría algo falso. Los ejemplos conservan sus fechas para que T1 a T3 partan igual que en el P2 |
| El interruptor de modo oscuro no aparece | La dejamos fuera en este sprint | Modo oscuro de todas las pantallas es "Podría" y no está en las 12 historias (Taller ágil) |
| Compromisos muestra la pantalla del Figma con sus datos, sin el botón "Agregar pago" | La dejamos hasta HU11 (sprint 3) | "Agregar pago" no tiene enlace en el Figma y la lista de cotejo pide que todo botón lleve a alguna parte |
| Los − / + del reparto funcionan en pasos de 5 % ($15.00) con "100% asignado" y "Te pasaste $15.00 (5%)", como en el Figma; y si la suma baja de 100 % aparece "Falta $15.00 (5%)" con "Asignado $285.00 de $300.00" (el Figma no tiene este estado) | La dejamos | T1 pide ajustar un porcentaje antes de confirmar; H1 (sev. 3) pide "Falta X%" o "Te pasaste X%", y en la Encuesta P4, 9 de 34 tuvieron problema con la regla del 100 %. Escribir el monto en dólares queda para HU7 (sprint 2) |
| El chip "Igual que el mes pasado" vuelve al reparto 40/20/10/15/15 % (en el Figma es solo una etiqueta) | La dejamos | Repetición simplificada (Tidwell, `docs/01-persona.md`): volver al reparto propuesto en un toque después de ajustar, como pide T1; el texto del chip es el del Figma |
| El ingreso a repartir es siempre el de ejemplo ($300.00, "Mesada quincenal, 17 oct") | La dejamos | No hay conexión con el banco (fuera de alcance, `docs/00-proyecto.md`); es el mismo ingreso de la tarea T1 |
| "Otro valor" no aparece todavía en Gasto rápido ni en Mover dinero | Lo ocultamos hasta HU8 (sprint 2) | H2 (sev. 3). Mostrarlo sin que funcione rompería "todo botón lleva a alguna parte" (`prompts/03-revisar.md`); mientras tanto se usan los montos rápidos del Figma |
| "Bloqueado" (Inicio) y "apartado" (Compromisos) se mantienen como en el Figma | La dejamos en este sprint | Los criterios de aceptación de HU2 y HU11 usan "Bloqueado" y la Encuesta P9 (3,24 de 4) muestra que el estado de los buckets se entiende; H4 (sev. 2) se revisa con HU11 en el sprint 3 |
| El Historial muestra todos los movimientos de ejemplo del Figma, también "Bus" y "Recarga tarjeta de transporte" (que el Figma solo pone en el detalle de Transporte), ordenados por fecha | La dejamos | Regla del Historial del Figma ("Nada se borra") y Exploración segura (Tidwell): para revertir con confianza hay que ver todos los movimientos, como dijo E4 ("en historial ya se ven todos los movimientos") |
| Si el monto supera lo libre del bucket, la hoja muestra "Comida solo tiene $X libres. Elige un monto menor u otro bucket." y no guarda (el Figma no tiene este mensaje) | La dejamos | H5 (sev. 2): se podía registrar un gasto sobre un bucket sin saldo; regla de AGENTS.md (mensajes de error que dicen cómo corregir) |
| El detalle de un bucket lista todos sus movimientos con lo que sumaron o restaron a ese bucket (en Transporte aparece también "Mover a Comida −$10.00", que el Figma no muestra) | La dejamos | El saldo y los movimientos del detalle tienen que cuadrar con el Historial (Nielsen 4, consistencia); T3 se comprueba mirando los saldos de los dos buckets |
| El detalle de un bucket Bloqueado (Arriendo, Ahorro) no tiene Gasto rápido ni Mover dinero | La dejamos | HU9 dice "de un bucket libre a otro" y en Gasto rápido solo hay buckets Libre (Figma) |
| "Deshacer" del aviso de Mover dinero crea la reversión en el Historial ("Reversión de: Mover a Comida") en lugar de borrar el movimiento (en el Figma solo vuelve al detalle) | La dejamos | Regla "Nada se borra" del Historial y Exploración segura (Tidwell); HU10 (sprint 2) lleva Deshacer a los demás avisos |
| En el computador, el marco de celular conserva siempre la proporción 390 × 844 y se achica entero si la ventana es baja (la plantilla le recortaba la altura y se veía casi cuadrado en una laptop) | La corregimos | Punto 1 de "funcionando" (`docs/00-proyecto.md`): se abre en el computador del laboratorio y debe verse con la forma del celular del Figma (390 × 844); lo notó el equipo al revisar la app en una laptop |
| El botón volver sigue arriba a la izquierda | La dejamos | H8 es cosmético (sev. 1): solo si sobra tiempo |
| Ícono de la app (`img/icono-192.png` y `img/icono-512.png`): el símbolo del logo de Qaudal sobre fondo `#0B2A35`; el Figma no tiene ícono | Lo agregamos | La plantilla pide reemplazar los íconos de ejemplo por el de la app para instalarla en el celular (README, "Instalarla en el celular"); el equipo aportó su logo. En la app el logo sigue siendo la palabra "Qaudal" en texto, como en el Figma |

### Fidelidad al cerrar el sprint

- **Cómo se ve** (baja, media o alta): media-alta. Las pantallas, los textos, los colores y la tipografía son los de las capturas de `docs/figma/`, pero faltan algunos efectos visuales del Figma: las partículas decorativas alrededor del aviso de confirmación y el relieve tipo *liquid glass* del botón para regresar. Las demás diferencias están en la tabla de arriba, cada una con su dato.
- **Qué hace** (baja, media o alta): alta. T1, T2 y T3 se completan de principio a fin con datos que se guardan; lo que aún no hace (escribir otro valor y ajustar en dólares) está planificado para el sprint 2.

### Al cerrar: qué sigue y qué nos frena

**Historias hechas:** las 7 del sprint (HU3, HU2, HU4, HU5, HU6, HU9 y HU1), cada una probada contra su criterio de aceptación a 390 px. No fue necesario el plan B: ninguna pasa al sprint 2. Revisión automática al cerrar (la hizo la IA, no es una prueba con usuarios): T1, T2 y T3 se completan de principio a fin con la app servida como en GitHub Pages, los datos siguen iguales al recargar, ningún texto visible mide menos de 16 px y ningún botón o enlace mide menos de 44 × 44 px.

**Objetivo propuesto para el sprint 2 (4 al 10 ene):** completar las historias Debe que faltan, ajustar el reparto escribiendo dólares y registrar cualquier monto con "Otro valor", con avisos que se puedan deshacer: HU7, HU8 y HU10.

**Prueba que pasa al sprint 2:** el Taller ágil planificaba para este sprint registrar un gasto de $3.50 en Comida (desde Inicio y desde el detalle del bucket) con 3 personas, las 2 de la validación del P2 y 1 nueva, midiendo éxito, tiempo, errores y toques frente a la línea base (5,5 s; 0 errores; 3 toques) y al prototipo (4,0 s; 0 errores; 3 toques). El equipo la movió al sprint 2 porque el sprint 1 se usó completo para construir y publicar las 7 historias; en este sprint se hizo la prueba con el equipo vecino. También queda actualizado en `docs/04-backlog.md`.

**Sugerencia del equipo vecino:** cambiar "Gasto rápido" por "Gastar". Por ahora se mantiene el texto del Figma, porque es una sola persona y en la Encuesta P5 registrar un gasto tuvo una de las dos valoraciones más altas (3,24 de 4) y 19 de 34 lo encontraron primero por "Gasto rápido". Se vuelve a preguntar en la prueba del sprint 4 antes de decidir.

**Qué nos frena:**
- Ninguna historia cubre todavía el punto 4 de "funcionando" (un modo o ajuste de accesibilidad cognitiva, W3C COGA). Hay que decidir si se agrega una historia en el sprint 2.
- Los datos viven en el navegador de cada persona: para repetir una prueba desde cero hay que borrar los datos del sitio (`docs/07-tecnologia.md`).

<!-- Copien el bloque "Sprint 1" para los sprints 2, 3 y 4. -->
