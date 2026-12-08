// 1. "Say Hello" button shows a message
document.getElementById("hireButton").addEventListener("click", function () {
  document.getElementById("message").textContent = "Hello! Thanks for visiting my portfolio.";
});

// 2. Contact form: runs only when all fields are valid
document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();   // stop the page from reloading

  const name = document.getElementById("name").value;
  document.getElementById("formResult").textContent =
    "Thank you, " + name + "! The form is filled correctly (demo only, nothing is sent).";

  this.reset();             // clear the form
});
