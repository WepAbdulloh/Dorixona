document.getElementById("checkout-form").addEventListener("submit", function (e) {
  e.preventDefault(); // Formani jonatishni bloklaymiz

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();

  if (name === "" || phone === "" || address === "") {
    alert("Iltimos, barcha maydonlarni to‘ldiring.");
    return;
  }

  // Buyurtma muvaffaqiyatli qabul qilindi
  document.getElementById("success-msg").style.display = "block";
  this.reset();
});
