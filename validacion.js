"use strict";

// ─── FUNCIONES DE RETROALIMENTACIÓN ─────────────────────────────

// Mostrar error
const mostrarError = (campoId, mensaje) => {
  const campo = document.querySelector(`#${campoId}`);
  const span = document.querySelector(`#error-${campoId}`);

  campo.classList.add("invalido");
  campo.classList.remove("valido");

  span.textContent = mensaje;
  span.classList.add("visible");
};

// Limpiar error
const limpiarError = (campoId) => {
  const campo = document.querySelector(`#${campoId}`);
  const span = document.querySelector(`#error-${campoId}`);

  campo.classList.remove("invalido");
  campo.classList.add("valido");

  span.textContent = "";
  span.classList.remove("visible");
};

// Limpiar todos los campos
const limpiarTodo = () => {
  ["nombre", "email", "password", "confirmar", "telefono"]
    .forEach(id => limpiarError(id));
};

// ─── VALIDACIONES POR CAMPO ─────────────────────────────────────

// Nombre
const validarNombre = () => {
  const campo = document.querySelector("#nombre");

  if (campo.validity.valueMissing) {
    mostrarError("nombre", "El nombre es obligatorio.");
    return false;
  }

  if (campo.validity.tooShort) {
    mostrarError("nombre", `Debe tener al menos ${campo.minLength} caracteres.`);
    return false;
  }

  limpiarError("nombre");
  return true;
};

// Email
const validarEmail = () => {
  const campo = document.querySelector("#email");

  if (campo.validity.valueMissing) {
    mostrarError("email", "El correo es obligatorio.");
    return false;
  }

  if (campo.validity.typeMismatch) {
    mostrarError("email", "Formato de correo inválido.");
    return false;
  }

  limpiarError("email");
  return true;
};

// Password
const validarPassword = () => {
  const campo = document.querySelector("#password");

  if (campo.validity.valueMissing) {
    mostrarError("password", "La contraseña es obligatoria.");
    return false;
  }

  if (campo.validity.tooShort) {
    mostrarError("password", "Debe tener mínimo 8 caracteres.");
    return false;
  }

  // Validación extra con regex
  const regex = /^(?=.*[A-Z])(?=.*\d).+$/;

  if (!regex.test(campo.value)) {
    mostrarError("password", "Debe incluir una mayúscula y un número.");
    return false;
  }

  limpiarError("password");
  return true;
};

// Confirmar contraseña
const validarConfirmar = () => {
  const { value: pass } = document.querySelector("#password");
  const { value: conf } = document.querySelector("#confirmar");

  if (!conf) {
    mostrarError("confirmar", "Debe confirmar la contraseña.");
    return false;
  }

  if (pass !== conf) {
    mostrarError("confirmar", "Las contraseñas no coinciden.");
    return false;
  }

  limpiarError("confirmar");
  return true;
};

// Teléfono
const validarTelefono = () => {
  const campo = document.querySelector("#telefono");

  // opcional
  if (!campo.value.trim()) {
    limpiarError("telefono");
    return true;
  }

  if (campo.validity.patternMismatch) {
    mostrarError("telefono", "Solo números entre 7 y 15 dígitos.");
    return false;
  }

  limpiarError("telefono");
  return true;
};

// ─── VALIDACIÓN EN TIEMPO REAL ──────────────────────────────────

document.querySelector("#nombre")
  .addEventListener("blur", validarNombre);

document.querySelector("#email")
  .addEventListener("blur", validarEmail);

document.querySelector("#password")
  .addEventListener("blur", validarPassword);

document.querySelector("#confirmar")
  .addEventListener("blur", validarConfirmar);

document.querySelector("#telefono")
  .addEventListener("blur", validarTelefono);

// Limpiar error mientras escribe confirmar
document.querySelector("#confirmar")
  .addEventListener("input", () => {
    if (document.querySelector("#confirmar").value) {
      limpiarError("confirmar");
    }
  });

// ─── MANEJO DEL SUBMIT ─────────────────────────────────────────

const form = document.querySelector("#form-registro");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const resultados = [
    validarNombre(),
    validarEmail(),
    validarPassword(),
    validarConfirmar(),
    validarTelefono()
  ];

  const todoValido = resultados.every(r => r === true);

  if (todoValido) {
    const mensajeExito = document.querySelector("#mensaje-exito");

    mensajeExito.classList.remove("oculto");
    mensajeExito.classList.add("visible");

    setTimeout(() => {
      form.reset();
      limpiarTodo();

      mensajeExito.classList.remove("visible");
      mensajeExito.classList.add("oculto");
    }, 2000);

  } else {
    const primerError = form.querySelector(".invalido");
    if (primerError) primerError.focus();
  }
});

// ─── FORTALEZA DE CONTRASEÑA ───────────────────────────────────

// Evaluar nivel
const evaluarFortaleza = (valor) => {
  let puntos = 0;

  if (valor.length >= 8) puntos++;
  if (/[A-Z]/.test(valor)) puntos++;
  if (/[0-9]/.test(valor)) puntos++;
  if (/[^A-Za-z0-9]/.test(valor)) puntos++;

  const niveles = ["", "Débil", "Regular", "Buena", "Fuerte"];
  const colores = ["", "#C62828", "#F57F17", "#1565C0", "#2E7D32"];

  return {
    nivel: niveles[puntos],
    color: colores[puntos],
    puntos
  };
};

// Evento input password
const campoPassword = document.querySelector("#password");

campoPassword.addEventListener("input", () => {
  const { nivel, color, puntos } = evaluarFortaleza(campoPassword.value);

  let indicador = document.querySelector("#fortaleza");

  if (!indicador) {
    indicador = document.createElement("span");
    indicador.id = "fortaleza";
    campoPassword.insertAdjacentElement("afterend", indicador);
  }

  indicador.textContent = puntos > 0
    ? `Contraseña: ${nivel}`
    : "";

  indicador.style.color = color;
});
