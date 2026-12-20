# 00. El proyecto

## Nombre de la aplicación

**Qaudal**

## El problema

Cuando a Andrés le llega la mesada, todo queda en un solo saldo en la app del banco y tiene que acordarse de qué parte es para el arriendo, el transporte o la comida. Ese saldo único parece decir "todo esto se puede gastar" (nuestra puerta de Norman): las 5 personas entrevistadas en el P1 se quedaron sin dinero para algo básico porque gastaron lo que ya tenía destino. Qaudal reparte el ingreso en *buckets* (compartimentos con un propósito) apenas llega, y deja corregir un error sin miedo.

**Pregunta de diseño:** ¿cómo lograr que repartir el dinero tome pocos toques, que equivocarse no dé miedo y que cada vez sea más rápido?

## La interfaz original

- **Qué es:** el prototipo de Qaudal del Progreso 1, hecho en Figma (mediana fidelidad, celular de 390 × 844): <https://www.figma.com/design/hQDt62AGPK9VR2fDhfUHTx>. Es la versión sobre la que se midió la línea base del P2 y se hizo la Encuesta (34 respuestas) y las entrevistas (4 con SUS). Nació para reemplazar la forma actual de llevar el dinero: el saldo único de la app del banco, Excel o la memoria.
- **Tareas principales que evaluamos** (las tres de la Ficha de lanzamiento del P2):
  - **T1. Repartir un ingreso:** llegan $300; ajustar un porcentaje del reparto propuesto y confirmar.
  - **T2. Registrar un gasto:** pagaste un almuerzo de $3.50; registrarlo en el bucket Comida desde Inicio.
  - **T3. Revertir un movimiento:** moviste $10 de Transporte a Comida por error; deshacerlo y comprobar en el Historial que quedó revertido.
- **Captura** (Inicio e Historial del P1; en el Historial solo existía "Revertir último movimiento"):

![Interfaz original: Inicio del P1](figma/original.png) ![Interfaz original: Historial del P1](figma/original-historial.png)

## Qué significa "funcionando" en este proyecto

Los cinco puntos del Progreso 3 (no se cambian):

1. Se abre desde una URL pública en el computador del laboratorio y en un celular (si la app es solo de teléfono, en el computador se ve dentro del marco de celular: `docs/DESIGN.md`, Layout).
2. Las tareas de prueba del P2 se completan de principio a fin con datos que se guardan (`localStorage`).
3. Cada cambio respecto a la interfaz original responde a un hallazgo del P1 o a un dato del P2.
4. Tiene un modo o ajustes de accesibilidad cognitiva (lectura fácil, pasos cortos, texto más grande), según W3C COGA.
5. Repositorio con el código y declaración de cómo usaron la IA (`docs/06-ia.md`).

En Qaudal, el punto 2 son T1, T2 y T3 (historias HU6, HU4 y HU5, HU9 y HU1, con el guardado de HU3). El punto 4 se apoya hoy en decisiones de diseño (letra de 16 px o más, una acción principal por pantalla, frases cortas, todo se puede revertir); un ajuste propio de accesibilidad cognitiva todavía no tiene historia en `docs/04-backlog.md`.

## Fuera de alcance

Para que el agente no lo agregue:

- Vincular la cuenta bancaria (No esta vez en el Taller ágil: no se puede estimar sin saber qué banco o API se usaría).
- Inicio de sesión, cuentas de usuario, pagos reales, servidor o base de datos: los datos viven en el navegador (`localStorage`).
- Modo oscuro en todas las pantallas (Podría; en el Figma solo existe en Inicio).
- Agregar pagos en Compromisos y sus avisos (HU11, Podría, sprint 3).
- Pantallas que no están en el Figma: bienvenida, ajustes, reportes o gráficos.
