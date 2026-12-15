// Penapis kategori servis di halaman services.html
document.addEventListener("DOMContentLoaded", () => {
  const filterButtons = document.querySelectorAll("[data-filter]");
  const serviceItems = document.querySelectorAll("[data-category]");

  if (filterButtons.length > 0 && serviceItems.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selectedCategory = button.getAttribute("data-filter");

        // Kemas kini butang aktif
        filterButtons.forEach((btn) => btn.classList.remove("active", "btn-ft-accent"));
        filterButtons.forEach((btn) => {
          if (!btn.classList.contains("active")) {
            btn.classList.add("btn-outline-primary");
          }
        });

        button.classList.remove("btn-outline-primary");
        button.classList.add("active", "btn-ft-accent");

        // Tapis kad servis berdasarkan kategori
        serviceItems.forEach((item) => {
          const itemCategory = item.getAttribute("data-category");
          if (selectedCategory === "all" || itemCategory === selectedCategory) {
            item.classList.remove("d-none");
          } else {
            item.classList.add("d-none");
          }
        });
      });
    });
  }

  // Pengesahan & mesej maklum balas borang di halaman contact.html
  const contactForm = document.getElementById("inquiryForm");
  const formAlert = document.getElementById("formFeedback");

  if (contactForm && formAlert) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.classList.add("was-validated");
        formAlert.className = "alert alert-danger mt-3";
        formAlert.textContent = "Sila lengkapkan semua ruangan wajib dengan betul.";
        formAlert.classList.remove("d-none");
        return;
      }

      const clientName = document.getElementById("clientName").value.trim();
      const serviceChoice = document.getElementById("serviceSelect").value;

      contactForm.classList.add("was-validated");
      formAlert.className = "alert alert-success mt-3";
      formAlert.textContent = `Terima kasih, ${clientName}! Pertanyaan anda mengenai "${serviceChoice}" telah diterima. Pasukan FutureTech Solutions akan menghubungi anda segera.`;
      formAlert.classList.remove("d-none");

      contactForm.reset();
      contactForm.classList.remove("was-validated");
    });
  }
});