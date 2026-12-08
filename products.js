
document.addEventListener("DOMContentLoaded", function () {

  // Find all product cards
  const cards = document.querySelectorAll(".product-card");

  // Add WhatsApp enquiry buttons
  cards.forEach(function (card) {

    const heading = card.querySelector("h2, h3, h4");

    const productName = heading
      ? heading.textContent.trim()
      : "Crochet product";

    // Avoid adding duplicate WhatsApp buttons
    if (!card.querySelector(".product-whatsapp")) {

      const message = encodeURIComponent(
        "Hi! I'm interested in " +
        productName +
        " from The Yarn Tale."
      );

      // Replace this with your WhatsApp number
      const whatsappNumber = "91YOURNUMBER";

      const link = document.createElement("a");

      link.className = "product-whatsapp";

      link.href =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        message;

      link.target = "_blank";
      link.rel = "noopener";

      link.textContent = "Enquire on WhatsApp ↗";

      card.appendChild(link);
    }

  });

});
