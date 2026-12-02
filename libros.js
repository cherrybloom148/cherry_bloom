/*
File: libros.js

Function: Controls the bookstore shopping cart.
Allows users to add and remove books, view the total price,
search for books by major and choose a payment method.

It also validates payment information, generates a purchase
receipt and saves the shopping cart in localStorage.
*/

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const botones = document.querySelectorAll(".btn-comprar");
const contador = document.getElementById("contadorCarrito");
const contenido = document.getElementById("contenidoCarrito");
const totalTexto = document.getElementById("totalCarrito");

function actualizarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));

    if (contador) contador.textContent = carrito.length;
    if (!contenido || !totalTexto) return;

    contenido.innerHTML = "";
    let total = 0;

    carrito.forEach((libro, i) => {
        contenido.innerHTML += `
            <p>${libro.titulo} - $${libro.precio}
            <button onclick="eliminarLibro(${i})">Remove</button></p>
        `;

        total += libro.precio;
    });

    if (carrito.length === 0) {
        contenido.textContent = "No books added.";
    }

    totalTexto.textContent = "Total: $" + total.toFixed(2);
}

botones.forEach(boton => {
    boton.addEventListener("click", function() {
        let tarjeta = boton.closest(".tarjeta-libro");
        let titulo = tarjeta.querySelector("h3").textContent;
        let precio = Number(tarjeta.querySelector(".precio-libro").textContent.replace("$", ""));

        if (carrito.some(libro => libro.titulo === titulo)) {
            alert("This book is already in the cart.");
        } else {
            carrito.push({titulo, precio});
            actualizarCarrito();
            alert("Book added to cart.");
        }
    });
});

function eliminarLibro(i) {
    carrito.splice(i, 1);
    actualizarCarrito();
}

const vaciar = document.getElementById("btnVaciar");

if (vaciar) {
    vaciar.addEventListener("click", function() {
        carrito = [];
        actualizarCarrito();
    });
}

const btnLinea = document.getElementById("btnLinea");

if (btnLinea) {
    btnLinea.addEventListener("click", function() {
        if (carrito.length === 0) {
            alert("Please add a book first.");
        } else {
            document.getElementById("pagoLinea").style.display = "block";
        }
    });
}

const confirmar = document.getElementById("confirmarLinea");

if (confirmar) {
    confirmar.addEventListener("click", function() {
        let nombre = document.getElementById("nombreTarjeta").value;
        let numero = document.getElementById("numeroTarjeta").value;
        let fecha = document.getElementById("fecha").value;
        let cvv = document.getElementById("cvv").value;

        if (!nombre || !numero || !fecha || !cvv) {
            alert("Please complete all fields.");
            return;
        }

        let total = carrito.reduce((suma, libro) => suma + libro.precio, 0);
        let pedido = Date.now().toString().slice(-6);
        let fechaCompra = new Date().toLocaleDateString("en-US");

        let listaLibros = carrito.map(libro => `
            <p>${libro.titulo} - $${libro.precio.toFixed(2)}</p>
        `).join("");

        let ticket = document.createElement("section");

        ticket.style.cssText = `
            background: white;
            color: #333;
            padding: 25px;
            margin: 25px auto;
            max-width: 450px;
            border-radius: 12px;
            box-shadow: 0 4px 12px #ccc;
        `;

        ticket.innerHTML = `
            <h2 style="text-align:center;">School Bookstore</h2>
            <h3 style="text-align:center;">Purchase Receipt</h3>
            <hr>
            <p><b>Order:</b> #${pedido}</p>
            <p><b>Customer:</b> ${nombre}</p>
            <p><b>Date:</b> ${fechaCompra}</p>
            <p><b>Payment Method:</b> Online</p>
            <hr>
            <h3>Purchased Books</h3>
            ${listaLibros}
            <hr>
            <h2>Total: $${total.toFixed(2)}</h2>
            <p style="text-align:center;">Thank you for your purchase!</p>
            <button id="cerrarTicket">Close Receipt</button>
        `;

        document.querySelector(".contenedor-catalogo").appendChild(ticket);

        document.getElementById("cerrarTicket").addEventListener("click", function() {
            ticket.remove();
        });

        document.getElementById("pagoLinea").style.display = "none";

        carrito = [];
        actualizarCarrito();

        alert("Order successfully registered!");
    });
}

actualizarCarrito();

const buscarEspecialidad = document.getElementById("buscarEspecialidad");
const tarjetas = document.querySelectorAll(".tarjeta-libro");

if (buscarEspecialidad) {
    buscarEspecialidad.addEventListener("input", function() {
        let texto = buscarEspecialidad.value.toLowerCase();

        tarjetas.forEach(function(tarjeta) {
            let especialidad = tarjeta.getAttribute("data-especialidad").toLowerCase();

            if (especialidad.includes(texto)) {
                tarjeta.style.display = "block";
            } else {
                tarjeta.style.display = "none";
            }
        });
    });
}