
/*
File: books.js

Function: Controls the bookstore shopping cart.
Allows users to add and remove books, view the total price,
search for books by major and choose a payment method.

It also validates payment information, generates a purchase
receipt and saves the shopping cart in localStorage.
*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const buttons = document.querySelectorAll(".btn-buy");
const counter = document.getElementById("cartCounter");
const content = document.getElementById("cartContent");
const totalText = document.getElementById("cartTotal");


function updateCart() {
    localStorage.setItem("cart", JSON.stringify(cart));

    if (counter) counter.textContent = cart.length;
    if (!content || !totalText) return;

    content.innerHTML = "";
    let total = 0;

    cart.forEach((book, i) => {
        content.innerHTML += `
            <p>${book.title} - $${book.price}
            <button onclick="removeBook(${i})">Remove</button></p>
        `;

        total += book.price;
    });

    if (cart.length === 0) {
        content.textContent = "No books added.";
    }

    totalText.textContent = "Total: $" + total.toFixed(2);
}


buttons.forEach(button => {
    button.addEventListener("click", function() {
        let card = button.closest(".book-card");
        let title = card.querySelector("h3").textContent;
        let price = Number(
            card.querySelector(".book-price").textContent.replace("$", "").trim()
        );

        if (cart.some(book => book.title === title)) {
            alert("This book is already in the cart.");
        } else {
            cart.push({title, price});
            updateCart();
            alert("Book added to cart.");
        }
    });
});


function removeBook(i) {
    cart.splice(i, 1);
    updateCart();
}


const clearCart = document.getElementById("btnClearCart");

if (clearCart) {
    clearCart.addEventListener("click", function() {
        cart = [];
        updateCart();
    });
}


const onlinePaymentButton = document.getElementById("btnOnline");

if (onlinePaymentButton) {
    onlinePaymentButton.addEventListener("click", function() {
        if (cart.length === 0) {
            alert("Please add a book first.");
        } else {
            document.getElementById("onlinePayment").style.display = "block";
        }
    });
}


const confirmPayment = document.getElementById("confirmOnline");

if (confirmPayment) {
    confirmPayment.addEventListener("click", function() {
        let name = document.getElementById("cardName").value;
        let number = document.getElementById("cardNumber").value;
        let date = document.getElementById("expirationDate").value;
        let cvv = document.getElementById("cvv").value;

        if (!name || !number || !date || !cvv) {
            alert("Please complete all fields.");
            return;
        }

        let total = cart.reduce((sum, book) => sum + book.price, 0);
        let order = Date.now().toString().slice(-6);
        let purchaseDate = new Date().toLocaleDateString("en-US");

        let bookList = cart.map(book => `
            <p>${book.title} - $${book.price.toFixed(2)}</p>
        `).join("");

        let receipt = document.createElement("section");

        receipt.style.cssText = `
            background: white;
            color: #333;
            padding: 25px;
            margin: 25px auto;
            max-width: 450px;
            border-radius: 12px;
            box-shadow: 0 4px 12px #ccc;
        `;

        receipt.innerHTML = `
            <h2 style="text-align:center;">School Bookstore</h2>
            <h3 style="text-align:center;">Purchase Receipt</h3>
            <hr>
            <p><b>Order:</b> #${order}</p>
            <p><b>Customer:</b> ${name}</p>
            <p><b>Date:</b> ${purchaseDate}</p>
            <p><b>Payment Method:</b> Online</p>
            <hr>
            <h3>Purchased Books</h3>
            ${bookList}
            <hr>
            <h2>Total: $${total.toFixed(2)}</h2>
            <p style="text-align:center;">Thank you for your purchase!</p>
            <button id="closeReceipt">Close Receipt</button>
        `;

        document.querySelector(".catalog-container").appendChild(receipt);

        document.getElementById("closeReceipt").addEventListener("click", function() {
            receipt.remove();
        });

        document.getElementById("onlinePayment").style.display = "none";

        cart = [];
        updateCart();

        alert("Order successfully registered!");
    });
}


updateCart();


const searchMajor = document.getElementById("searchMajor");
const bookCards = document.querySelectorAll(".book-card");

if (searchMajor) {
    searchMajor.addEventListener("input", function() {
        let text = searchMajor.value.toLowerCase();

        bookCards.forEach(function(card) {
            let major = card.getAttribute("data-major").toLowerCase();

            if (major.includes(text)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}
