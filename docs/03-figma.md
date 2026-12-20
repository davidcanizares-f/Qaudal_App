# 03. Prototipo de Figma

- **Enlace al archivo de Figma** (con permiso de vista): <https://www.figma.com/design/iJYQhvYj5bw3KarxnU1foH/Qaudal---Prototipo-P2?node-id=0-1> (página "Prototipo Qaudal", 18 marcos de 390 × 844, fuente Inter). Prototipo navegable: <https://www.figma.com/proto/iJYQhvYj5bw3KarxnU1foH/Qaudal---Prototipo-HCI--Copia-?node-id=0-1>
- **Flujo principal** (en orden):
  - **T1:** Inicio → Repartir ingreso → (− / + en una fila) → Confirmar reparto → Inicio con el aviso "Reparto confirmado: $300.00"
  - **T2:** Inicio → Gasto rápido (hoja) → Guardar gasto → Inicio con el aviso "Gasto guardado: $3.50 en Comida". Camino alterno (HU5): Inicio → tarjeta Comida → Detalle → Gasto rápido con Comida ya elegida
  - **T3:** Inicio → tarjeta Transporte → Detalle → Mover dinero (hoja) → Mover $10.00 → Historial → Revertir (en la fila "Mover a Comida") → aviso "Movimiento revertido"
- **Barra inferior** (en Inicio, Compromisos e Historial): `Inicio`, `Compromisos`, `Historial`.

Formato en toda la app: dinero `$214.50` (punto decimal, dos decimales), gastos `−$3.50`, ingresos `+$300.00`; fecha de movimientos `17 oct, 11:05`. Los datos de ejemplo de las capturas son los datos iniciales de la app.

## Pantallas

### Pantalla 1: Inicio

![Inicio](figma/01-inicio.png)

- **Para qué sirve:** ver en una mirada cuánto dinero libre hay y el estado de cada bucket. Es el punto de partida de las tres tareas.
- **Textos exactos:** `Qaudal`, fecha `Sáb 17 oct`; tarjeta `Disponible para gastar` `$214.50`; `Libre` `$214.50`, `Bloqueado` `$370.00`, `Total` `$584.50`; botón `Repartir un ingreso`; `Tus buckets`; botón `Gasto rápido`; tarjetas `Arriendo` `$250.00` `Bloqueado`, `Ahorro` `$120.00` `Bloqueado`, `Transporte` `$36.00` `Libre`, `Comida` `$78.50` `Libre`, `Gastos` `$100.00` `Libre`.
- **Qué pasa al tocar cada botón:** "Repartir un ingreso" lleva a Repartir ingreso; "Gasto rápido" abre la hoja Gasto rápido; una tarjeta de bucket abre su Detalle; la barra inferior lleva a Compromisos e Historial. (El ícono de tema lleva a Inicio en modo oscuro: fuera del sprint 1, ver `docs/05-sprints.md`.)

Variante: ![Inicio en modo oscuro](figma/08-inicio-modo-oscuro.png)

### Pantalla 2: Repartir ingreso

![Repartir ingreso](figma/02-repartir-ingreso.png)

- **Para qué sirve:** repartir un ingreso recién llegado entre los buckets con un reparto propuesto (T1).
- **Textos exactos:** título `Repartir ingreso`; tarjeta `Ingreso recibido` `$300.00` `Mesada quincenal, 17 oct`; `Reparto propuesto`; chip `Igual que el mes pasado`; filas (nombre, porcentaje, − monto +): `Arriendo` `40%` `$120.00`, `Ahorro` `20%` `$60.00`, `Transporte` `10%` `$30.00`, `Comida` `15%` `$45.00`, `Gastos` `15%` `$45.00`; chip `100% asignado` y `Total $300.00`; botón `Confirmar reparto`.
- **Qué pasa al tocar cada botón:** − / + cambian el monto de esa fila en pasos de 5 % ($15.00 sobre $300.00) y el porcentaje se recalcula; "Confirmar reparto" suma a cada bucket su parte y vuelve a Inicio con el aviso; volver (←) lleva a Inicio sin guardar.
- **Estado "te pasaste"** (Transporte +5 %):

  ![Repartir: te pasaste](figma/13-repartir-te-pasaste.png)

  Chip ámbar con ícono `Te pasaste $15.00 (5%)`, `Asignado $315.00 de $300.00` y `Confirmar reparto` deshabilitado.
