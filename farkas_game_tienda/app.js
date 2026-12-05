// IMPORTANTE: reemplazá el número por tu WhatsApp con código de país, solo números.
// Argentina: 549 + código de área + número. No uses +, espacios ni guiones.
const WHATSAPP_NUMBER = "549XXXXXXXXXX";

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
function configureWhatsApp() {
  const general = whatsappLink("Hola Farkas Game, quiero consultar por juegos disponibles.");
  ["headerWhatsApp","heroWhatsApp","offersWhatsApp","bottomWhatsApp"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = general;
  });
}
function renderProducts() {
  const platform = document.querySelector(".filter.active")?.dataset.filter || "Todos";
  const term = (document.getElementById("search").value || "").toLowerCase().trim();
  const filtered = PRODUCTS.filter(p =>
    (platform === "Todos" || p.platform === platform) &&
    p.name.toLowerCase().includes(term)
  );
  const container = document.getElementById("products");
  if (!filtered.length) {
    container.innerHTML = '<p class="empty">No encontramos juegos con esa búsqueda.</p>';
    return;
  }
  container.innerHTML = filtered.map(p => {
    const title = p.name.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const cover = p.image
      ? `<div class="cover" style="background-image:linear-gradient(#0005,#0009),url('${p.image}');background-size:cover;background-position:center"></div>`
      : `<div class="cover">${title}<small>FARKAS GAME</small></div>`;
    const message = `Hola Farkas Game, quiero consultar por ${p.name} para ${p.platform}.`;
    return `<article class="card">${cover}<div class="card-body"><span class="platform">${p.platform}</span><h3>${title}</h3><p class="price">${p.price}</p><a class="button primary" href="${whatsappLink(message)}" target="_blank" rel="noopener">Consultar / Comprar ↗</a></div></article>`;
  }).join("");
}
document.addEventListener("DOMContentLoaded", () => {
  configureWhatsApp();
  renderProducts();
  document.getElementById("search").addEventListener("input", renderProducts);
  document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts();
  }));
  document.getElementById("year").textContent = new Date().getFullYear();
});