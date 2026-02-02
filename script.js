const productButtons = document.querySelectorAll("[data-product]");
const productField = document.getElementById("productField");
const quoteForm = document.getElementById("quoteForm");

productButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    productField.value = product;
    productField.focus();
    document.getElementById("devis").scrollIntoView({ behavior: "smooth" });
  });
});

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(quoteForm);
  const details = formData.get("details") || "";
  const mailSubject = `Demande de devis - ${formData.get("product")}`;
  const mailBody = `Bonjour Smd Carrelage,%0D%0A%0D%0A` +
    `Nom : ${formData.get("name")}%0D%0A` +
    `Email : ${formData.get("email")}%0D%0A` +
    `Téléphone : ${formData.get("phone") || ""}%0D%0A` +
    `Produit : ${formData.get("product")}%0D%0A` +
    `Détails : ${details}%0D%0A%0D%0A` +
    `Merci.`;

  window.location.href = `mailto:Info@smdrenov.be?subject=${encodeURIComponent(
    mailSubject
  )}&body=${mailBody}`;
});
