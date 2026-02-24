// Hamburger toggle
function toggleMenu() {
  const nav = document.getElementById("navLinks");
  const toggle = document.getElementById("menu-toggle");

  nav.classList.toggle("active");
  toggle.classList.toggle("active");
}

// Typing animation for motto
const mottoText = "Code it. Fix it. Slay it.";
let index = 0;
const speed = 100;

function typeMotto() {
  const element = document.getElementById("motto");
  if (index < mottoText.length) {
    element.innerHTML += mottoText.charAt(index);
    index++;
    setTimeout(typeMotto, speed);
  }
}

window.addEventListener("load", typeMotto);

// Scroll reveal
window.addEventListener("scroll", function() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach(section => {
    const windowHeight = window.innerHeight;
    const revealTop = section.getBoundingClientRect().top;
    const revealPoint = 100;
    if(revealTop < windowHeight - revealPoint) {
      section.classList.add("active");
    }
  });
});
