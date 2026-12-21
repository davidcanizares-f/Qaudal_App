/* Navegación entre pantallas.
   Cada pantalla del Figma es una <section data-pantalla="nombre"> en index.html.
   Para ir a una pantalla: un enlace <a href="#/nombre"> o, desde código, irA('nombre').
   Algunas pantallas reciben un dato en la ruta: #/detalle/comida abre el detalle del bucket Comida.
   La primera <section> es la pantalla de inicio. */

// Cada pantalla registra aquí la función que la dibuja con los datos actuales del modelo.
const dibujantes = {};
function registrarPantalla(nombre, dibujar) {
  dibujantes[nombre] = dibujar;
}

function pantallas() {
  return Array.from(document.querySelectorAll('section[data-pantalla]'));
}

// Lee "#/nombre/dato" de la URL. Si la pantalla no existe, vuelve a la primera.
function rutaDeLaUrl() {
  const partes = location.hash.replace(/^#\/?/, '').split('/');
  const existe = pantallas().some(function (s) { return s.dataset.pantalla === partes[0]; });
  return existe ? { nombre: partes[0], dato: partes[1] || null } : { nombre: pantallas()[0].dataset.pantalla, dato: null };
}

// Vuelve a dibujar la pantalla actual (por ejemplo, después de guardar un gasto) sin mover el foco.
function refrescar() {
  const ruta = rutaDeLaUrl();
  if (dibujantes[ruta.nombre]) dibujantes[ruta.nombre](ruta.dato);
}

// Muestra una pantalla y oculta las demás. Lleva el foco al título para lectores de pantalla.
function mostrar(ruta) {
  if (dibujantes[ruta.nombre]) dibujantes[ruta.nombre](ruta.dato);
  let conBarra = false;
  pantallas().forEach(function (s) {
    const activa = s.dataset.pantalla === ruta.nombre;
    s.classList.toggle('activa', activa);
    if (activa) conBarra = s.hasAttribute('data-con-barra');
  });
  // La barra inferior solo va en Inicio, Compromisos e Historial (como en el Figma).
  document.body.classList.toggle('con-barra', conBarra);
  document.querySelectorAll('.barra-inferior a').forEach(function (a) {
    const actual = a.getAttribute('href') === '#/' + ruta.nombre;
    a.classList.toggle('activa', actual);
    if (actual) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  const titulo = document.querySelector('section[data-pantalla="' + ruta.nombre + '"] h2');
  if (titulo) {
    titulo.tabIndex = -1;
    titulo.focus();
  }
  // El que se desplaza es <main> (así la barra inferior queda siempre visible).
  const contenido = document.querySelector('main');
  if (contenido) contenido.scrollTop = 0;
}

function irA(nombre) {
  location.hash = '#/' + nombre;
}

// Vista: celular en el computador: si la ventana es más baja (o angosta) que el marco de 390 × 844,
// se achica el marco entero para que conserve la forma de celular y se vea completo.
function ajustarMarco() {
  const raiz = document.documentElement;
  if (raiz.dataset.vista !== 'celular' || window.innerWidth < 600) {
    raiz.style.removeProperty('--escala-marco');
    return;
  }
  const estilo = getComputedStyle(document.body);
  const alto = document.body.offsetHeight + parseFloat(estilo.marginTop) * 2;
  const ancho = document.body.offsetWidth + parseFloat(estilo.marginTop) * 2;
  const escala = Math.min(1, window.innerHeight / alto, window.innerWidth / ancho);
  raiz.style.setProperty('--escala-marco', escala.toFixed(3));
}
window.addEventListener('resize', ajustarMarco);

window.addEventListener('hashchange', function () { mostrar(rutaDeLaUrl()); });
document.addEventListener('DOMContentLoaded', function () {
  Ui.ponerIconos(document);
  ajustarMarco();
  mostrar(rutaDeLaUrl());
});
