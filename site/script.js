// Fills in the details from settings.js, and opens the envelope.

(function () {
  const find = (selector) => document.querySelector(selector);

  // ---------- Details from settings.js ----------
  if (SETTINGS.startTime) find("[data-start-time]").textContent = SETTINGS.startTime;
  if (SETTINGS.contactName) find("[data-contact-name]").textContent = SETTINGS.contactName;
  if (SETTINGS.checkIn) find("[data-check-in]").textContent = SETTINGS.checkIn;
  if (SETTINGS.checkOut) find("[data-check-out]").textContent = SETTINGS.checkOut;

  if (SETTINGS.phone) {
    const digits = SETTINGS.phone.replace(/\D/g, "");
    const message = "Hi " + SETTINGS.contactName + ", I have a question about Joy's 70th birthday in Cancún.";
    find("[data-phone]").textContent = SETTINGS.phone;
    find("[data-whatsapp]").href = "https://wa.me/" + digits + "?text=" + encodeURIComponent(message);
    find("[data-call]").href = "tel:+" + digits;
    find("[data-phone-buttons]").hidden = false;
  }

  if (SETTINGS.email) {
    const link = find("[data-email]");
    link.textContent = SETTINGS.email;
    link.href = "mailto:" + SETTINGS.email + "?subject=" + encodeURIComponent("Joy's 70th birthday");
    find("[data-email-line]").hidden = false;
  }

  // ---------- Gold confetti ----------
  const confetti = find("#confetti");
  for (let i = 0; i < 22; i++) {
    const piece = document.createElement("span");
    const size = 4 + Math.floor(Math.random() * 4);
    piece.style.left = 3 + Math.random() * 93 + "%";
    piece.style.width = size + "px";
    piece.style.height = size + (Math.random() < 0.5 ? 0 : 3) + "px";
    piece.style.animationDelay = 2 + Math.random() * 1.4 + "s";
    piece.style.animationDuration = 2.6 + Math.random() * 1.8 + "s";
    confetti.appendChild(piece);
  }

  // ---------- Opening the envelope ----------
  // The whole cover can be tapped, not only the seal, so nobody gets stuck.
  let opened = false;
  find("#cover").addEventListener("click", function () {
    if (opened) return;
    opened = true;
    find("#stage").classList.add("open");
    const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(function () {
      find("#invitation").focus({ preventScroll: true });
    }, instant ? 0 : 2600);
  });
})();
