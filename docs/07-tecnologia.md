# 07. Tecnología

Pueden construir con la plantilla (HTML, CSS y JavaScript sin build, publicada en GitHub Pages) o con otra tecnología con la que se sientan más cómodos. Elijan lo que elijan, este archivo lo explica para que otra persona, o un agente de IA, pueda seguir el proyecto.

## Qué usamos y por qué

**La plantilla del curso:** HTML, CSS y JavaScript sin librerías, sin npm y sin paso de build, con los datos en `localStorage` (a través de `js/datos.js`) y publicada en **GitHub Pages**. La única dependencia externa es la fuente **Inter** de Google Fonts, enlazada en `index.html` porque es la tipografía del Figma. Herramienta de IA: **Claude** (Anthropic), con las instrucciones de `AGENTS.md` y los prompts de `prompts/`.

Por qué: el sprint 1 dura una semana y lleva siete historias, así que preferimos no configurar herramientas; la plantilla se abre con doble clic y se publica sola con cada commit a `main`, lo que cumple "se abre desde una URL pública". Ventaja: cualquiera de los cuatro puede abrirla y revisarla sin instalar nada. Limitación: los datos viven en el navegador de cada persona (no se comparten entre el celular y el computador, y se pierden si se borran los datos del sitio), y sin componentes hay que repetir a mano el mismo marcado en varias pantallas.

## Cómo se ejecuta

1. Clonar o descargar el repositorio (`https://github.com/davidcanizares-f/Qaudal_App`).
2. Abrir `index.html` con doble clic en Chrome, Edge o Firefox. También sirve la extensión **Live Server** de VS Code (clic derecho en `index.html` → *Open with Live Server*).
3. Para probar como en el celular: herramientas de desarrollo del navegador (F12) → modo dispositivo, 390 × 844. En el computador, con **Vista: celular**, la app aparece dentro de un marco de celular.

No hay que instalar nada ni ejecutar comandos.

## Cómo se publica

- **Dónde:** GitHub Pages, en <https://davidcanizares-f.github.io/Qaudal_App/>.
- **La primera vez:** en el repositorio, *Settings → Pages → Source: Deploy from a branch → Branch: main, /(root) → Save*. A los 1 o 2 minutos aparece la URL.
- **Para publicar un cambio:** hacer commit en `main` (un commit por historia, con su Id: `HU4: registrar gasto desde Inicio`) y sincronizar. GitHub Pages lo publica solo en 1 o 2 minutos; recargar la página en el celular para verlo.

## Qué tendría que saber otra persona para seguir

- **Pantallas:** cada pantalla del Figma es una `<section data-pantalla="nombre">` en `index.html` (`inicio`, `repartir`, `detalle`, `compromisos`, `historial`) y se navega con enlaces `#/nombre`; el detalle lleva el bucket en la ruta (`#/detalle/comida`). Lo maneja `js/app.js`, donde cada pantalla registra la función que la dibuja (`registrarPantalla`). Las hojas inferiores (Gasto rápido, Mover dinero) y el aviso de confirmación están al final de `index.html` y se muestran sobre la pantalla actual.
- **Qué hace cada archivo de `js/`:** `datos.js` guarda y lee en `localStorage`; `modelo.js` tiene los buckets, los movimientos, los datos de ejemplo y la reversión (HU3); `ui.js` tiene los íconos, el formato de dinero y fechas, las hojas y el aviso; `inicio.js` (HU2), `historial.js` (lista del Historial), `gasto.js` (HU4 y HU5), `detalle.js` (HU5), `reparto.js` (HU6), `mover.js` (HU9) y `revertir.js` (HU1). Cada archivo empieza con un comentario que dice a qué historia responde.
- **Datos:** se guardan en `localStorage` solo a través de `js/datos.js` (`Datos.leer` y `Datos.guardar`). El dinero se guarda en **centavos** (enteros: $3.50 = 350), nunca con decimales, para que las sumas cuadren. Los datos de ejemplo del Figma (`docs/03-figma.md`) son los datos iniciales.
- **Historial que no borra:** cada acción (repartir, gastar, mover) agrega un movimiento; revertir agrega el movimiento inverso y marca el original como revertido. Nada se elimina.
- **Estilos:** colores, tipografía, espaciado y radios salen de `css/tokens.css`, que copia `docs/DESIGN.md`; `css/estilos.css` solo usa esas variables. Si cambia el color principal, también cambia en `manifest.json` y en `<meta name="theme-color">`.
- **Reiniciar los datos de ejemplo** (por ejemplo, entre participantes de una prueba): en el navegador, borrar los datos del sitio (F12 → Application → Storage → Clear site data; en el celular, configuración del navegador → datos del sitio), o escribir `Modelo.reiniciar()` en la consola (F12 → Console) y recargar.
- **Docs que manda el agente:** `AGENTS.md` y los archivos de `docs/`; las historias están en `docs/04-backlog.md` y solo se construyen las que están ahí.

Nunca pongan claves, tokens ni contraseñas en este archivo ni en el repositorio.
