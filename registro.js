/*
File: registro.js

Function: Controls the user registration process.
Gets the user's name, student ID, password and semester.
Checks that the required information is entered and
that the password contains at least 8 characters.

It saves the new user's information in localStorage
and redirects the user to the login page.
*/

document.getElementById("registroForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const numeroControl = document.getElementById("control").value.trim();
  const contrasena = document.getElementById("password").value.trim();
  const semestre = document.getElementById("semestre").value;

  if (!nombre || !numeroControl || !contrasena) {
    alert("Please complete all fields.");
    return;
  }

  if (contrasena.length < 8) {
    alert("The password must contain at least 8 characters.");
    return;
  }

  const usuarios = JSON.parse(localStorage.getItem("usuariosRegistrados")) || {};

  usuarios[numeroControl] = {
    nombre: nombre,
    control: numeroControl,
    password: contrasena,
    semestre: semestre
  };

  localStorage.setItem("usuariosRegistrados", JSON.stringify(usuarios));

  localStorage.setItem("nombreUsuario", nombre);
  localStorage.setItem("numeroControlRegistrado", numeroControl);
  localStorage.setItem("contrasenaRegistrada", contrasena);

  alert("Account created successfully!");
  window.location.href = "login.html";
});