// Misol uchun fake data. Real loyihada bu localStorage yoki backenddan keladi
let cart = [
  {
    name: "Paratsetamol",
    price: 15000,
    quantity: 2
  },
  {
    name: "Ibuprofen",
    price: 20000,
    quantity: 1
  }
];

function renderCart() {
  const cartItemsContainer = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("total-price");
  cartItemsContainer.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>Narxi: ${item.price} so‘m</p>
        <p>Soni: ${item.quantity}</p>
        <p>Jami: ${itemTotal} so‘m</p>
      </div>
      <button class="remove-btn" onclick="removeItem(${index})">O‘chirish</button>
    `;

    cartItemsContainer.appendChild(div);
  });

  totalPriceEl.textContent = `${total.toLocaleString()} so‘m`;
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

// Sahifa yuklanganda render qilinsin
window.addEventListener("load", renderCart);
