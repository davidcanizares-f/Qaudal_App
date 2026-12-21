---
version: alpha
name: Qaudal
description: Clara, tranquila y rápida de leer, para un estudiante que la abre unos segundos con una mano y quiere saber cuánto puede gastar hoy sin miedo a equivocarse.
colors:
  primary: "#0b6b73"
  on-primary: "#ffffff"
  primary-soft: "#ddf1f2"
  surface: "#ffffff"
  surface-alt: "#f4f6f8"
  on-surface: "#0f1b2d"
  on-surface-muted: "#4a5a70"
  disabled: "#7a889b"
  disabled-bg: "#dde3ea"
  line: "#dde3ea"
  success: "#0a6b3b"
  success-bg: "#e3f5ea"
  warning: "#8a4b00"
  warning-bg: "#fff1d6"
  error: "#b4232f"
  error-line: "#d9606a"
  focus: "#1565c0"
  bucket-free: "#0e6f6b"
  bucket-blocked-bg: "#ece4d1"
  bucket-blocked-line: "#b09a70"
  bucket-blocked-ink: "#3a3223"
  tint: "rgba(255, 255, 255, 0.2)"
  reverted-bg: "#eff1f4"
  reverted-line: "#c3ccd6"
  reversal-bg: "#e3f3f0"
  reversal-line: "#8cc7bf"
  toast: "#064e55"
  toast-line: "#00c7b3"
  scrim: "rgba(0, 0, 0, 0.5)"
  split-arriendo: "#6155f5"
  split-ahorro: "#0088ff"
  split-transporte: "#00c0e8"
  split-comida: "#00c3d0"
  split-gastos: "#00c8b3"
  frame: "#0f1b2d"
  backdrop: "#e6e9ed"
typography:
  amount:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.1
  title:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.25
  section:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.3
rounded:
  sm: 12px
  md: 14px
  row: 16px
  card: 20px
  toast: 24px
  pill: 99px
  frame: 44px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  screen: 20px
  lg: 24px
  xl: 32px
  touch-target: 44px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.section}"
    rounded: "{rounded.md}"
    height: 52px
  button-secondary:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary}"
    borderColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: 44px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    borderColor: "{colors.line}"
    rounded: "{rounded.row}"
    padding: 16px
  toast:
    backgroundColor: "{colors.toast}"
    textColor: "{colors.on-primary}"
    borderColor: "{colors.toast-line}"
    rounded: "{rounded.toast}"
    width: 264px
  phone-frame:
    backgroundColor: "{colors.backdrop}"
    borderColor: "{colors.frame}"
    rounded: "{rounded.frame}"
    width: 390px
    height: 844px
    border: 12px
---

# DESIGN.md

