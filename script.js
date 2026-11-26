// IMPORTANT: Add your business WhatsApp number below in international format, without + or spaces.
const WHATSAPP_NUMBER = "+91 8881130010";

const form = document.getElementById("bookingForm");
const toast = document.getElementById("toast");
const dateInput = document.getElementById("date");
document.getElementById("year").textContent = new Date().getFullYear();
dateInput.min = new Date().toISOString().split("T")[0];

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 4200);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const eventType = document.getElementById("event").value;
  const city = document.getElementById("city").value.trim();
  const date = dateInput.value;
  if (!eventType || !city || !date) {
    showToast("Please complete all booking details.");
    return;
  }
  if (WHATSAPP_NUMBER.includes("X")) {
    showToast("Demo booking form: add your WhatsApp number in script.js to receive enquiries.");
    return;
  }
  const message = `Hello Last Minute Photographer! I'd like to enquire about a shoot.%0AEvent: ${encodeURIComponent(eventType)}%0ACity: ${encodeURIComponent(city)}%0ADate: ${encodeURIComponent(date)}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank", "noopener,noreferrer");
});

document.querySelectorAll("[data-event]").forEach((card) => {
  card.addEventListener("click", () => {
    document.getElementById("event").value = card.dataset.event;
  });
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});
document.querySelectorAll("#nav a").forEach((link) => {
  link.addEventListener("click", () => document.getElementById("nav").classList.remove("open"));
});