- **Estado corregido** (Ahorro −5 %): vuelve a `100% asignado`, `Total $300.00` y el botón activo.

  ![Repartir: 100 %](figma/14-repartir-100.png)

### Pantalla 3: Detalle de bucket (Transporte)

![Detalle de Transporte](figma/03-detalle-transporte.png)

- **Para qué sirve:** ver el saldo de un bucket, sus movimientos y mover dinero desde él.
- **Textos exactos:** título `Transporte` con estado `Libre`; tarjeta `Saldo del bucket` `$36.00`; mosaicos `Libre` `$36.00` y `Bloqueado` `$0.00`; botón `Mover dinero`; `Movimientos`: `Reparto de ingreso` `17 oct, 10:15` `+$30.00`, `Recarga tarjeta de transporte` `16 oct, 07:50` `−$5.00`, `Bus` `15 oct, 18:05` `−$0.35`.
- **Qué pasa al tocar cada botón:** "Mover dinero" abre la hoja Mover dinero; volver (←) lleva a Inicio.
- **No está en el Figma (HU5):** un botón `Gasto rápido` (el mismo nombre y estilo de botón secundario que en Inicio) debajo de "Mover dinero", que abre la hoja Gasto rápido con este bucket ya elegido. Solo en buckets Libre. Dato: Encuesta P6, 7 de 34 buscaron primero el gasto en la tarjeta del bucket.

### Pantalla 4: Mover dinero (hoja inferior sobre el Detalle)

![Mover dinero](figma/06-mover-dinero.png)

- **Para qué sirve:** pasar dinero de un bucket libre a otro (prepara T3).
- **Textos exactos:** título `Mover dinero` con botón cerrar (X); `De: Transporte, $36.00 libre`; `A qué bucket`: `Comida` (elegido), `Gastos`, `Ahorro`; `Monto` `$10.00`; montos rápidos `$5`, `$10` (elegido), `$20`, `Otro valor`; nota `Podrás revertirlo desde el Historial.`; botón `Mover $10.00` (el texto cambia con el monto elegido).
- **Qué pasa al tocar cada botón:** un chip elige destino o monto; "Mover $10.00" resta del origen, suma al destino, registra "Mover a Comida" en el Historial y vuelve al Detalle con el aviso; X cierra la hoja. ("Otro valor" es HU8, sprint 2.)
- **Después de mover:**

  ![Detalle tras mover](figma/10-detalle-tras-mover.png)

  Saldo `$26.00` y aviso `Moviste $10.00 a Comida` con botón `Deshacer` y X.

### Pantalla 5: Gasto rápido (hoja inferior sobre Inicio)

![Gasto rápido](figma/07-gasto-rapido.png)

- **Para qué sirve:** registrar un gasto en máximo 3 toques (T2).
- **Textos exactos:** título `Gasto rápido` con X; `¿De qué bucket?`: `Transporte`, `Comida` (elegido), `Gastos`; `Monto` `$3.50`; montos rápidos `$1`, `$2`, `$3.50` (elegido), `Otro valor`; botón `Guardar gasto`.
- **Qué pasa al tocar cada botón:** un chip elige bucket o monto (solo buckets Libre); "Guardar gasto" resta del bucket, registra "Gasto en Comida" `−$3.50` en el Historial y en los Movimientos del bucket, y muestra el aviso; X cierra la hoja.
- **Después de guardar:**

  ![Inicio tras gasto](figma/12-inicio-tras-gasto.png)

  `Disponible para gastar` `$211.00`, `Total` `$581.00`, Comida `$75.00` y aviso `Gasto guardado: $3.50 en Comida`.

### Pantalla 6: Historial

![Historial](figma/05-historial.png)

