document.getElementById("year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }
  contactStatus.textContent = "Thanks! The demo form works, but it does not send or store messages.";
  contactStatus.className = "small mt-3 mb-0 text-success fw-semibold";
  contactForm.reset();
});
