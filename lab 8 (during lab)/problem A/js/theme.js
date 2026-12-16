document.addEventListener("DOMContentLoaded", () => {
  // 1. Keep footer copyright year up to date
  const yearEl = document.getElementById("footerYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Collapse mobile navbar menu after tapping a navigation link
  const navCollapseEl = document.getElementById("resortNavMenu");
  const navLinks = document.querySelectorAll("#resortNavMenu .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapseEl && navCollapseEl.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  // 3. Pre-select room when clicking a card "Book" button or modal CTA
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll(".select-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const room = btn.getAttribute("data-room");
      if (roomSelect && room) {
        roomSelect.value = room;
      }
    });
  });

  const claimOfferBtn = document.getElementById("claimOfferBtn");
  if (claimOfferBtn && roomSelect) {
    claimOfferBtn.addEventListener("click", () => {
      roomSelect.value = "Sea View Deluxe";
    });
  }

  // 4. Bootstrap form validation + confirmation alert
  const form = document.getElementById("enquiryForm");
  const alertBox = document.getElementById("enquiryAlert");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (form.checkValidity()) {
        form.classList.add("was-validated");
        if (alertBox) {
          alertBox.classList.remove("d-none");
          alertBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      } else {
        form.classList.add("was-validated");
        if (alertBox) {
          alertBox.classList.add("d-none");
        }
      }
    });
  }
});