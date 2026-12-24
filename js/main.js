// Pega aquí la URL publicada (con https://)
const PORTFOLIO_URL = "";

if (PORTFOLIO_URL) {
  const a = Object.assign(document.createElement("a"), { href: PORTFOLIO_URL, textContent: PORTFOLIO_URL });
  document.querySelector("[data-portfolio]").replaceChildren(a);
}

document.getElementById("print").addEventListener("click", () => window.print());

const dialog = document.getElementById("arch");
const box = (label, text, y) =>
  `<rect x="10" y="${y}" width="300" height="56" rx="8" fill="#171622" stroke="#8b5cf6"/>
   <text x="160" y="${y + 23}" fill="#c4b5fd" font-size="12">${label}</text>
   <text x="160" y="${y + 42}" fill="#f4f2fa" font-size="14">${text}</text>`;

document.querySelectorAll("[data-arch]").forEach(btn => btn.addEventListener("click", () => {
  const [client, app, data] = btn.dataset.arch.split("|");
  document.getElementById("arch-title").textContent = btn.dataset.title;
  document.getElementById("diagram").innerHTML =
    `<svg viewBox="0 0 320 232" text-anchor="middle" role="img" aria-label="Cliente, aplicación y datos">
      ${box("Cliente", client, 4)}${box("Aplicación / Controlador", app, 88)}${box("Modelo / Base de datos", data, 172)}
      <path d="M160 60v28m-6-8 6 8 6-8M160 144v28m-6-8 6 8 6-8" fill="none" stroke="#a855f7" stroke-width="2"/>
    </svg>`;
  dialog.showModal();
}));

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }));
  document.querySelectorAll("main section").forEach(s => { s.classList.add("reveal"); io.observe(s); });
}
