// frontend/public/js/payment.js

document.addEventListener("DOMContentLoaded", () => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const orderItems = document.getElementById("orderItems");
  const orderTotal = document.getElementById("orderTotal");

  let total = 0;
  orderItems.innerHTML = "";

  if (cart.length === 0) {
    orderItems.innerHTML = "<p class='text-gray-600 text-center'>Your cart is empty.</p>";
    orderTotal.textContent = "0";
  } else {
    cart.forEach((item) => {
      total += item.price * item.quantity;
      const div = document.createElement("div");
      div.className = "flex justify-between items-center border-b pb-2";
      div.innerHTML = `
        <div>
          <h3 class="font-bold">${item.name}</h3>
          <p class="text-gray-600">${item.destination}</p>
          <p class="text-gray-600">$${item.price} x ${item.quantity}</p>
        </div>
      `;
      orderItems.appendChild(div);
    });
    orderTotal.textContent = total.toFixed(2);
  }

  // Payment form handler
  const form = document.getElementById("paymentForm");
  const message = document.getElementById("paymentMessage");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const cardNumber = document.getElementById("cardNumber").value.trim();
    const expiry = document.getElementById("expiry").value.trim();
    const cvv = document.getElementById("cvv").value.trim();

    // Reset message style
    message.className = "text-center text-lg font-semibold";

    if (!name || !cardNumber || !expiry || !cvv) {
      message.textContent = "❌ Please fill in all fields.";
      message.classList.add("text-red-600");
      return;
    }

    // Basic demo validation
    if (cardNumber.length < 12 || cvv.length < 3) {
      message.textContent = "❌ Invalid card details.";
      message.classList.add("text-red-600");
      return;
    }

    // Simulate payment success
    message.textContent = "✅ Payment successful! Redirecting...";
    message.classList.add("text-green-600");

    // Clear cart
    localStorage.removeItem("cart");

    // Disable form after success
    Array.from(form.elements).forEach(el => el.disabled = true);

    // 👉 Redirect to Thank You page after short delay
    setTimeout(() => {
      window.location.href = "thankyou.html";
    }, 2000);
  });

  // Back to Trips button
  const backBtn = document.getElementById("backToTrips");
  if (backBtn) {
    backBtn.addEventListener("click", () => {
      window.location.href = "trips.html";
    });
  }
});
