document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("contactFormStatus");
  if (!form || !status) return;

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();
    const messageToSend = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;
    window.open("https://m.me/61596047777252", "_blank", "noopener,noreferrer");

    if (!navigator.clipboard) {
      status.textContent = "Messenger opened. Copy your details from this form, paste them into the chat, and press Send.";
      return;
    }

    navigator.clipboard.writeText(messageToSend).then(() => {
      status.textContent = "Messenger opened and your details were copied. Paste them into the chat, then press Send.";
    }).catch(error => {
      console.error("Could not copy contact message:", error);
      status.textContent = "Messenger opened, but copying failed. Copy your details from this form, paste them into the chat, and press Send.";
    });
  });
});