Sistema visual de la app, en el formato [DESIGN.md](https://github.com/google-labs-code/design.md). El agente lo lee antes de escribir CSS. Los valores del encabezado son los normativos y deben coincidir con `css/tokens.css`. Salen del archivo de Figma del P2 (página "Prototipo Qaudal", modo claro).

## Overview

Qaudal es para Andrés (`docs/01-persona.md`): 21 años, poco conocimiento financiero, la abre entre otras actividades y con una mano. Debe sentirse tranquila y moderna, no como "hoja de cálculo de oficina": lo más importante (cuánto hay libre hoy) en grande arriba, una acción principal por pantalla y una respuesta visible después de cada acción. Armonía de color 60/30/10: fondo gris muy claro y superficies blancas (60), verde azulado de la marca (30) y acentos de estado (10).

## Colors

- `primary` `#0B6B73`: botón principal de cada pantalla ("Repartir un ingreso", "Confirmar reparto", "Mover dinero", "Guardar gasto", "Revertir último movimiento"), logo, chip elegido y pestaña activa. Texto blanco encima: 6,2:1.
- `primary-soft` `#DDF1F2`: fondo de la tarjeta de saldo, del botón secundario "Gasto rápido", del círculo de los íconos de movimientos y de la pestaña activa. Texto `primary` encima: 5,3:1.
- `surface-alt` `#F4F6F8`: fondo de todas las pantallas. `surface` `#FFFFFF`: filas, hojas inferiores y barra inferior. `line` `#DDE3EA`: bordes de 1 px.
- `on-surface` `#0F1B2D`: texto principal y montos (16:1 sobre el fondo). `on-surface-muted` `#4A5A70`: fechas y textos secundarios (6,5:1).
- `bucket-free` `#0E6F6B`: tarjeta de bucket **Libre**, con texto blanco (6,0:1). `bucket-blocked-bg` `#ECE4D1` con borde punteado `#B09A70` y texto `#3A3223` (10:1): tarjeta de bucket **Bloqueado**.
- `success` `#0A6B3B` sobre `success-bg`: ingresos (`+$300.00`), "Libre" y chip "100% asignado". `warning` `#8A4B00` sobre `warning-bg` (6,1:1): "Te pasaste $15.00 (5%)" y "Recordatorio". `error` `#B4232F`: insignia "Revertido".
- `reverted-bg` y `reverted-line`: fila revertida, con texto y monto tachados en `disabled`. `reversal-bg` y `reversal-line`: fila "Reversión", con banda izquierda `primary`.
- `toast` `#064E55` con borde `#00C7B3`: aviso de confirmación, texto blanco (9,4:1). `scrim`: fondo atenuado detrás de las hojas.
- `split-*`: solo para los tramos de la barra del reparto (decorativa; cada fila dice su nombre, porcentaje y monto en texto).
- `disabled` sobre `disabled-bg`: solo para "Confirmar reparto" deshabilitado (los controles deshabilitados están exentos del 4,5:1, pero el chip "Te pasaste" explica por qué).
- Logo e ícono: en las pantallas el logo es la palabra "Qaudal" en `primary`, 22 px Semi Bold (como en el Figma). El logo completo está en `img/logo-qaudal.jpg`; su símbolo, sobre fondo `#0B2A35`, es el ícono de la app (`img/icono-192.png` y `img/icono-512.png`), y ese fondo es también el `background_color` de `manifest.json` (pantalla de carga al instalarla).
- No se usa el `#00C8B3` del Figma como fondo de un botón con texto blanco: da 2,1:1 (ver `docs/05-sprints.md`).

## Typography

Inter (Regular 400, Medium 500, Semi Bold 600 y Bold 700), cargada desde Google Fonts en `index.html`; si no carga, `system-ui` y Arial. Tamaños: montos grandes de saldo 40 px Bold (42 en "Ingreso recibido"); título de pantalla y logo 22 px Semi Bold; títulos de sección ("Tus buckets", "Movimientos", "Reparto propuesto") y texto del botón principal 18 px Semi Bold; montos de filas 18 a 20 px Semi Bold; cuerpo, nombres y chips 16 px. Los textos de 12 a 15 px del Figma (fechas, porcentajes, etiquetas de estado, barra inferior) se suben a **16 px**, el mínimo de `AGENTS.md`.

## Layout

Celular primero (390 px de ancho), una columna.

**Vista:** `celular`. Nuestro Figma es solo de teléfono (marcos de 390 × 844). No se diseña versión de escritorio: en el computador la app se ve dentro de un marco de celular (`phone-frame`). Se activa con `data-vista="celular"` en la etiqueta `<html>` de `index.html`.

Margen horizontal de 20 px. Orden de Inicio de arriba abajo: encabezado (logo y fecha), tarjeta de saldo, botón principal, "Tus buckets" con "Gasto rápido", lista de buckets y barra inferior. La barra inferior va con `position: sticky` abajo y el contenido se desplaza. Las hojas inferiores entran desde abajo sobre la pantalla atenuada.

## Components

- **Botón principal:** fondo `primary`, texto blanco 18 px Semi Bold con ícono a la izquierda, ancho completo, 52 px de alto (Confirmar reparto 60 px), radio 14. Presionado: un poco más oscuro. Deshabilitado: `disabled-bg` con texto `disabled`.
- **Botón secundario (pill):** borde 1,5 px `primary`, fondo `primary-soft`, texto `primary`, 44 px de alto. Ej.: "Gasto rápido", "Revertir" en cada fila.
- **Botón circular:** 44 px, blanco con borde `line` (volver ←, cerrar X); "+" del reparto con fondo `primary-soft`.
- **Tarjeta de resumen:** borde `primary` al 28 %, radio 20, contenido centrado ("Disponible para gastar", "Ingreso recibido", "Saldo del bucket").
- **Tarjeta de bucket:** 66 px de alto, radio 16, ícono en círculo, nombre, etiqueta de estado con ícono ("● Libre" o "🔒 Bloqueado") y monto a la derecha. Libre en `bucket-free`; Bloqueado en `bucket-blocked-bg` con borde punteado.
- **Fila de movimiento:** blanca con borde `line`, radio 16; ícono en círculo `primary-soft`, título, fecha y monto a la derecha; en el Historial, botón "Revertir" bajo el monto. Estados: normal, revertido (tachado con insignia "Revertido", sin botón) y reversión (insignia "Reversión", sin botón).
- **Chip de opción:** pill; normal con borde `line`; elegido con fondo `primary`, texto blanco y ✓.
- **Etiquetas de estado:** pill con ícono y texto: Libre, Bloqueado, Automático, Recordatorio, Revertido, Reversión, "100% asignado" (verde) y "Te pasaste" (ámbar).
- **Hoja inferior:** fondo blanco, esquinas superiores redondeadas, título 22 px y botón X; el resto de la pantalla atenuado con `scrim`.
- **Aviso de confirmación:** tarjeta centrada de 264 px, `toast` con borde de 2 px `toast-line`, radio 24, check de 32 px, mensaje 18 px Semi Bold blanco, X arriba a la derecha y, al mover dinero, "Deshacer". Se anuncia a lectores de pantalla (`role="status"`).

## Do's and Don'ts

- Sí: un solo botón principal por pantalla.
- Sí: objetivos táctiles de 44 px o más y letra de 16 px o más.
- No: comunicar algo solo con color (agregar texto o ícono).
- Sí: cada estado lleva ícono, texto y color (Libre / Bloqueado, Revertido / Reversión, 100% asignado / Te pasaste).
- Sí: dinero con `$`, punto decimal y dos decimales (`$214.50`); gastos con `−` y ingresos con `+`.
- Sí: después de cada acción, un aviso que diga qué pasó y con cuánto dinero.
- No: borrar movimientos. Revertir siempre agrega uno nuevo.
- No: textos de relleno ni datos inventados; los ejemplos son los del Figma.
