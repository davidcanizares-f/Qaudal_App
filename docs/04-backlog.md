# 04. Backlog (Taller ágil, semana 11)

Backlog del Taller ágil del Equipo 06 (NRC 5447), ya con las correcciones de la autoevaluación INVEST. El agente solo construye historias que estén en esta tabla.

- **Product Owner:** David Cañizares (sprint 1). Rota: Sebastián Orbe (sprint 2), Jean Pierre Rosas (sprint 3), Derek Yépez (sprint 4).
- **Scrum Master:** Sebastián Orbe (sprint 1). Rota: Jean Pierre Rosas (sprint 2), Derek Yépez (sprint 3), David Cañizares (sprint 4).

Los Id son **HU1 a HU12** (H1 a H8 ya son los hallazgos heurísticos del P1). El usuario de las historias es Andrés, la persona de `docs/01-persona.md`. Origen: *Caso* = requisito de que la app funcione (Progreso 3); *H* = hallazgo heurístico; *P2* = datos del Progreso 2 (línea base T1 a T3, Encuesta P#, entrevistas E); *Mejora 1 a 3* = lista de la semana 10. Talla: S = menos de un día de trabajo del equipo, M = 2 o 3 días. La tabla va por prioridad (HU1 es la n.º 1).

| Id | Historia (Como..., quiero..., para...) | Criterio de aceptación (Dado..., cuando..., entonces...) | Origen (dato o hallazgo, con su n) | MoSCoW | Talla | Sprint | Estado |
|---|---|---|---|---|---|---|---|
| HU1 | Como Andrés, quiero revertir un movimiento desde el Historial con un botón en su misma fila para deshacer un error donde ya estoy mirando, sin perder ningún registro. | 1) Dado "Mover a Comida $10.00", cuando toco Revertir (máximo 2 toques), entonces se crea un movimiento inverso, los dos saldos vuelven al valor anterior, la fila queda "Revertido" y veo "Movimiento revertido". 2) Dado un movimiento ya revertido, cuando miro el Historial, entonces veo los dos registros y la fila original sin botón Revertir. | Mejora 1. P2: T3 (1 de 2 sin ayuda), E1 y E3, Encuesta P7 (2,88 de 4) y P8 (6 de 34 no la hallaron). H6. | Debe (n.º 1) | M | 1 | Pendiente |
| HU2 | Como Andrés, que recibe mesada, quiero ver al abrir la app cuánto dinero libre tengo y el estado de cada bucket para saber cuánto puedo gastar sin tocar lo apartado. | 1) Dado $214.50 libres y $370.00 bloqueados, cuando abro la app, entonces Inicio muestra "Disponible para gastar $214.50", Total $584.50 y cada bucket con su monto y su estado (ícono y texto). 2) Dado el enlace público de la app, cuando lo abro desde un celular, entonces carga Inicio sin instalar nada. | Caso: se abre desde un enlace público y en celular. P2: las 3 tareas parten de Inicio. | Debe | M | 1 | Pendiente |
| HU3 | Como Andrés, quiero cerrar la app y encontrar mis buckets y movimientos igual al volver a abrirla para no repartir mi dinero otra vez cada vez que la abro. | Dado que repartí un ingreso y registré un gasto, cuando cierro y reabro la app, entonces veo los mismos saldos y movimientos. | Caso: las tareas se completan con datos que se guardan. | Debe | M | 1 | Pendiente |
| HU4 | Como Andrés, con poco tiempo, quiero registrar un gasto desde Inicio eligiendo bucket y monto para anotarlo en máximo 3 toques. | Dado $78.50 libres en Comida, cuando elijo Comida y $3.50 y toco Guardar gasto (máx. 3 toques), entonces el disponible baja a $211.00, el gasto aparece en el Historial y veo "Gasto guardado: $3.50 en Comida". | P2: T2 y Encuesta P5 (3,24 de 4). | Debe | M | 1 | Pendiente |
| HU5 | Como Andrés, quiero registrar un gasto desde el detalle de un bucket para anotarlo ahí cuando busco primero en esa tarjeta. | Dado el detalle de Comida, cuando registro $3.50 con Comida ya elegida, entonces se descuenta de Comida, aparece en sus Movimientos y en el Historial, y veo "Gasto guardado: $3.50 en Comida". | P2: Encuesta P6, 7 de 34 lo intentaron primero ahí. | Debe | S | 1 | Pendiente |
| HU6 | Como Andrés, que recibe una mesada, quiero ver un reparto propuesto y confirmarlo con un toque para separar el dinero apenas llega. | Dado un ingreso de $300.00 repartido 40/20/10/15/15 %, cuando toco Confirmar reparto, entonces cada bucket suma su parte, Inicio se actualiza y veo "Reparto confirmado: $300.00". | P2: T1 y Encuesta P3 (3,06 de 4). | Debe | M | 1 | Pendiente |
| HU7 | Como Andrés, quiero ajustar cada monto en dólares viendo su porcentaje y cuánto falta o sobra para no confirmar un reparto que no suma 100 %. | Dado un reparto de $315.00 sobre $300.00, cuando reviso el total, entonces veo "Te pasaste $15.00 (5%)" y Confirmar reparto queda deshabilitado hasta que sume 100 %. | Mejora 3. H1 (sev. 3). P2: Encuesta P4 (9 de 34 con problema) y P10 (27 de 34 quieren dólares). | Debe | M | 2 | Pendiente |
| HU8 | Como Andrés, quiero escribir otro valor al gastar o mover dinero para registrar montos como $2.75 que no están entre los rápidos. | Dado la hoja Gasto rápido, cuando elijo "Otro valor" e ingreso 2.75, entonces se guardan $2.75 exactos; si el monto es 0 o supera el saldo libre del bucket, veo un aviso y no se guarda. | H2 (sev. 3) y H5. Pendiente declarado en Funcionamiento de la solución. | Debe | S | 2 | Pendiente |
| HU9 | Como Andrés, quiero mover dinero de un bucket libre a otro para ajustar mi reparto cuando cambian mis gastos. | Dado Transporte con $36.00 libres, cuando muevo $10.00 a Comida, entonces Transporte queda en $26.00, Comida sube $10.00 y el Historial registra "Mover a Comida". | P2: T3 parte de un movimiento de $10. | Debería | M | 1 | Pendiente |
| HU10 | Como Andrés, quiero ver un aviso grande y centrado con botón Deshacer tras repartir, gastar, mover o revertir para saber que la acción quedó hecha y poder arrepentirme. | Dado que muevo $10.00 a Comida, cuando termina la acción, entonces aparece centrado "Moviste $10.00 a Comida" con texto de 18 px, ícono, X y Deshacer; al tocar Deshacer, Transporte vuelve a $36.00. | Mejora 2. P2: Encuesta P12 (10 de 34 con dudas) y entrevistas (3 de 4 usan el aviso como señal). | Debería | S | 2 | Pendiente |
| HU11 | Como Andrés, con pagos fijos, quiero ver mis compromisos automáticos y recordatorios con fecha y monto para no gastar dinero que ya tiene destino. | Dado el compromiso "Arriendo $250.00, 1 nov", cuando abro Compromisos, entonces lo veo en Automáticos con "en 15 días" y esos $250.00 figuran como Bloqueado en Inicio. | Entrevistas del Progreso 1: piden avisos antes de gastar. Pantalla Compromisos. | Podría | M | 3 | Pendiente |
| HU12 | Como Andrés, quiero ver de qué bucket a cuál se movió el dinero en cada fila del Historial para entender qué pasó antes de revertir. | Dado "Mover a Comida $10.00" hecho desde Transporte, cuando abro el Historial, entonces la fila dice "Transporte → Comida" y, si lo revierto, la reversión dice "Reversión de: Mover a Comida". | H7 (sev. 2). Apoya la tarea T3 (revertir). | Debería | S | 3 | Pendiente |

