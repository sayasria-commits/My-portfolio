const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    const status = document.querySelector("#form-status");
    status.textContent =
      "Your details are valid. This demo is not connected to a message service, so your message has not been sent.";
  });
}
