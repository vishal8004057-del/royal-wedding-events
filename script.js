const body = document.body;
const panel = document.querySelector(".booking-panel");
const backdrop = document.querySelector(".booking-backdrop");
const closeButton = document.querySelector(".close-panel");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
const form = document.querySelector("#booking-form");
const eventSelect = form.querySelector('select[name="event"]');

function openBooking(eventName, packageName) {
  if (eventName) eventSelect.value = eventName;
  if (packageName) {
    const radio = form.querySelector(`input[name="package"][value="${packageName}"]`);
    if (radio) radio.checked = true;
  }
  body.classList.add("panel-open");
  backdrop.setAttribute("aria-hidden", "false");
  setTimeout(() => form.querySelector("input").focus(), 250);
}

function closeBooking() {
  body.classList.remove("panel-open");
  backdrop.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-open-booking]").forEach((button) => {
  button.addEventListener("click", () => openBooking("", button.dataset.package));
});
document.querySelectorAll("[data-event]").forEach((button) => {
  button.addEventListener("click", () => openBooking(button.dataset.event));
});
closeButton.addEventListener("click", closeBooking);
backdrop.addEventListener("click", closeBooking);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeBooking();
});

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const dateInput = form.querySelector('input[name="date"]');
const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, "0");
const dd = String(today.getDate()).padStart(2, "0");
dateInput.min = `${yyyy}-${mm}-${dd}`;

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const selectedPackage = data.get("package") || "Not selected";
  const message = [
    "Hello Royal Wedding & Events!",
    "",
    `Name: ${data.get("name")}`,
    `Mobile: ${data.get("phone")}`,
    `Location: ${data.get("location")}`,
    `Event: ${data.get("event")}`,
    `Date: ${data.get("date")}`,
    `Guests: ${data.get("guests")}`,
    `Budget: ${data.get("budget")}`,
    `Package: ${selectedPackage}`,
    `Requirements: ${data.get("requirements") || "None"}`
  ].join("\n");

  window.open(`https://wa.me/918004057314?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
