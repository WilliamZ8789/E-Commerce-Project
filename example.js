let cart = [];

const cartItemsEl = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const cartCountEl = document.getElementById('cart-count');

// Listen for clicks on any "Add to Cart" button
document.querySelectorAll('.add-btn').forEach(button => {
  button.addEventListener('click', () => {
    const id = button.dataset.id;
    const name = button.dataset.name;
    const price = parseFloat(button.dataset.price);

    addToCart(id, name, price);
  });
});

function addToCart(id, name, price) {
  // Check if item is already in cart
  const existingItem = cart.find(item => item.id === id);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ id, name, price, quantity: 1 });
  }

  renderCart();
}

function renderCart() {
  cartItemsEl.innerHTML = '';
  let total = 0;
  let totalItems = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    totalItems += item.quantity;

    const li = document.createElement('li');
    li.textContent = `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`;
    cartItemsEl.appendChild(li);
  });

  cartTotalEl.textContent = total.toFixed(2);
  cartCountEl.textContent = totalItems;
}

// Clear cart button
document.getElementById('clear-cart').addEventListener('click', () => {
  cart = [];
  renderCart();
});
