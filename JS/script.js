const sections = document.querySelectorAll("section");
const title = document.querySelector("h1");

window.addEventListener("scroll", () => {

  // Parallax (solo si existe)
  if (title) {
    const scrollY = window.scrollY;
    title.style.transform = `translateY(${scrollY * 0.3}px)`;
  }

  // Animación de secciones
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      section.classList.add("show");
    }
  });
1111

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

});