// Troque pelo WhatsApp real (DDI + DDD + número, só dígitos)
const WHATSAPP_NUMBER = "5575981366761";

document.getElementById("year").textContent = new Date().getFullYear();

const header = document.getElementById("header");
window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
});

const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

document.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains("open");
    document
      .querySelectorAll(".faq-item")
      .forEach((el) => el.classList.remove("open"));
    item.classList.toggle("open", !isOpen);
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

document.getElementById("formulario").addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const cond = document.getElementById("condominio").value.trim() || "-";
  const tel = document.getElementById("telefone").value.trim();
  const assunto = document.getElementById("assunto").value;
  const msg = document.getElementById("mensagem").value.trim() || "-";

  const texto = [
    `Olá, FCA! Sou ${nome}.`,
    `Condomínio: ${cond}`,
    `Telefone: ${tel}`,
    `Assunto: ${assunto}`,
    `Mensagem: ${msg}`,
  ].join("\n");

  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`,
    "_blank",
    "noopener",
  );
});
