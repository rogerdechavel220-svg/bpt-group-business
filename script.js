const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  const whatsappMessage =
    `Bonjour BPT GROUP BUSINESS,\n\nJe m'appelle ${name}.\n` +
    `Service souhaité : ${service}.\n\nMa demande : ${message}`;

  const whatsappUrl = `https://wa.me/2250787937930?text=${encodeURIComponent(whatsappMessage)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