Estados: Pendiente, En curso, Hecha (cumple su criterio y está publicada), No esta vez.

**Quedan fuera de las 12 historias:** vincular la cuenta bancaria (No esta vez: no se puede estimar sin saber qué banco o API se usaría) y el modo oscuro de todas las pantallas (Podría).

**Por qué cada "Debe":** HU1, sin esto no se completa T3, la tarea peor valorada (2,88 de 4). HU2, todas las tareas parten de Inicio. HU3, sin guardado las tareas no terminan con datos que persistan. HU4, sin esto no se completa T2, la tarea diaria (3,24 de 4). HU5, 7 de 34 buscaron el gasto primero en el bucket. HU6, sin esto no se completa T1, la razón de ser de Qaudal. HU7, T1 podría cerrar con un reparto que no suma 100 % (H1, sev. 3; 9 de 34 con problema). HU8, sin esto no se registra un gasto de $2.75 (H2, sev. 3).

**Autoevaluación INVEST (2 historias, hecha por el equipo según indicó el docente):** HU1 cumple los seis criterios con reserva en I (se construye después de HU9); se acotó al botón de cada fila para que sea M. HU3 cumple los seis; se reescribió desde lo que hace Andrés (cerrar y reabrir la app), porque antes era una tarea técnica.

**Dependencias dentro del sprint 1:** HU3 (guardado y libro de movimientos) va primero; HU9 (mover) antes que HU1 (revertir), porque T3 necesita un movimiento que revertir.

## Plan de sprints

| Sprint | Semana | Objetivo en una frase | Historias |
|---|---|---|---|
| 1 | 12 (lun 14 al dom 20 dic; entrega dom 20 dic, 23:59) | Publicar la app con el flujo principal completo (repartir, gastar, mover y revertir), con datos que se guardan y el repositorio documentado. | HU2, HU3, HU4, HU5, HU6, HU9, HU1 (en orden de construcción; 6 M y 1 S). Si no alcanza, HU9 y HU1 pasan al sprint 2 |
| — | 21 dic al 3 ene | Vacaciones: no hay sprint. | — |
| 2 | 13 (lun 4 al dom 10 ene) | Completar las historias Debe que faltan: ajustar el reparto en dólares y escribir otro valor, con el aviso grande y Deshacer. | HU7, HU8, HU10 |
| 3 | 14 (lun 11 al dom 17 ene) | Pulir el estilo de interacción en el Historial y, si alcanza, sumar Compromisos. | HU12, HU11 |
| 4 | 15 (lun 18 al dom 24 ene) | Repetir las tres tareas con personas nuevas, comparar línea base, prototipo y app, y corregir lo que falle. | Correcciones de la prueba (reserva) |

**Quién toma cada historia en el sprint 1:** HU2 y HU6, Sebastián Orbe; HU3 y HU1, David Cañizares; HU4 y HU9, Jean Pierre Rosas; HU5, Derek Yépez (que además arma `docs/` y el README).

**Pruebas con usuarios:** sprint 1, registro de gastos (desde Inicio y desde el bucket) con 3 personas, las 2 de la validación del P2 y 1 más (éxito, tiempo, errores y toques de T2 frente a la línea base y al prototipo). Sprint 4, T1 a T3 con personas nuevas (meta: 5), con éxito, tiempo, errores, toques y SUS.
