
/*
File: registration.js

Function: Controls the user registration process.
Gets the user's name, student ID, password and semester.
Checks that the required information is entered and
that the password contains at least 8 characters.

It saves the new user's information in localStorage
and redirects the user to the login page.
*/


document.getElementById("registrationForm").addEventListener("submit", function (event) {
  event.preventDefault();


  const name = document.getElementById("name").value.trim();
  const studentID = document.getElementById("studentID").value.trim();
  const password = document.getElementById("password").value.trim();
  const semester = document.getElementById("semester").value;


  if (!name || !studentID || !password) {
    alert("Please complete all fields.");
    return;
  }


  if (password.length < 8) {
    alert("The password must contain at least 8 characters.");
    return;
  }


  const registeredUsers = JSON.parse(localStorage.getItem("registeredUsers")) || {};


  registeredUsers[studentID] = {
    name: name,
    studentID: studentID,
    password: password,
    semester: semester
  };


  localStorage.setItem("registeredUsers", JSON.stringify(registeredUsers));


  localStorage.setItem("userName", name);
  localStorage.setItem("registeredStudentID", studentID);
  localStorage.setItem("registeredPassword", password);


  alert("Account created successfully!");
  window.location.href = "login.html";
});
