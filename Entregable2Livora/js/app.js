/* 
  Entrega 2 - Versión sencilla 
  - Arrays y objetos
  - DOM + Eventos
  - localStorage con JSON.stringify/parse
*/

var STORAGE_KEY = "tareas_entrega2_simple";
var tareas = []; // { id:Number, titulo:String, prioridad:String, completa:Boolean }

// ---------- Storage ----------
function cargarDesdeStorage() {
  var crudo = localStorage.getItem(STORAGE_KEY);
  if (!crudo) return [];
  try {
    var data = JSON.parse(crudo);
    if (data && data.length >= 0) { return data; }
  } catch (e) {}
  return [];
}

function guardarEnStorage(lista) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

// ---------- CRUD ----------
function crearTarea(titulo, prioridad) {
  return {
    id: new Date().getTime(),
    titulo: String(titulo),
    prioridad: String(prioridad || "media"),
    completa: false
  };
}

function agregarTarea(titulo, prioridad) {
  var t = crearTarea(titulo, prioridad);
  tareas.push(t);
  guardarEnStorage(tareas);
  render();
}

function toggleTarea(id) {
  var i;
  for (i = 0; i < tareas.length; i++) {
    if (tareas[i].id === id) {
      tareas[i].completa = !tareas[i].completa;
      break;
    }
  }
  guardarEnStorage(tareas);
  render();
}

function eliminarTarea(id) {
  // reconstruyo el array sin la tarea 
  var nuevas = [];
  var i;
  for (i = 0; i < tareas.length; i++) {
    if (tareas[i].id !== id) {
      nuevas.push(tareas[i]);
    }
  }
  tareas = nuevas;
  guardarEnStorage(tareas);
  render();
}

// ---------- Render ----------
function render() {
  var lista = document.getElementById("lista");
  lista.innerHTML = "";

  var i;
  for (i = 0; i < tareas.length; i++) {
    var t = tareas[i];

    var li = document.createElement("li");
    li.setAttribute("data-id", String(t.id));

    var chk = document.createElement("input");
    chk.type = "checkbox";
    chk.checked = t.completa;
    chk.setAttribute("data-action", "toggle");

    var txt = document.createElement("span");
    if (t.completa) { txt.className = "done"; }
    txt.innerText = " " + t.titulo + " (Prioridad: " + t.prioridad + ") ";

    var btn = document.createElement("button");
    btn.innerText = "Eliminar";
    btn.setAttribute("data-action", "eliminar");

    li.appendChild(chk);
    li.appendChild(txt);
    li.appendChild(btn);
    lista.appendChild(li);
  }

  actualizarResumen();
}

function actualizarResumen() {
  var total = tareas.length;
  var completas = 0;
  var i;
  for (i = 0; i < tareas.length; i++) {
    if (tareas[i].completa) completas++;
  }
  var progreso = total === 0 ? 0 : Math.round((completas * 100) / total);

  document.getElementById("r-total").innerText = total;
  document.getElementById("r-completas").innerText = completas;
  document.getElementById("r-progreso").innerText = progreso + "%";
}

// ---------- UI ----------
function mostrarMensaje(texto) {
  document.getElementById("msg").innerText = texto || "";
}

function onSubmitForm(e) {
  e.preventDefault();

  var input = document.getElementById("titulo");
  var select = document.getElementById("prioridad");

  // Validación básica 
  if (input.value === null || input.value === "") {
    mostrarMensaje("Ingresá un título.");
    input.focus();
    return;
  }

  agregarTarea(input.value, select.value);
  mostrarMensaje("Tarea agregada.");

  input.value = "";
  select.value = "media";
  input.focus();
}

// Delegación simple: busco el li subiendo por parentNode 
function obtenerLiDesdeTarget(target) {
  var nodo = target;
  while (nodo && nodo.tagName !== "LI") {
    nodo = nodo.parentNode;
  }
  return nodo;
}

function onListaClick(e) {
  var accion = e.target.getAttribute("data-action");
  if (!accion) return;

  var li = obtenerLiDesdeTarget(e.target);
  if (!li) return;

  var id = Number(li.getAttribute("data-id"));

  if (accion === "toggle") {
    toggleTarea(id);
  } else if (accion === "eliminar") {
    eliminarTarea(id);
    mostrarMensaje("Tarea eliminada.");
  }
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", function () {
  tareas = cargarDesdeStorage();
  render();

  var form = document.getElementById("form-tarea");
  form.addEventListener("submit", onSubmitForm);

  var lista = document.getElementById("lista");
  lista.addEventListener("click", onListaClick);
});
