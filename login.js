
/*
File: login.js

Function: Controls the user login process.
Gets the student ID and password entered by the user,
checks whether the user is registered and verifies
that the password is correct.

It also saves the session information in localStorage
and redirects the user to the corresponding book catalog
according to their registered semester.
*/


document.getElementById("loginForm").addEventListener("submit", function(event) {

  event.preventDefault();

  const studentID = document.getElementById("studentID").value.trim();
  const password = document.getElementById("password").value.trim();

  const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers")) || {};

  const foundUser = registeredUsers[studentID];

  if (!foundUser) {
    alert("This student ID is not registered.");
    return;
  }

  if (foundUser.password !== password) {
    alert("Incorrect password.");
    return;
  }

  localStorage.setItem("studentID", studentID);
  localStorage.setItem("password", password);

  const sessionData = {
    name: foundUser.name,
    studentID: foundUser.studentID,
    password: foundUser.password,
    date: new Date().toISOString()
  };

  localStorage.setItem("activeSession", JSON.stringify(sessionData));

  alert("Login successful! Welcome, " + foundUser.name);


  if (foundUser.semester === "First") {
    window.location.href = "libros1.html";

  } else if (foundUser.semester === "Second") {
    window.location.href = "libros2.html";

  } else if (foundUser.semester === "Third") {
    window.location.href = "libros3.html";

  } else if (foundUser.semester === "Fourth") {
    window.location.href = "libros4.html";

  } else {
    window.location.href = "libros.html";
  }

});
