// SM Realty Homes - edit the WhatsApp number below before publishing.
const WHATSAPP_NUMBER = "919000000000"; // Replace with Raj Yadav's WhatsApp number, country code included, no + or spaces.

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Property filter tabs
const cards = [...document.querySelectorAll(".property-card")];
const filterButtons = [...document.querySelectorAll(".filter-btn")];
const resultsCount = document.getElementById("resultsCount");
let activeType = "all";

function filterProperties() {
  const kind = document.getElementById("kindFilter").value;
  const location = document.getElementById("locationFilter").value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const typeMatch = activeType === "all" || card.dataset.type === activeType;
    const searchTypeMatch = document.getElementById("typeFilter").value === "all" || card.dataset.type === document.getElementById("typeFilter").value;
    const kindMatch = kind === "all" || card.dataset.kind === kind;
    const locationMatch = !location || card.dataset.location.toLowerCase().includes(location);
    const show = typeMatch && searchTypeMatch && kindMatch && locationMatch;
    card.classList.toggle("hidden", !show);
    if (show) visible++;
  });
  resultsCount.textContent = `${String(visible).padStart(2,"0")} LISTING${visible === 1 ? "" : "S"}`;
}
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeType = button.dataset.filter;
  filterProperties();
}));
document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  activeType = "all";
  filterButtons.forEach(item => item.classList.toggle("active", item.dataset.filter === "all"));
  filterProperties();
  document.getElementById("properties").scrollIntoView({behavior:"smooth"});
  if (resultsCount.textContent.startsWith("00")) showToast("No matching sample listings. Contact us and we'll help you find one.");
});

// Save/like property cards (visual only; no account or database)
document.querySelectorAll(".save-btn").forEach(button => button.addEventListener("click", () => {
  button.classList.toggle("saved");
  button.textContent = button.classList.contains("saved") ? "♥" : "♡";
}));

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
document.getElementById("whatsappDirect").href = whatsappUrl("Hello SM Realty Homes, I would like to enquire about a property.");
document.getElementById("floatingWhatsapp").href = whatsappUrl("Hello SM Realty Homes, I found your website and would like some help.");
document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get("name");
  const phone = form.get("phone");
  const interest = form.get("interest");
  const message = form.get("message") || "Please contact me to discuss.";
  const text = `Hello SM Realty Homes,%0A%0AName: ${name}%0APhone: ${phone}%0AInterested in: ${interest}%0AMessage: ${message}`;
  window.open(whatsappUrl(decodeURIComponent(text)), "_blank", "noopener");
  showToast("Opening WhatsApp with your enquiry…");
  event.currentTarget.reset();
});
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3200);
}
document.getElementById("year").textContent = new Date().getFullYear();
