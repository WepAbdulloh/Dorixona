document.getElementById("contact-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("c-name").value.trim();
  const email = document.getElementById("c-email").value.trim();
  const message = document.getElementById("c-message").value.trim();

  if (!name || !email || !message) {
    alert("Iltimos, barcha maydonlarni to‘ldiring.");
    return;
  }

  document.getElementById("form-success").style.display = "block";
  this.reset();
});
