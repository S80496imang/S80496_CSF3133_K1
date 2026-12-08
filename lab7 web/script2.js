// 1. AUTOMATIC SLIDESHOW
let slideIndex = 0;
showSlides();

function showSlides() {
  const slides = document.getElementsByClassName("slide");
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000); // Change image every 3 seconds
}

// 2. TOP PAGE SCROLL PROGRESS BAR
window.onscroll = function () {
  const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  document.getElementById("scrollProgress").style.width = scrolled + "%";
};

// 3. INTERACTIVE SKILL PROGRESS BARS
document.getElementById("animateSkillsBtn").addEventListener("click", function () {
  const skillBars = document.querySelectorAll(".skill-fill");
  skillBars.forEach(bar => {
    const target = bar.getAttribute("data-target");
    bar.style.width = target;
    bar.textContent = target;
  });
});

// 4. COLLAPSIBLE SECTION
const collapsibles = document.querySelectorAll(".collapsible");
collapsibles.forEach(button => {
  button.addEventListener("click", function () {
    this.classList.toggle("active");
    const content = this.nextElementSibling;
    if (content.style.maxHeight) {
      content.style.maxHeight = null;
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
    }
  });
});

// 5. FORM SUBMISSION FEEDBACK
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("username").value;
  alert("Thank you for signing up, " + name + "!");
  this.reset();
});