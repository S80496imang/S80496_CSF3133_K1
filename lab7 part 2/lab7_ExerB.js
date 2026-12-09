/* =========================================
   FORM COMPLETION PROGRESS BAR
   ========================================= */
const trackedFields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("form-progress");
const readyMessage = document.getElementById("ready-message");
const membershipForm = document.getElementById("membership-form");

// Recalculate progress (25% per filled field) whenever inputs change
function updateFormProgress() {
  let filledCount = 0;

  trackedFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  if (percentage === 100) {
    readyMessage.textContent = "Ready to submit!";
  } else {
    readyMessage.textContent = "";
  }
}

// Listen to both typing (input) and dropdown changes (change)
trackedFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

// Handle form submission confirmation
membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Thank you for registering with KampusFit!");
  membershipForm.reset();
  updateFormProgress();
});

