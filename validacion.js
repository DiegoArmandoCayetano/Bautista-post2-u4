"use strict";

function mostrarError(id, mensaje) {
 const campo = document.querySelector(`#${id}`);
 const span = document.querySelector(`#error-${id}`);

 campo.classList.add("invalido");
 campo.classList.remove("valido");

 span.textContent = mensaje;
 span.classList.add("visible");
}

function limpiarError(id) {
 const campo = document.querySelector(`#${id}`);
 const span = document.querySelector(`#error-${id}`);

 campo.classList.remove("invalido");
 campo.classList.add("valido");

 span.textContent = "";
 span.classList.remove("visible");
}

function limpiarTodo() {
 ["nombre", "email", "password", "confirmar", "telefono"]
 .forEach(id => limpiarError(id));
}