- **Para qué sirve:** ver todos los movimientos, que nunca se borran, y revertir cualquiera (T3).
- **Textos exactos:** título `Historial`; descripción `Nada se borra. Si te equivocas, reviértelo y quedan los dos registros.`; filas con botón `Revertir`: `Mover a Comida` `17 oct, 11:05` `$10.00`, `Reparto de ingreso` `17 oct, 10:15` `+$300.00`, `Gasto en Comida` `17 oct, 09:40` `−$3.50`, `Mover a Gastos` `16 oct, 18:20` `$15.00` (tachado, insignia `Revertido`), `Reversión: vuelve a Ahorro` `16 oct, 18:21` `$15.00` (insignia `Reversión`); botón `Revertir último movimiento`.
- **Qué pasa al tocar cada botón:** "Revertir" en una fila crea el movimiento inverso arriba, deja la fila original tachada con "Revertido" y muestra el aviso `Movimiento revertido`; "Revertir último movimiento" hace lo mismo con el movimiento más reciente que se pueda revertir.
- **Después de revertir:**

  ![Historial tras revertir](figma/11-historial-tras-revertir.png)

  Variantes con el título de la reversión: `Reversión de: Reparto de ingreso` `−$300.00`, `Reversión de: Gasto en Comida` `+$3.50`, `Reversión de: Mover a Gastos` `$15.00`:

  ![Revertido: reparto](figma/16-historial-revertido-reparto.png) ![Revertido: gasto](figma/17-historial-revertido-gasto.png) ![Revertido: mover a Gastos](figma/18-historial-revertido-mover-a-gastos.png)

### Pantalla 7: Compromisos

![Compromisos](figma/04-compromisos.png)

- **Para qué sirve:** ver el dinero apartado para pagos con fecha (la construcción completa es HU11, sprint 3).
- **Textos exactos:** título `Compromisos`; descripción `Dinero apartado para tus pagos. Se descuenta solo o te avisamos antes.`; `Automáticos`: `Arriendo` `1 nov, en 15 días` `$250.00` `Automático`, `Internet` `5 nov, en 19 días` `$22.00` `Automático`; `Recordatorios`: `Copias y materiales` `20 oct, en 3 días` `$12.00` `Recordatorio`, `Tarjeta de crédito` `8 nov, en 22 días` `$45.00` `Recordatorio`; botón `Agregar pago`.
- **Qué pasa al tocar cada botón:** la barra inferior lleva a Inicio e Historial. "Agregar pago" no tiene enlace en el Figma.

### Mensajes de confirmación (avisos)

Tarjeta centrada con ícono de check, mensaje en 18 px y botón X; en Mover dinero también `Deshacer`.

| Acción | Texto exacto | Captura |
|---|---|---|
| Confirmar reparto | `Reparto confirmado: $300.00` | ![Inicio tras repartir](figma/09-inicio-tras-repartir.png) |
| Confirmar reparto ajustado | `Reparto confirmado: $300.00` (libre `$349.50`, bloqueado `$535.00`, total `$884.50`) | ![Inicio tras repartir ajustado](figma/15-inicio-tras-repartir-ajustado.png) |
| Guardar gasto | `Gasto guardado: $3.50 en Comida` | (Pantalla 5) |
| Mover dinero | `Moviste $10.00 a Comida` + `Deshacer` | (Pantalla 4) |
| Revertir | `Movimiento revertido` | (Pantalla 6) |

Mensajes de error: en el Figma solo existe el del reparto, `Te pasaste $15.00 (5%)` con `Asignado $315.00 de $300.00` (Pantalla 2).

## Cambios del P2 respecto a la interfaz original

| Cambio | Dato que lo justifica (con su n) | Pantalla |
|---|---|---|
| Botón "Revertir" en cada movimiento, además de "Revertir último movimiento" | Encuesta P7 (2,88 de 4) y P8 (6 de 34 no encontraron la opción; solo 7 de 34 buscaron en el Historial); entrevistas: 2 de 4 con dificultad (E1, E3); H6. Resultado: T3 de 4 a 2 toques y 2 de 2 sin ayuda | Historial |
| Avisos de confirmación más grandes y centrados, con ícono, X y "Deshacer" | Encuesta P12 (10 de 34 con dudas, 3 no supieron si se guardó); entrevistas: 3 de 4 usan el aviso como señal. Resultado: en T2 las 2 personas leyeron el aviso sin dudar | Inicio, Detalle, Historial |
| Reparto con el monto en dólares como control principal y el porcentaje bajo cada categoría | Encuesta P10 (27 de 34 quieren dólares, solos o con porcentaje); entrevistas: 2 de 4 piensan en dólares y 1 de 4 en porcentaje | Repartir ingreso |
| Botones y cifras más grandes y aviso de total más visible ("100% asignado", "Te pasaste $15.00 (5%)", "Confirmar reparto" deshabilitado) | Encuesta P13 (12 de 34 con botones pequeños o textos difíciles), P4 (solo 9 de 34 vieron la regla del 100 % al instante; 9 de 34 con problema); H1. Resultado: T1 de 6,0 a 4,5 s y de 1 a 0 errores | Repartir ingreso, Inicio |
