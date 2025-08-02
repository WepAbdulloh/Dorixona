// add-medicine.js

document.getElementById("medicineForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = this.name.value.trim();
  const price = this.price.value;
  const image = this.image.files[0];
  const category = this.category.value.trim();
  const description = this.description.value.trim();

  if (!name || !price || !image || !category || !description) {
    alert("Iltimos, barcha maydonlarni to‘ldiring.");
    return;
  }

  alert(`✅ Dori muvaffaqiyatli qo‘shildi:\n\nNomi: ${name}\nNarxi: ${price} so‘m`);
  this.reset();
});
