# 01. Persona y hallazgos del Progreso 1

## Persona

| Campo | Contenido |
|---|---|
| Nombre y edad | Andrés, 21 años (nombre ficticio; perfil arquetípico de las entrevistas) |
| Ocupación y contexto | Estudiante universitario en Quito, vive con sus padres. Usa el celular casi todo el día; abriría la app en la fila del bus, comprando el almuerzo o antes de dormir, por unos segundos y con una mano |
| Objetivo con la interfaz | Separar el dinero apenas llega, sin esfuerzo, y saber cuánto puede gastar hoy. En sus palabras: "Si el dinero ya está separado, ya sé que no lo puedo tocar." |
| Frustraciones | Mira el saldo del banco, asume que todo es suyo y lo gasta; a mitad de mes le falta para transporte o comida. Excel da pereza, las apps de bancos muestran "números grises sin sentido" y las apps de finanzas piden demasiado. Miedo a que sea difícil de entender o a que un error no se pueda deshacer |
| Dispositivo y habilidades | Celular, con una mano, en sesiones de 5 a 15 segundos. Cómodo con la tecnología, pero con poco conocimiento financiero y sin ganas de aprender un método |
| De dónde sale | 5 entrevistas presenciales del P1 (estudiantes de 18 a 21 años; mesada quincenal, mensual o sueldo semanal). La Encuesta del P2 confirma el perfil: 29 de 34 tienen entre 19 y 24 años y 14 de 34 no llevan ningún control o lo hacen de memoria |

Ingresos: mesada quincenal más ingresos variables por trabajos sueltos.

## Escenario

Es viernes y a Andrés le llega la mesada quincenal de $300. En la fila del bus abre Qaudal, ve en grande cuánto tiene libre y toca "Repartir un ingreso": la app le propone el mismo reparto del mes pasado (40 % arriendo, 20 % ahorro, 10 % transporte, 15 % comida, 15 % gastos), sube un poco el de transporte, baja el de ahorro hasta que vuelve a decir "100% asignado" y confirma. Al mediodía paga un almuerzo de $3.50 y, antes de guardar el celular, lo anota con "Gasto rápido" en tres toques. En la tarde se da cuenta de que movió $10 de Transporte a Comida por error; entra al Historial, toca "Revertir" en esa fila y ve que los dos saldos vuelven a como estaban, sin que se borre nada.

## Hallazgos de la evaluación heurística (Nielsen)

Del Informe del P1 (evaluación del prototipo de Qaudal). Los Id H1 a H8 se usan en el backlog como origen de las historias.

| # | Heurística | Problema observado (pantalla y elemento) | Gravedad (0 a 4) |
|---|---|---|---|
| H1 | 5. Prevención de errores | Repartir ingreso: si la suma de porcentajes deja de ser 100 %, solo existe el estado "100% asignado" y "Confirmar reparto" no tiene otro estado; se podría confirmar un reparto que no cuadra | 3 |
| H2 | 7. Flexibilidad y eficiencia | Mover dinero ($5, $10, $20) y Gasto rápido ($1, $2, $3.50) solo ofrecen montos predefinidos; no se puede registrar, por ejemplo, $2.75 | 3 |
| H3 | 7. Flexibilidad y eficiencia | Inicio: "Gasto rápido", la acción diaria, es un botón pequeño de solo borde, mientras "Repartir un ingreso", que ocurre cada quincena, ocupa todo el ancho | 2 |
| H4 | 2. Mundo real y 4. Consistencia | El mismo concepto tiene varios nombres: "Disponible" (Inicio), "Libre" (tarjetas), "Bloqueado" (buckets) y "apartado" (Compromisos); "Bloqueado" suena a cuenta bloqueada | 2 |
| H5 | 6. Reconocer, no recordar | Gasto rápido pregunta "¿De qué bucket?" sin mostrar cuánto queda en cada uno, mientras Mover dinero sí muestra "$36.00 libre" | 2 |
| H6 | 3. Control y libertad (y 5) | Historial: "Revertir último movimiento" no dice cuál movimiento es, no pide confirmación y solo revierte el último | 2 |
| H7 | 4. Consistencia y 2. Mundo real | Historial: los movimientos entre buckets muestran solo el monto ("Mover a Comida $10.00"), sin origen; "Reversión: vuelve a Ahorro" no aclara desde dónde | 2 |
| H8 | 7. Flexibilidad y eficiencia | Repartir ingreso y Detalle de bucket: el botón Atrás está arriba a la izquierda, lejos del pulgar, en un uso a una mano | 1 |

Prioridad acordada en el P1: H1 y H2 primero (afectan repartir y registrar gastos); H3 a H7 en una pasada de consistencia de vocabulario y de Historial; H8 solo si sobra tiempo. No hubo hallazgos de gravedad 4.

## Patrones de Tidwell que usaron o propusieron

| Patrón | Dónde se aplica | Por qué |
|---|---|---|
| Exploración segura | Historial: revertir crea un movimiento inverso y nada se borra | Andrés teme que un error no se pueda deshacer ("un botón de Ctrl+Z") |
| Gratificación instantánea | Confirmar el reparto y ver al instante las tarjetas de Inicio actualizadas con el aviso "Reparto confirmado" | Quieren un resultado útil en el primer uso |
| Satisficing | Repartir ingreso: llega un reparto propuesto ("Igual que el mes pasado") y el botón principal es "Confirmar reparto" | Los 5 entrevistados quieren repartir sin configurar mucho |
| Decisiones diferidas | Al abrir no se pide configurar nada: la app parte de buckets y un reparto de ejemplo | Miedo a "que me ponga a configurar mil cosas" |
| Construcción incremental | Los botones − / + del reparto ajustan de a poco y el total se actualiza al instante | Ajustar sin tener que calcular |
| Micropausas | Inicio: en una mirada se ve lo libre, lo bloqueado y cada bucket | 4 de 5 la abrirían por 5 a 15 segundos |
| Memoria espacial | Tarjetas y barra inferior (Inicio, Compromisos, Historial) siempre en el mismo lugar y orden | Encontrar las cosas sin buscar |
| Memoria prospectiva | Compromisos: pagos con fecha y "en N días" | Avisar antes de gastar lo que ya tiene destino |
| Repetición simplificada | Gasto rápido desde Inicio en máximo 3 toques; reparto "Igual que el mes pasado" | Lo que se hace a diario debe ser rápido |

Como complemento, tres heurísticas de Nielsen guían todas las pantallas: control y libertad (revertir), visibilidad del estado (cada acción muestra un aviso) y reconocer en vez de recordar (las tarjetas muestran monto y estado a la vista).
