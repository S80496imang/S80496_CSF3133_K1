document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const badgeEl = document.getElementById("cartBadge");
  const listEl = document.getElementById("cartItemsList");
  const totalEl = document.getElementById("cartTotal");
  const clearBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const toast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

  function renderCart() {
    if (badgeEl) {
      badgeEl.textContent = String(cart.length);
    }

    if (!listEl || !totalEl) return;

    if (cart.length === 0) {
      listEl.innerHTML = '<li class="list-group-item text-secondary">Your cart is currently empty.</li>';
      totalEl.textContent = "RM 0.00";
      return;
    }

    listEl.innerHTML = "";
    let total = 0;

    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `<span>${item.name}</span><span>RM ${item.price.toFixed(2)}</span>`;
      listEl.appendChild(li);
    });

    totalEl.textContent = `RM ${total.toFixed(2)}`;
  }

  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name") || "Item";
      const price = Number(btn.getAttribute("data-price")) || 0;
      cart.push({ name, price });
      renderCart();

      if (toast && toastBodyEl) {
        toastBodyEl.textContent = `${name} added to cart (RM ${price.toFixed(2)}).`;
        toast.show();
      }
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      if (!contactForm.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      contactForm.classList.add("was-validated");
    });
  }
});