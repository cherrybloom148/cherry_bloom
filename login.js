/*
Archivo: login.js

Función: Controla el inicio de sesión de los usuarios.
Obtiene el número de control y la contraseña ingresados,
verifica que el usuario esté registrado y que su contraseña
sea correcta.

También guarda los datos de la sesión en localStorage
y redirige al usuario al catálogo de libros correspondiente
según el semestre que tenga registrado.
*/

document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();
  const numeroControl = document.getElementById("control").value.trim();
  const contrasena = document.getElementById("password").value.trim();
  const usuarios = JSON.parse(localStorage.getItem("usuariosRegistrados")) || {};
  const usuarioEncontrado = usuarios[numeroControl];
  if (!usuarioEncontrado) {
    alert("Ese número de control no está registrado.");
    return;
  }
  if (usuarioEncontrado.password !== contrasena) {
    alert("Contraseña incorrecta.");
    return;
  }
  localStorage.setItem("numero de Control", numeroControl);
  localStorage.setItem("contrasena", contrasena);
  const datosSession = {
    nombre: usuarioEncontrado.nombre,
    control: usuarioEncontrado.control,
    password: usuarioEncontrado.password,
    fecha: new Date().toISOString()
  };
  localStorage.setItem("sesionActiva", JSON.stringify(datosSession));
  alert("¡Ingresado correctamente! Bienvenido, " + usuarioEncontrado.nombre);

  if (usuarioEncontrado.semestre === "Primero") {
    window.location.href = "libros1.html";
  } else if (usuarioEncontrado.semestre === "Segundo") {
    window.location.href = "libros2.html";
  } else if (usuarioEncontrado.semestre === "Tercero") {
    window.location.href = "libros3.html";
  } else if (usuarioEncontrado.semestre === "Cuarto") {
    window.location.href = "libros4.html";
  } else {
    window.location.href = "libros.html";
  }
});