const form = document.querySelector("#contact-form");
const emailLink = document.querySelector("#contact-email");
const alertButton = document.querySelector("#form-alert");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const details = new FormData(form);
  const subject = "Portfolio message";
  const body = [
    "Name: " + details.get("name"),
    "Email: " + details.get("email"),
    "Interests: " + (details.getAll("interests").join(", ") || "None selected"),
    "Preferred contact method: " + (details.get("contact-method") || "No preference"),
    "Department: " + (details.get("department") || "Not specified"),
    "",
    details.get("message"),
  ].join("\r\n");

  window.location.href = emailLink.getAttribute("href") +
    "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
});

alertButton.addEventListener("click", () => {
  window.alert("Use Submit to open a draft in your email app, or Reset to clear the form.");
});
